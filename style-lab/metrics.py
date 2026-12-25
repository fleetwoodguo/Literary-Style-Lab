"""文风实验室 · 本地硬指标计算（不依赖模型，结果可复现）。

指标全部按词 / 句做透明口径计算，界面会同时给出原始值，雷达图用 0-100 归一化分数。
"""
from __future__ import annotations

import math
import re
from collections import Counter

# ------------------------------------------------------------------ 文本切片

_ABBR = re.compile(r"\b(Mr|Mrs|Ms|Dr|St|Jr|Sr|vs|etc|Prof)\.", re.I)


def _words(text: str) -> list[str]:
    return re.findall(r"[A-Za-z]+(?:'[A-Za-z]+)?", text)


def split_sentences(text: str) -> list[str]:
    t = re.sub(r"\s+", " ", text or "").strip()
    if not t:
        return []
    t = _ABBR.sub(lambda m: m.group(1) + "<DOT>", t)
    # 在句末标点（连同紧跟的引号/括号）后面断句，同时保留这些标点
    t = re.sub(r"([.!?][\"'”’)\]]*)\s+", lambda m: m.group(1) + "\x00", t)
    parts = t.split("\x00")
    out = []
    for p in parts:
        p = p.replace("<DOT>", ".").strip()
        if not p or not _words(p):
            continue
        # 引语后面跟的说话人插入语（cried his wife impatiently.）或小写续句，
        # 属于上一句，不能算成独立的短句
        if out and p[:1].islower():
            out[-1] = out[-1] + " " + p
        else:
            out.append(p)
    return out


def split_paragraphs(text: str) -> list[str]:
    raw = [p.strip() for p in re.split(r"\n\s*\n|\r\n\s*\r\n", text or "")]
    out = [p for p in raw if _words(p)]
    return out or ([text.strip()] if _words(text or "") else [])


# ------------------------------------------------------------------ 词表

CONNECTIVES = {
    "and", "but", "or", "so", "yet", "nor", "for",
    "however", "therefore", "moreover", "furthermore", "nevertheless", "nonetheless",
    "although", "though", "because", "since", "while", "whereas", "meanwhile",
    "thus", "hence", "consequently", "instead", "besides", "otherwise", "still",
    "indeed", "actually", "finally", "then", "also",
}

BE_FORMS = {"am", "is", "are", "was", "were", "be", "been", "being"}

IRREGULAR_PARTICIPLES = {
    "known", "seen", "taken", "given", "made", "written", "broken", "spoken",
    "chosen", "built", "born", "borne", "held", "told", "shown", "found", "kept",
    "left", "felt", "heard", "led", "paid", "sent", "set", "put", "cut", "read",
    "brought", "bought", "caught", "taught", "thought", "driven", "eaten", "fallen",
    "forgotten", "forgiven", "frozen", "gotten", "grown", "hidden", "ridden",
    "risen", "shaken", "stolen", "sworn", "torn", "worn", "won", "lost", "meant",
    "met", "said", "done", "gone", "come", "become", "begun", "drunk", "sung",
    "sunk", "rung", "run", "begun", "drawn", "flown", "blown", "thrown", "grown",
}

PUNCT_RE = re.compile(r"[.,;:!?—–…\-]")
QUOTE_RE = re.compile(r"[“\"]([^”\"]{2,}?)[”\"]")

# 英文停用词表（功能词为主，用于「分词与停用词」视图）
STOPWORDS = set("""
a about above after again against all am an and any are aren't as at be because been before being
below between both but by can can't cannot could couldn't did didn't do does doesn't doing don't
down during each few for from further had hadn't has hasn't have haven't having he he'd he'll
he's her here here's hers herself him himself his how how's i i'd i'll i'm i've if in into is
isn't it it's its itself let's me more most mustn't my myself no nor not of off on once only or
other ought our ours ourselves out over own same shan't she she'd she'll she's should shouldn't
so some such than that that's the their theirs them themselves then there there's these they
they'd they'll they're they've this those through to too under until up very was wasn't we we'd
we'll we're we've were weren't what what's when when's where where's which while who who's whom
why why's with won't would wouldn't you you'd you'll you're you've your yours yourself yourselves
""".split())

CLAUSE_MARKERS = {
    "that", "which", "who", "whom", "whose", "where", "when", "while", "if", "because",
    "although", "though", "since", "unless", "whereas", "whether", "before", "after", "until",
}

MODALS = {"can", "could", "may", "might", "must", "shall", "should", "will", "would"}

PERSON_PRONOUNS = {
    "first": {"i", "me", "my", "mine", "myself", "we", "us", "our", "ours", "ourselves"},
    "second": {"you", "your", "yours", "yourself", "yourselves"},
    "third": {"he", "him", "his", "himself", "she", "her", "hers", "herself", "they", "them", "their", "theirs", "themselves"},
}


# ------------------------------------------------------------------ 扩展细项：分词 / 词汇 / 句法


def token_stats(text: str) -> dict:
    words = _words(text)
    lower = [w.lower() for w in words]
    total = len(words)
    freq = Counter(lower)
    types = len(freq)
    stop_freq = Counter({w: c for w, c in freq.items() if w in STOPWORDS})
    content_freq = Counter({w: c for w, c in freq.items() if w not in STOPWORDS and len(w) > 1})
    stop_tokens = sum(stop_freq.values())
    content_tokens = sum(content_freq.values())
    content_types = len(content_freq)
    hapax = sorted(w for w, c in content_freq.items() if c == 1)
    return {
        "tokens": total,
        "types": types,
        "stopword_tokens": stop_tokens,
        "stopword_types": len(stop_freq),
        "stopword_ratio": round(stop_tokens / total * 100, 1) if total else 0.0,
        "content_tokens": content_tokens,
        "content_types": content_types,
        "content_ratio": round(content_tokens / total * 100, 1) if total else 0.0,
        "stopwords": [{"word": w, "count": c} for w, c in stop_freq.most_common(24)],
        "content_words": [{"word": w, "count": c} for w, c in content_freq.most_common(18)],
        "hapax": hapax[:24],
        "hapax_count": len(hapax),
        "hapax_ratio": round(len(hapax) / content_types * 100, 1) if content_types else 0.0,
        "filtered_text": " ".join(w for w in words if w.lower() not in STOPWORDS)[:900],
    }


def lexical_stats(text: str) -> dict:
    words = _words(text)
    n = len(words)
    lower = [w.lower() for w in words]
    freq = Counter(lower)
    hist_counts = {"1-4": 0, "5-7": 0, "8-10": 0, "11+": 0}
    for w in lower:
        L = len(w)
        if L <= 4:
            hist_counts["1-4"] += 1
        elif L <= 7:
            hist_counts["5-7"] += 1
        elif L <= 10:
            hist_counts["8-10"] += 1
        else:
            hist_counts["11+"] += 1
    long_sorted = sorted({w for w in lower if len(w) >= 8}, key=lambda w: (-freq[w], -len(w), w))
    return {
        "distinct_words": len(freq),
        "length_hist": [
            {"label": k, "count": v, "percent": round(v / n * 100, 1) if n else 0.0}
            for k, v in hist_counts.items()
        ],
        "long_words": [{"word": w, "count": freq[w], "len": len(w)} for w in long_sorted[:18]],
        "long_word_types": len(long_sorted),
    }


def syntax_stats(text: str, sentences: list[str]) -> dict:
    words = _words(text)
    lower = [w.lower() for w in words]
    n = len(words)
    marker_freq = Counter(w for w in lower if w in CLAUSE_MARKERS)
    modal_freq = Counter(w for w in lower if w in MODALS)
    person = {k: sum(1 for w in lower if w in s) for k, s in PERSON_PRONOUNS.items()}
    marker_count = sum(marker_freq.values())
    return {
        "clause_markers": [{"word": w, "count": c} for w, c in marker_freq.most_common(8)],
        "clause_marker_count": marker_count,
        "clause_marker_density": round(marker_count / n * 100, 1) if n else 0.0,
        "modals": [{"word": w, "count": c} for w, c in modal_freq.most_common(6)],
        "modal_count": sum(modal_freq.values()),
        "pronouns": {
            "first": person["first"],
            "second": person["second"],
            "third": person["third"],
        },
        "questions": sum(1 for s in sentences if "?" in s),
        "exclamations": sum(1 for s in sentences if "!" in s),
    }


def _clamp_score(v: float) -> int:
    return int(round(max(0.0, min(100.0, v))))


# ------------------------------------------------------------------ 核心计算


def compute_metrics(text: str) -> dict:
    text = (text or "").strip()
    words = _words(text)
    n_words = len(words)
    sentences = split_sentences(text)
    paragraphs = split_paragraphs(text)

    lengths = [len(_words(s)) for s in sentences if _words(s)]
    n_sent = len(lengths)
    avg_len = sum(lengths) / n_sent if n_sent else 0.0
    if n_sent:
        var = sum((x - avg_len) ** 2 for x in lengths) / n_sent
        sd = math.sqrt(var)
        cv = sd / avg_len if avg_len else 0.0
        med = sorted(lengths)[n_sent // 2] if n_sent % 2 else (sorted(lengths)[n_sent // 2 - 1] + sorted(lengths)[n_sent // 2]) / 2
    else:
        sd = cv = med = 0.0

    buckets = {"short": 0, "medium": 0, "long": 0, "xlong": 0}
    for x in lengths:
        if x <= 10:
            buckets["short"] += 1
        elif x <= 20:
            buckets["medium"] += 1
        elif x <= 35:
            buckets["long"] += 1
        else:
            buckets["xlong"] += 1

    lower = [w.lower() for w in words]
    types = set(lower)
    ttr = len(types) / n_words if n_words else 0.0
    guiraud = len(types) / math.sqrt(n_words) if n_words else 0.0

    letters = sum(len(w) for w in words)
    avg_word_len = letters / n_words if n_words else 0.0
    long_words = [w for w in words if len(w) >= 8]
    long_word_ratio = len(long_words) / n_words * 100 if n_words else 0.0

    quoted = " ".join(m.group(1) for m in QUOTE_RE.finditer(text))
    q_words = len(_words(quoted))
    dialogue_ratio = q_words / n_words * 100 if n_words else 0.0
    dialogue_sentences = sum(1 for s in sentences if QUOTE_RE.search(s))

    connective_count = sum(1 for w in lower if w in CONNECTIVES)
    connective_density = connective_count / n_words * 100 if n_words else 0.0

    tokens = [w.lower() for w in _words(text)]
    passive_count = 0
    for i, tok in enumerate(tokens):
        if tok in BE_FORMS:
            window = tokens[i + 1: i + 4]
            for w in window:
                if (len(w) >= 4 and w.endswith("ed") and w not in {"bed", "red", "need", "seed", "feed", "weed"}) or w in IRREGULAR_PARTICIPLES:
                    passive_count += 1
                    break
    passive_ratio = passive_count / n_words * 100 if n_words else 0.0

    punct_count = len(PUNCT_RE.findall(text))
    punctuation_density = punct_count / n_words * 100 if n_words else 0.0
    punct_breakdown = {
        "逗号": text.count(","),
        "句号": text.count("."),
        "分号": text.count(";"),
        "冒号": text.count(":"),
        "问号": text.count("?"),
        "感叹号": text.count("!"),
        "破折号": text.count("—") + text.count("–"),
    }

    longest_sentence = ""
    if sentences:
        longest_sentence = max(sentences, key=lambda s: len(_words(s)))

    metrics = {
        "chars": len(text),
        "words": n_words,
        "sentences": n_sent,
        "paragraphs": len(paragraphs),
        "avg_sentence_length": round(avg_len, 1),
        "median_sentence_length": round(med, 1),
        "max_sentence_length": max(lengths) if lengths else 0,
        "sentence_sd": round(sd, 1),
        "sentence_cv": round(cv, 2),
        "buckets": {
            k: {
                "count": v,
                "percent": round(v / n_sent * 100, 1) if n_sent else 0.0,
            }
            for k, v in buckets.items()
        },
        "avg_word_length": round(avg_word_len, 2),
        "long_word_ratio": round(long_word_ratio, 1),
        "long_word_samples": long_words[:6],
        "ttr": round(ttr, 3),
        "guiraud": round(guiraud, 2),
        "dialogue_ratio": round(dialogue_ratio, 1),
        "dialogue_sentences": dialogue_sentences,
        "connective_density": round(connective_density, 1),
        "connective_count": connective_count,
        "passive_ratio": round(passive_ratio, 1),
        "passive_count": passive_count,
        "punctuation_density": round(punctuation_density, 1),
        "punct_breakdown": punct_breakdown,
        "longest_sentence": longest_sentence[:220],
    }
    metrics["scores"] = radar_scores(metrics)
    metrics["definitions"] = {
        "sentence_cv": "句长标准差 ÷ 平均句长，越大句子长短越有起伏",
        "guiraud": "词汇种类数 ÷ √总词数，衡量用词丰富度（比 TTR 更不受篇幅影响）",
        "long_word_ratio": "字母数 ≥ 8 的词占总词数比例（长难词比例）",
        "dialogue_ratio": "引号内对话词数占总词数比例",
        "connective_density": "连接词（and/but/however/although 等）每百词出现次数",
        "passive_ratio": "be 动词 + 过去分词结构每百词次数（规则估算）",
        "punctuation_density": "标点符号每百词个数",
    }
    metrics["tokens"] = token_stats(text)
    metrics["lexical"] = lexical_stats(text)
    metrics["syntax"] = syntax_stats(text, sentences)
    metrics["sentence_items"] = [
        {"n": i + 1, "words": len(_words(s)), "text": s[:240]}
        for i, s in enumerate(sentences)
    ][:80]
    return metrics


def radar_scores(m: dict) -> dict:
    return {
        "sentence_variety": _clamp_score(m["sentence_cv"] / 0.9 * 100),
        "lexical_richness": _clamp_score((m["guiraud"] - 3) / 9 * 100),
        "long_words": _clamp_score(m["long_word_ratio"] / 25 * 100),
        "dialogue": _clamp_score(m["dialogue_ratio"] / 60 * 100),
        "connectives": _clamp_score(m["connective_density"] / 12 * 100),
        "punctuation": _clamp_score(m["punctuation_density"] / 18 * 100),
    }


RADAR_DIMS = [
    ("sentence_variety", "句长变化"),
    ("lexical_richness", "词汇丰富度"),
    ("long_words", "长难词占比"),
    ("dialogue", "对话占比"),
    ("connectives", "连接词密度"),
    ("punctuation", "标点密度"),
]

# ------------------------------------------------------------------ 参考风格样本（均为公版作品开篇短段）

REFERENCE_TEXTS = [
    {
        "id": "austen",
        "name": "简·奥斯汀",
        "meta": "《傲慢与偏见》开篇",
        "text": (
            "It is a truth universally acknowledged, that a single man in possession of a good fortune, "
            "must be in want of a wife. However little known the feelings or views of such a man may be "
            "on his first entering a neighbourhood, this truth is so well fixed in the minds of the "
            "surrounding families, that he is considered as the rightful property of some one or other "
            "of their daughters."
        ),
    },
    {
        "id": "dickens",
        "name": "查尔斯·狄更斯",
        "meta": "《双城记》开篇",
        "text": (
            "It was the best of times, it was the worst of times, it was the age of wisdom, it was the "
            "age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the "
            "season of Light, it was the season of Darkness, it was the spring of hope, it was the winter "
            "of despair, we had everything before us, we had nothing before us, we were all going direct "
            "to Heaven, we were all going direct the other way—in short, the period was so far like the "
            "present period, that some of its noisiest authorities insisted on its being received, for "
            "good or for evil, in the superlative degree of comparison only."
        ),
    },
    {
        "id": "twain",
        "name": "马克·吐温",
        "meta": "《哈克贝利·费恩历险记》开篇",
        "text": (
            "You don't know about me without you have read a book by the name of The Adventures of Tom "
            "Sawyer; but that ain't no matter. That book was made by Mr. Mark Twain, and he told the "
            "truth, mainly. There was things which he stretched, but mainly he told the truth."
        ),
    },
    {
        "id": "melville",
        "name": "赫尔曼·梅尔维尔",
        "meta": "《白鲸》开篇",
        "text": (
            "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in "
            "my purse, and nothing particular to interest me on shore, I thought I would sail about a "
            "little and see the watery part of the world."
        ),
    },
]


def build_reference_profiles() -> list[dict]:
    profiles = [compute_metrics(r["text"]) for r in REFERENCE_TEXTS]
    avg_scores = {}
    for key, _ in RADAR_DIMS:
        avg_scores[key] = int(round(sum(p["scores"][key] for p in profiles) / len(profiles)))
    out = [{
        "id": "benchmark",
        "name": "文学综合基准",
        "meta": "奥斯汀 / 狄更斯 / 马克·吐温 / 梅尔维尔 四段经典选段平均",
        "scores": avg_scores,
    }]
    for r, p in zip(REFERENCE_TEXTS, profiles):
        out.append({
            "id": r["id"],
            "name": r["name"],
            "meta": r["meta"],
            "scores": p["scores"],
            "summary": {
                "words": p["words"],
                "avg_sentence_length": p["avg_sentence_length"],
                "sentence_cv": p["sentence_cv"],
                "guiraud": p["guiraud"],
                "long_word_ratio": p["long_word_ratio"],
                "dialogue_ratio": p["dialogue_ratio"],
                "connective_density": p["connective_density"],
                "passive_ratio": p["passive_ratio"],
                "punctuation_density": p["punctuation_density"],
            },
        })
    return out


REFERENCE_PROFILES = build_reference_profiles()


def get_reference(ref_id: str | None) -> dict | None:
    if not ref_id or ref_id == "none":
        return None
    for r in REFERENCE_PROFILES:
        if r["id"] == ref_id:
            return r
    return REFERENCE_PROFILES[0]


def analyze_metrics(text: str, ref_id: str | None = "benchmark") -> dict:
    m = compute_metrics(text)
    ref = get_reference(ref_id)
    return {
        "ok": True,
        "metrics": m,
        "radar_dims": [{"key": k, "label": label} for k, label in RADAR_DIMS],
        "reference": ref,
        "references": [
            {"id": r["id"], "name": r["name"], "meta": r["meta"]}
            for r in REFERENCE_PROFILES
        ],
    }
