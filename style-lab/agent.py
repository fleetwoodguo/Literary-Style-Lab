"""文风实验室 · 模型解读（只做文学分析与教学，不做作文批改）。

模型走智谱 GLM 的 OpenAI 兼容接口，密钥在 data/config.json。
两个解读任务并行：文体特征与模仿练习、人物情感与性格线索。
所有引用都会在本地校验是否逐字出自原文，找不到就丢弃，避免编造。
"""
from __future__ import annotations

import json
import os
import re
import time
import urllib.error
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CONFIG_FILE = ROOT / "data" / "config.json"


def _load_config() -> dict:
    cfg = {}
    if CONFIG_FILE.exists():
        try:
            cfg = json.loads(CONFIG_FILE.read_text(encoding="utf-8")) or {}
        except Exception:
            cfg = {}
    if os.environ.get("GLM_API_KEY"):
        cfg["api_key"] = os.environ["GLM_API_KEY"]
    return cfg


CFG = _load_config()
BASE = str(CFG.get("base_url") or "https://open.bigmodel.cn/api/paas/v4").rstrip("/")
KEY = str(CFG.get("api_key") or "")
MODEL = str(CFG.get("model") or "glm-4-flash-250414")
FALLBACK_MODELS = [str(m) for m in (CFG.get("fallback_models") or []) if m]

_op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
MAX_INPUT = 4000


def health() -> dict:
    return {
        "ok": bool(KEY),
        "configured": bool(KEY),
        "provider": str(CFG.get("provider") or "glm"),
        "model": MODEL,
    }


def _payload(model: str, system: str, user: str, max_tokens: int, temperature: float) -> dict:
    return {
        "model": model,
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
        "temperature": temperature,
        "max_tokens": max(64, int(max_tokens)),
        "response_format": {"type": "json_object"},
    }


def _chat(system: str, user: str, max_tokens: int = 1200, temperature: float = 0.35) -> str:
    if not KEY:
        raise RuntimeError("还没有配置 API Key，请先填好 data/config.json")
    last = "未知错误"
    for model in [MODEL] + [m for m in FALLBACK_MODELS if m != MODEL]:
        for _ in range(2):
            try:
                req = urllib.request.Request(
                    f"{BASE}/chat/completions",
                    data=json.dumps(_payload(model, system, user, max_tokens, temperature)).encode("utf-8"),
                    headers={
                        "Authorization": "Bearer " + KEY,
                        "Content-Type": "application/json",
                    },
                )
                with _op.open(req, timeout=110) as r:
                    obj = json.loads(r.read().decode("utf-8"))
                msg = (obj.get("choices") or [{}])[0].get("message") or {}
                content = (msg.get("content") or "").strip()
                if content:
                    return content
                last = "模型返回了空内容"
            except urllib.error.HTTPError as e:
                detail = ""
                try:
                    detail = e.read().decode("utf-8", "replace")[:160]
                except Exception:
                    pass
                last = f"HTTP {e.code} {detail}".strip()
                if e.code in (400, 408, 409, 425, 429, 500, 502, 503, 504):
                    time.sleep(0.8)
                    continue
                break
            except Exception as e:
                last = f"{type(e).__name__}: {e}"
                time.sleep(0.6)
    raise RuntimeError(f"模型调用失败：{last}")


def _parse_json(raw: str) -> dict | None:
    raw = (raw or "").strip()
    if not raw:
        return None
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)
    try:
        obj = json.loads(raw)
        return obj if isinstance(obj, dict) else None
    except Exception:
        m = re.search(r"\{.*\}", raw, re.S)
        if m:
            try:
                obj = json.loads(m.group(0))
                return obj if isinstance(obj, dict) else None
            except Exception:
                return None
    return None


def _extract(system: str, user: str, max_tokens: int = 1200, temperature: float = 0.35) -> dict:
    for attempt in range(2):
        raw = _chat(system, user, max_tokens=max_tokens, temperature=temperature + 0.08 * attempt)
        d = _parse_json(raw)
        if d is not None:
            return d
    return {}


def _s(v, n: int = 200) -> str:
    return re.sub(r"\s+", " ", str(v if v is not None else "")).strip()[:n]


def _norm_for_match(s: str) -> str:
    s = str(s or "").lower()
    s = re.sub(r"[“”„‟]", '"', s)
    s = re.sub(r"[‘’‚‛]", "'", s)
    s = re.sub(r"[—–−]", "-", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip(" .,;:!?\"'()[]")


def _quote_in_text(quote: str, norm_text: str) -> bool:
    q = _norm_for_match(quote)
    if len(q) < 3:
        return False
    if q in norm_text:
        return True
    # 容忍单双引号写反（‘…’ vs “…”）的情况：去掉引号后再比一次
    strip = lambda s: re.sub(r"[\"'“”‘’]", "", s)
    q2 = strip(q)
    return len(q2) >= 3 and q2 in strip(norm_text)


# ------------------------------------------------------------------ 提示词

STYLE_SYS = """你是英美文学与文体学（stylistics）老师，正在带学生细读一段英文文学文本。你的任务是：根据本地算好的硬指标，帮学生认出这段文字“怎么写出来的”，并教他怎么练，而不是打分或批改作文。只输出一个 JSON 对象，不要 markdown 代码块。

JSON 结构：
{
  "profile": "一句话风格画像，不超过45字，要落到具体的句法/用词/节奏",
  "genre": "体裁与叙述视角判断，不超过40字，如：第三人称全知叙事，对话推动；注意有对话不等于第一人称，没有 I/we 当叙述者时通常是第三人称",
  "features": [
    {"name": "文体特征名，不超过10字，如：短句顿挫、并列铺陈、口语嵌入",
     "evidence": "原文中逐字出现的短句，不超过20词",
     "explain": "中文讲解，不超过65字：这个写法产生了什么效果，依据是哪个指标"}
  ],
  "imitate": [
    {"title": "练习动作，不超过10字，如：三连短句",
     "how": "具体怎么练，不超过55字，步骤可操作",
     "demo": "一个英文示范句，不超过22词，体现该手法，自然不生硬"}
  ],
  "caveat": "学习提醒，不超过40字：直接说会学偏成什么样，不要以“容易学偏”开头"
}

规则：
- features 给 3 到 4 条，必须结合用户提供的硬指标（如平均句长、句长变化、长难词比例、连接词密度、标点密度、对话占比等），并引用原文作为证据。
- evidence 必须是原文里逐字出现的片段（可以跨逗号，但不要自己改词）。
- imitate 给 3 条，是“让学生动手模仿”的练习（改写、扩写、压缩、换标点等），不是评价好坏；demo 必须是自然正确的英文。
- 不要打分，不要用“优秀/较差/提升”这类批改口吻；只讲“这种写法怎么运作、怎么练”。
- 中文讲解，英文引用和例句保留英文。"""

CHARACTER_SYS = """你是英美文学老师，正在带学生做“人物情感与性格的文本线索分析”。只根据用户提供的原文推断，不许编造原文没有的信息。只输出一个 JSON 对象，不要 markdown 代码块。

JSON 结构：
{
  "characters": [
    {"name": "人物名或称呼",
     "emotion": "当前主要情感，2到4个字，如：压抑的愤怒",
     "arc": "情感变化或态度，不超过32字",
     "traits": ["性格标签，2个字左右", "性格标签"],
     "clues": [
       {"type": "动作|对话|心理|叙述者评价|环境",
        "quote": "原文中逐字出现的片段，不超过20词",
        "analysis": "这条线索怎么支撑情感或性格判断，不超过55字"}
     ]}
  ],
  "note": "一句说明，不超过40字：如人物识别依据或文本限制"
}

规则：
- 最多分析 1 到 3 个主要人物；如果文本里没有可识别的人物，characters 给空数组，在 note 里说明。
- name 必须用原文里的称呼，照抄原文，不要自己补原文没有的姓氏或全名（原文只写 his lady，就不要写成 Mrs. Bennet）；name 控制在 4 个词以内，只写称呼，不要把整句原文当名字。
- 每个人物务必给 2 到 3 条 clues，quote 必须逐字出自原文，不能改词、不能拼接原文没有的句子；优先选体现情感或性格的动词、对话、心理描写、叙述者用词。
- 推断要克制：证据不足时用“可能”“更像是”说明，不要贴刻板印象标签。
- 所有解释用简体中文，quote 保留英文原文。"""

RELATION_SYS = """你是英美文学老师，正在带学生画一段小说节选的“人物关系图”。只根据用户提供的原文推断，不许编造原文没有的人物或关系。只输出一个 JSON 对象，不要 markdown 代码块。

JSON 结构：
{
  "nodes": [
    {"name": "人物名或称呼，尽量用原文里的写法", "role": "身份或定位，不超过14字", "group": "主角|配角"}
  ],
  "edges": [
    {"source": "人物A", "target": "人物B",
     "type": "亲情|爱情|敌对|友谊|主仆|利用|疏远|其他",
     "label": "关系短标签，不超过8字，如：夫妻、暗中较劲",
     "evidence": "原文中逐字出现的片段，不超过20词",
     "note": "中文解释，不超过45字，说明这是怎样的关系、依据是什么"}
  ],
  "note": "一句说明，不超过40字"
}

规则：
- nodes 只放原文里真正在场的人（开口说话、有动作、被叙述者直接描写），给 2 到 5 个；只是被对话提到名字、没有出场的人不建节点。
- 地名、房产、庄园、机构、头衔都不是人，不能做节点。
- name 必须照抄原文里的称呼，不要自己补姓氏或全名。
- 同一个人只建一个节点：原文用不同称呼指同一个人时（如 his lady 与 his wife），只建一个，用原文里最常用的那一个称呼。
- edges 只给原文里有直接依据的两人关系（对话、动作、明确称谓、叙述者点明）；不确定就不连。
- 不要为“将要搬来”“可能成为追求者”这类还没发生的事连线，也不要写推测性的关系。
- 每条 edge 的 evidence 必须逐字出自原文，不能改词、不能把两处拼在一起。
- 没有明显关系的两个人物不要连线；只有一个人物时，edges 给空数组并在 note 里说明。
- type 只能取上面列出的八类之一；type 说的是这两个人之间的关系，不是他们嘴上谈的事。“主仆”只给原文明确写出的东家—仆人、雇主—雇员关系，房东—租客、中介—客户不算；“友谊”要有往来或交情；只是转述消息、提到对方、牵线搭桥，一律归“其他”。
- type 取最贴近的类别，不要因为 label 已经写了关系名就偷懒归“其他”：夫妻、未婚夫妻归“爱情”；父母子女、兄弟姐妹、亲戚归“亲情”。
- label、note 用简体中文，evidence 保留英文原文。"""


# ------------------------------------------------------------------ 清洗


def _clean_style(d: dict, norm_text: str) -> dict:
    feats = []
    for it in (d.get("features") if isinstance(d.get("features"), list) else []):
        if not isinstance(it, dict):
            continue
        ev = _s(it.get("evidence"), 160)
        if not _quote_in_text(ev, norm_text):
            continue
        name = _s(it.get("name"), 24)
        explain = _s(it.get("explain"), 120)
        if not name or not explain:
            continue
        feats.append({"name": name, "evidence": ev, "explain": explain})
        if len(feats) >= 4:
            break
    imit = []
    for it in (d.get("imitate") if isinstance(d.get("imitate"), list) else []):
        if not isinstance(it, dict):
            continue
        title = _s(it.get("title"), 24)
        how = _s(it.get("how"), 120)
        demo = _s(it.get("demo"), 160)
        if not title or not how:
            continue
        imit.append({"title": title, "how": how, "demo": demo})
        if len(imit) >= 3:
            break
    caveat = _s(d.get("caveat"), 90)
    # 前端已有“容易学偏”标签，去掉模型重复的前缀
    for _ in range(3):
        caveat = re.sub(r"^(这种风格)?(容?易)?学偏(成)?[：:，,]?", "", caveat).strip()
    return {
        "profile": _s(d.get("profile"), 100),
        "genre": _s(d.get("genre"), 90),
        "features": feats,
        "imitate": imit,
        "caveat": caveat,
    }


def _clean_characters(d: dict, norm_text: str) -> dict:
    chars = []
    for it in (d.get("characters") if isinstance(d.get("characters"), list) else []):
        if not isinstance(it, dict):
            continue
        name = _s(it.get("name"), 40)
        if not name or len(name) > 24 or len(name.split()) > 4:
            continue
        clues = []
        for c in (it.get("clues") if isinstance(it.get("clues"), list) else []):
            if not isinstance(c, dict):
                continue
            quote = _s(c.get("quote"), 160)
            if not _quote_in_text(quote, norm_text):
                continue
            analysis = _s(c.get("analysis"), 110)
            if not analysis:
                continue
            clues.append({
                "type": _s(c.get("type"), 12) or "线索",
                "quote": quote,
                "analysis": analysis,
            })
            if len(clues) >= 3:
                break
        if not clues:
            continue
        traits = [_s(x, 16) for x in (it.get("traits") if isinstance(it.get("traits"), list) else []) if _s(x)][:4]
        chars.append({
            "name": name,
            "emotion": _s(it.get("emotion"), 24),
            "arc": _s(it.get("arc"), 70),
            "traits": traits,
            "clues": clues,
        })
        if len(chars) >= 3:
            break
    return {"characters": chars, "note": _s(d.get("note"), 90)}


RELATION_TYPES = ("亲情", "爱情", "敌对", "友谊", "主仆", "利用", "疏远", "其他")

# 模型把关系类型写成“其他”但 label 已经说清关系时，按 label 补回类别
_TYPE_HINTS = (
    ("爱情", ("夫妻", "夫妇", "丈夫", "妻子", "未婚", "恋人", "情人", "求婚", "求爱", "暗恋", "恋爱")),
    ("亲情", ("父子", "父女", "母子", "母女", "兄弟", "姐妹", "兄妹", "姐弟", "亲戚", "亲属", "家人", "祖孙", "叔侄")),
    ("友谊", ("朋友", "好友", "知己", "同伴", "同窗", "同学", "闺蜜")),
    ("主仆", ("主仆", "仆人", "雇主", "东家", "管家", "女仆", "仆从")),
    ("敌对", ("敌人", "对手", "仇人", "情敌", "敌对", "冲突", "对立")),
    ("利用", ("利用", "算计", "欺骗", "操控", "操纵")),
    ("疏远", ("疏远", "隔阂", "冷淡", "冷战", "陌生")),
)


def _fix_rel_type(label: str, rtype: str) -> str:
    if rtype != "其他":
        return rtype
    for t, kws in _TYPE_HINTS:
        if any(k in label for k in kws):
            return t
    return rtype


# 模型有时自己都写着“无明确关系”“潜在”却还是连了线，本地直接拦掉
_FUZZY_NOTE = re.compile(r"无明确关系|无直接关系|没有明确关系|没有直接关系|无关系|没有关系|尚未见面|未曾见面|未见面|并不认识|互不认识|未出场|没有出场|并未出场|只是被?(?:提及|提到)|仅为提及")
_FUZZY_LABEL = re.compile(r"潜在|可能|或许|也许|或将|将要|即将|未来|预定|未知")


def _is_fuzzy_rel(label: str, note: str) -> bool:
    return bool(_FUZZY_NOTE.search(note or "") or _FUZZY_LABEL.search(label or ""))


def _rel_key(name: str) -> str:
    return re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "", str(name or "").lower())


def _clean_relations(d: dict, norm_text: str) -> dict:
    d = d if isinstance(d, dict) else {}
    nodes = []
    names = []
    for it in (d.get("nodes") if isinstance(d.get("nodes"), list) else []):
        if not isinstance(it, dict):
            continue
        name = _s(it.get("name"), 40)
        if not name or name.lower() in [n.lower() for n in names]:
            continue
        # 节点名必须是原文里真实出现过的称呼；模型自造的名字（如把“a young man”写成“Netherfield tenant”）不要
        if _norm_for_match(name) not in norm_text:
            continue
        names.append(name)
        group = _s(it.get("group"), 8)
        nodes.append({
            "name": name,
            "role": _s(it.get("role"), 30),
            "group": group if group in ("主角", "配角") else "配角",
        })
        if len(nodes) >= 6:
            break
    if not nodes:
        return {"nodes": [], "edges": [], "note": _s(d.get("note"), 90)}

    lookup = {n["name"].lower(): n["name"] for n in nodes}
    edges = []
    seen = set()
    for e in (d.get("edges") if isinstance(d.get("edges"), list) else []):
        if not isinstance(e, dict):
            continue
        src = lookup.get(_s(e.get("source"), 40).lower())
        dst = lookup.get(_s(e.get("target"), 40).lower())
        if not src or not dst or src == dst:
            continue
        quote = _s(e.get("evidence"), 160)
        if not _quote_in_text(quote, norm_text):
            continue
        note = _s(e.get("note"), 110)
        if not note:
            continue
        rtype = _s(e.get("type"), 12)
        if rtype not in RELATION_TYPES:
            rtype = "其他"
        label = _s(e.get("label"), 24) or rtype
        if _is_fuzzy_rel(label, note):
            continue
        rtype = _fix_rel_type(label, rtype)
        key = tuple(sorted([src, dst]))
        if key in seen:
            continue
        seen.add(key)
        edges.append({
            "source": src,
            "target": dst,
            "type": rtype,
            "label": label,
            "evidence": quote,
            "note": note,
        })
        if len(edges) >= 9:
            break
    return {"nodes": nodes, "edges": edges, "note": _s(d.get("note"), 90)}


def _vote_relations(cleaned: list[dict]) -> dict:
    """多次抽取取多数：节点、边各需过半次数，属性取众数，让关系图不随单次波动。"""
    cleaned = [c for c in (cleaned or []) if c and c.get("nodes")]
    if not cleaned:
        return {"nodes": [], "edges": [], "note": ""}
    if len(cleaned) == 1:
        return cleaned[0]
    n = len(cleaned)
    need = n // 2 + 1

    def pick(counter: Counter, default: str = "") -> str:
        if not counter:
            return default
        # 票数优先；并列时取更完整的写法，再按字词排序，保证结果可复现
        return sorted(counter.items(), key=lambda kv: (-kv[1], -len(kv[0]), kv[0]))[0][0]

    node_info: dict[str, dict] = {}
    for i, c in enumerate(cleaned):
        for nd in c.get("nodes") or []:
            k = _rel_key(nd.get("name", ""))
            if not k:
                continue
            info = node_info.setdefault(k, {"count": 0, "names": Counter(), "roles": Counter(), "groups": Counter(), "order": i})
            info["count"] += 1
            info["names"][nd.get("name", "")] += 1
            if nd.get("role"):
                info["roles"][nd["role"]] += 1
            info["groups"][nd.get("group") or "配角"] += 1

    kept = [k for k, inf in node_info.items() if inf["count"] >= need]
    if len(kept) < 2:
        kept = [k for k, _ in sorted(node_info.items(), key=lambda kv: (-kv[1]["count"], kv[1]["order"]))][:5]
    kept_set = set(kept)
    name_of = {k: pick(node_info[k]["names"]) for k in kept}

    edge_hits: dict[tuple, list[dict]] = {}
    edge_order: dict[tuple, int] = {}
    for c in cleaned:
        seen_run = set()
        for e in c.get("edges") or []:
            a, b = _rel_key(e.get("source", "")), _rel_key(e.get("target", ""))
            if a not in kept_set or b not in kept_set or a == b:
                continue
            key = tuple(sorted([a, b]))
            if key in seen_run:
                continue
            seen_run.add(key)
            edge_hits.setdefault(key, []).append(e)
            edge_order.setdefault(key, len(edge_order))

    kept_edges = [k for k, hits in edge_hits.items() if len(hits) >= need]
    if not kept_edges:
        ranked = sorted(edge_hits.items(), key=lambda kv: (-len(kv[1]), edge_order[kv[0]]))
        kept_edges = [k for k, _ in ranked[:5]]
    kept_edges.sort(key=lambda k: (-len(edge_hits[k]), edge_order[k]))

    edges = []
    for key in kept_edges:
        hits = edge_hits[key]
        rtype = pick(Counter(e.get("type", "其他") for e in hits), "其他")
        lcnt = Counter(e.get("label", "") for e in hits if e.get("type", "其他") == rtype)
        label = pick(lcnt) or pick(Counter(e.get("label", "") for e in hits))
        rep = next((e for e in hits if e.get("type", "其他") == rtype and e.get("label") == label), hits[0])
        edges.append({
            "source": name_of[key[0]],
            "target": name_of[key[1]],
            "type": rtype,
            "label": label or rtype,
            "evidence": rep.get("evidence", ""),
            "note": rep.get("note", ""),
        })

    nodes = [
        {"name": name_of[k], "role": pick(node_info[k]["roles"]), "group": pick(node_info[k]["groups"], "配角")}
        for k in sorted(kept, key=lambda k: (-node_info[k]["count"], node_info[k]["order"]))
    ]
    if edges:
        used = {e["source"] for e in edges} | {e["target"] for e in edges}
        nodes = [n for n in nodes if n["name"] in used]
    notes = Counter(c.get("note", "") for c in cleaned if c.get("note"))
    return {"nodes": nodes, "edges": edges, "note": pick(notes)}


def _merge_style(base: dict, extra: dict) -> dict:
    """合并两次解读结果：已有内容保留，只补足缺少的特征 / 练习。"""
    out = dict(base or {})
    for key in ("profile", "genre", "caveat"):
        if not out.get(key) and (extra or {}).get(key):
            out[key] = extra[key]
    feats = list(out.get("features") or [])
    seen = {_norm_for_match(f.get("evidence", "")) for f in feats}
    seen_names = {_s(f.get("name"), 24) for f in feats}
    for f in ((extra or {}).get("features") or []):
        k = _norm_for_match(f.get("evidence", ""))
        nm = _s(f.get("name"), 24)
        if not k or k in seen or (nm and nm in seen_names):
            continue
        feats.append(f)
        seen.add(k)
        if nm:
            seen_names.add(nm)
        if len(feats) >= 4:
            break
    out["features"] = feats
    imit = list(out.get("imitate") or [])
    seen_i = {_norm_for_match(i.get("title", "")) for i in imit}
    for it in ((extra or {}).get("imitate") or []):
        k = _norm_for_match(it.get("title", ""))
        if not k or k in seen_i:
            continue
        imit.append(it)
        seen_i.add(k)
        if len(imit) >= 3:
            break
    out["imitate"] = imit
    return out


def _merge_characters(base: dict, extra: dict) -> dict:
    """合并两次人物分析：按人物名对齐，只补足缺少的线索与字段。"""
    out = {"characters": [dict(c) for c in (base or {}).get("characters") or []], "note": (base or {}).get("note", "")}
    if not out["note"] and (extra or {}).get("note"):
        out["note"] = extra["note"]
    by_name = {c.get("name", ""): c for c in out["characters"]}
    for c in (extra or {}).get("characters") or []:
        name = c.get("name", "")
        if not name:
            continue
        cur = by_name.get(name)
        if cur is None:
            if len(out["characters"]) >= 3:
                continue
            out["characters"].append(dict(c))
            by_name[name] = out["characters"][-1]
            continue
        for key in ("emotion", "arc"):
            if not cur.get(key) and c.get(key):
                cur[key] = c[key]
        if not cur.get("traits") and c.get("traits"):
            cur["traits"] = c["traits"]
        clues = list(cur.get("clues") or [])
        seen = {_norm_for_match(x.get("quote", "")) for x in clues}
        for cl in c.get("clues") or []:
            k = _norm_for_match(cl.get("quote", ""))
            if not k or k in seen:
                continue
            clues.append(cl)
            seen.add(k)
            if len(clues) >= 3:
                break
        cur["clues"] = clues
    return out


def _metrics_brief(metrics: dict) -> str:
    m = metrics or {}
    return (
        f"总词数 {m.get('words')}，句数 {m.get('sentences')}，段落数 {m.get('paragraphs')}；"
        f"平均句长 {m.get('avg_sentence_length')} 词，句中位数 {m.get('median_sentence_length')}，"
        f"最长句 {m.get('max_sentence_length')} 词，句长标准差 {m.get('sentence_sd')}，"
        f"句长变异系数 {m.get('sentence_cv')}；词汇丰富度 Guiraud={m.get('guiraud')}，TTR={m.get('ttr')}；"
        f"长难词（≥8字母）比例 {m.get('long_word_ratio')}%；对话占比 {m.get('dialogue_ratio')}%；"
        f"连接词密度 {m.get('connective_density')} 个/百词；被动语态估算 {m.get('passive_ratio')} 个/百词；"
        f"标点密度 {m.get('punctuation_density')} 个/百词；"
        f"句长分布 短句(≤10词) {((m.get('buckets') or {}).get('short') or {}).get('percent')}%，"
        f"中句(11-20) {((m.get('buckets') or {}).get('medium') or {}).get('percent')}%，"
        f"长句(21-35) {((m.get('buckets') or {}).get('long') or {}).get('percent')}%，"
        f"超长句(>35) {((m.get('buckets') or {}).get('xlong') or {}).get('percent')}%。"
    )


def interpret(text: str, metrics: dict) -> dict:
    text = re.sub(r"[ \t]+", " ", (text or "").strip())
    if not text:
        raise ValueError("缺少文本")
    if len(text) > MAX_INPUT:
        text = text[:MAX_INPUT]
    norm_text = _norm_for_match(text)
    brief = _metrics_brief(metrics)

    with ThreadPoolExecutor(max_workers=5) as pool:
        f_style = pool.submit(
            _extract,
            STYLE_SYS,
            f"【硬指标】\n{brief}\n\n【原文】\n{text}\n\n请按规则输出文体特征与模仿练习的 JSON。",
            1500,
            0.4,
        )
        f_chars = pool.submit(
            _extract,
            CHARACTER_SYS,
            f"【原文】\n{text}\n\n请按规则输出人物情感与性格线索分析的 JSON。",
            1400,
            0.35,
        )
        # 关系图单次抽取波动大（节点、边、类型都会变），并行抽 3 次再取多数
        f_rels = [
            pool.submit(
                _extract,
                RELATION_SYS,
                f"【原文】\n{text}\n\n请按规则输出人物关系图的 JSON。",
                1200,
                t,
            )
            for t in (0.15, 0.3, 0.45)
        ]
        errs = []
        style_raw, chars_raw = {}, {}
        rel_raws = []
        try:
            style_raw = f_style.result()
        except Exception as e:
            errs.append(f"文体解读失败（{e}）")
        try:
            chars_raw = f_chars.result()
        except Exception as e:
            errs.append(f"人物分析失败（{e}）")
        rel_failed = False
        for f in f_rels:
            try:
                rel_raws.append(f.result())
            except Exception:
                rel_failed = True
        if rel_failed:
            errs.append("人物关系抽取有一次失败，结果可能不完整")

    style = _clean_style(style_raw, norm_text) if style_raw else {}
    characters = _clean_characters(chars_raw, norm_text) if chars_raw else {}
    rel_cleaned = [_clean_relations(r, norm_text) for r in rel_raws if r]
    relations = _vote_relations(rel_cleaned) if rel_cleaned else {"nodes": [], "edges": [], "note": ""}

    # 有效特征不足 3 条、学习提醒缺失、或某个人物线索少于 2 条：并行补问一次，只补不覆盖
    need_style = bool(style_raw) and (len(style.get("features", [])) < 3 or not style.get("caveat"))
    need_chars = any(len(c.get("clues", [])) < 2 for c in (characters.get("characters") or []))
    if need_style or need_chars:
        with ThreadPoolExecutor(max_workers=2) as pool:
            f_style2 = (
                pool.submit(
                    _extract,
                    STYLE_SYS + "\n补充要求：evidence 必须是原文中连续出现的一段文字，不能省略、不能用省略号拼接两处；features 请给 3 到 4 条。",
                    f"【硬指标】\n{brief}\n\n【原文】\n{text}\n\n请按规则输出文体特征与模仿练习的 JSON。",
                    1500,
                    0.5,
                )
                if need_style
                else None
            )
            f_chars2 = (
                pool.submit(
                    _extract,
                    CHARACTER_SYS + "\n补充要求：每个人物请给 2 到 3 条线索，quote 必须逐字连续出现在原文中。",
                    f"【原文】\n{text}\n\n请按规则输出人物情感与性格线索分析的 JSON。",
                    1400,
                    0.4,
                )
                if need_chars
                else None
            )
            if f_style2 is not None:
                try:
                    extra = _clean_style(f_style2.result(), norm_text)
                    style = _merge_style(style, extra)
                except Exception:
                    pass
            if f_chars2 is not None:
                try:
                    extra_c = _clean_characters(f_chars2.result(), norm_text)
                    characters = _merge_characters(characters, extra_c)
                except Exception:
                    pass
    if style_raw and not style.get("features"):
        style["features"] = []
    return {
        "ok": True,
        "style": style,
        "characters": characters,
        "relations": relations,
        "warning": "；".join(errs) + "。硬指标不受影响。" if errs else "",
    }
