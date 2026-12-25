/* 文风实验室 · 前端：信封开场、侧边栏功能视图、本地指标图表、模型解读与人物关系图 */

/* ============================================================ 文学样例 */

const EXCERPTS = [
  {
    id: "austen-dialogue",
    author: "简·奥斯汀", authorEn: "Jane Austen",
    work: "《傲慢与偏见》", workEn: "Pride and Prejudice", year: "1813",
    img: "img/austen.jpg", mono: "JA",
    label: "班纳特夫妇的对话",
    tags: ["对话", "反讽"], ref: "austen",
    text:
      "“My dear Mr. Bennet,” said his lady to him one day, “have you heard that Netherfield Park is let at last?”\n" +
      "Mr. Bennet replied that he had not.\n" +
      "“But it is,” returned she; “for Mrs. Long has just been here, and she told me all about it.”\n" +
      "Mr. Bennet made no answer.\n" +
      "“Do you not want to know who has taken it?” cried his wife impatiently.\n" +
      "“You want to tell me, and I have no objection to hearing it.”\n" +
      "This was invitation enough.\n" +
      "“Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.”\n" +
      "“What is his name?”\n" +
      "“Bingley.”\n" +
      "“Is he married or single?”\n" +
      "“Oh! single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!”",
  },
  {
    id: "austen",
    author: "简·奥斯汀", authorEn: "Jane Austen",
    work: "《傲慢与偏见》", workEn: "Pride and Prejudice", year: "1813",
    img: "img/austen.jpg", mono: "JA",
    label: "开篇的反讽",
    tags: ["长句", "反讽"], ref: "austen",
    text:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
  },
  {
    id: "dickens",
    author: "查尔斯·狄更斯", authorEn: "Charles Dickens",
    work: "《双城记》", workEn: "A Tale of Two Cities", year: "1859",
    img: "img/dickens.jpg", mono: "CD",
    label: "开篇的排比",
    tags: ["长句", "反讽"], ref: "dickens",
    text:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair, we had everything before us, we had nothing before us, we were all going direct to Heaven, we were all going direct the other way—in short, the period was so far like the present period, that some of its noisiest authorities insisted on its being received, for good or for evil, in the superlative degree of comparison only.",
  },
  {
    id: "twain",
    author: "马克·吐温", authorEn: "Mark Twain",
    work: "《哈克贝利·费恩历险记》", workEn: "Adventures of Huckleberry Finn", year: "1884",
    img: "img/twain.jpg", mono: "MT",
    label: "口语化的第一人称",
    tags: ["第一人称", "短句"], ref: "twain",
    text:
      "You don't know about me without you have read a book by the name of The Adventures of Tom Sawyer; but that ain't no matter. That book was made by Mr. Mark Twain, and he told the truth, mainly. There was things which he stretched, but mainly he told the truth.",
  },
  {
    id: "melville",
    author: "赫尔曼·梅尔维尔", authorEn: "Herman Melville",
    work: "《白鲸》", workEn: "Moby-Dick", year: "1851",
    img: "img/melville.jpg", mono: "HM",
    label: "召唤式的开篇",
    tags: ["第一人称", "短句"], ref: "melville",
    text:
      "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
  },
  {
    id: "poe",
    author: "埃德加·爱伦·坡", authorEn: "Edgar Allan Poe",
    work: "《厄舍府的倒塌》", workEn: "The Fall of the House of Usher", year: "1839",
    img: "img/poe.jpg", mono: "EP",
    label: "哥特式的长句",
    tags: ["哥特", "长句"], ref: "none",
    text:
      "During the whole of a dull, dark, and soundless day in the autumn of the year, when the clouds hung oppressively low in the heavens, I had been passing alone, on horseback, through a singularly dreary tract of country; and at length found myself, as the shades of the evening drew on, within view of the melancholy House of Usher.",
  },
  {
    id: "bronte",
    author: "夏洛蒂·勃朗特", authorEn: "Charlotte Brontë",
    work: "《简·爱》", workEn: "Jane Eyre", year: "1847",
    img: "img/charlotte-bronte.jpg", mono: "CB",
    label: "寒冷开场的自述",
    tags: ["第一人称", "景物"], ref: "none",
    text:
      "There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further out-door exercise was now out of the question.",
  },
  {
    id: "wilde",
    author: "奥斯卡·王尔德", authorEn: "Oscar Wilde",
    work: "《道林·格雷的画像》", workEn: "The Picture of Dorian Gray", year: "1890",
    img: "img/wilde.jpg", mono: "OW",
    label: "香气先于人物登场",
    tags: ["景物", "长句"], ref: "none",
    text:
      "The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.",
  },
  {
    id: "conrad",
    author: "约瑟夫·康拉德", authorEn: "Joseph Conrad",
    work: "《黑暗的心》", workEn: "Heart of Darkness", year: "1899",
    img: "img/conrad.jpg", mono: "JC",
    label: "泰晤士河上的静",
    tags: ["景物", "长句"], ref: "none",
    text:
      "The Nellie, a cruising yawl, swung to her anchor without a flutter of the sails, and was at rest. The flood had made, the wind was nearly calm, and being bound down the river, the only thing for it was to come to and wait for the turn of the tide.",
  },
  {
    id: "fitzgerald",
    author: "F. S. 菲茨杰拉德", authorEn: "F. Scott Fitzgerald",
    work: "《了不起的盖茨比》", workEn: "The Great Gatsby", year: "1925",
    img: "img/fitzgerald.jpg", mono: "FZ",
    label: "父亲的那句忠告",
    tags: ["第一人称", "对话"], ref: "none",
    text:
      "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since.\n" +
      "“Whenever you feel like criticizing any one,” he told me, “just remember that all the people in this world haven't had the advantages that you've had.”",
  },
  {
    id: "joyce",
    author: "詹姆斯·乔伊斯", authorEn: "James Joyce",
    work: "《都柏林人·阿拉比》", workEn: "Dubliners: Araby", year: "1914",
    img: "img/joyce.jpg", mono: "JJ",
    label: "北里士满街的盲巷",
    tags: ["第一人称", "景物"], ref: "none",
    text:
      "North Richmond Street, being blind, was a quiet street except at the hour when the Christian Brothers' School set the boys free. An uninhabited house of two storeys stood at the blind end, detached from its neighbours in a square ground. The other houses of the street, conscious of decent lives within them, gazed at one another with brown imperturbable faces.",
  },
  {
    id: "chopin",
    author: "凯特·肖邦", authorEn: "Kate Chopin",
    work: "《一小时的故事》", workEn: "The Story of an Hour", year: "1894",
    img: "img/chopin.jpg", mono: "KC",
    label: "坏消息要轻轻地说",
    tags: ["心理", "反讽"], ref: "none",
    text:
      "Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband's death.\n" +
      "It was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing. Her husband's friend Richards was there, too, near her. It was he who had been in the newspaper office when intelligence of the railroad disaster was received, with Brently Mallard's name leading the list of “killed.” He had only taken the time to assure himself of its truth by a second telegram, and had hastened to forestall any less careful, less tender friend in bearing the sad message.",
  },
  {
    id: "woolf",
    author: "弗吉尼亚·伍尔夫", authorEn: "Virginia Woolf",
    work: "《达洛维夫人》", workEn: "Mrs Dalloway", year: "1925",
    img: null, mono: "VW",
    label: "一个清晨的念头",
    tags: ["心理", "短句"], ref: "none",
    text:
      "Mrs. Dalloway said she would buy the flowers herself.\n" +
      "For Lucy had her work cut out for her. The doors would be taken off their hinges; Rumpelmayer's men were coming. And then, thought Clarissa Dalloway, what a morning—fresh as if issued to children on a beach.\n" +
      "What a lark! What a plunge! For so it had always seemed to her, when, with a little squeak of the hinges, which she could hear now, she had burst open the French windows and plunged at Bourton into the open air.",
  },
  {
    id: "ohenry",
    author: "欧·亨利", authorEn: "O. Henry",
    work: "《麦琪的礼物》", workEn: "The Gift of the Magi", year: "1905",
    img: null, mono: "OH",
    label: "一元八十七分",
    tags: ["心理", "短句"], ref: "none",
    text:
      "One dollar and eighty-seven cents. That was all. And sixty cents of it was in pennies. Pennies saved one and two at a time by bulldozing the grocer and the vegetable man and the butcher until one's cheeks burned with the silent imputation of parsimony that such close dealing implied. Three times Della counted it. One dollar and eighty-seven cents. And the next day would be Christmas.",
  },
  {
    id: "thoreau",
    author: "亨利·戴维·梭罗", authorEn: "Henry David Thoreau",
    work: "《瓦尔登湖》", workEn: "Walden", year: "1854",
    img: "img/thoreau.jpg", mono: "HT",
    label: "我在林中的两年",
    tags: ["第一人称", "景物"], ref: "none",
    text:
      "When I wrote the following pages, or rather the bulk of them, I lived alone, in the woods, a mile from any neighbor, in a house which I had built myself, on the shore of Walden Pond, in Concord, Massachusetts, and earned my living by the labor of my hands only. I lived there two years and two months. At present I am a sojourner in civilized life again.",
  },
];

const QUICK_IDS = ["austen-dialogue", "dickens", "chopin", "poe"];

const VIEW_META = {
  workspace: { group: "阅读台", name: "原文与样例" },
  library: { group: "阅读台", name: "文学样例库" },
  syntax: { group: "文本细读", name: "文风句法分析" },
  lexical: { group: "文本细读", name: "词汇丰富度" },
  tokens: { group: "文本细读", name: "分词与停用词" },
  emotion: { group: "人物研究", name: "人物情感分析" },
  relations: { group: "人物研究", name: "人物关系图" },
  features: { group: "文体与证据", name: "文体特征与模仿" },
  annot: { group: "文体与证据", name: "原文标注" },
};

const REL_COLORS = {
  "亲情": "#a3542e", "爱情": "#9c3b52", "敌对": "#6b2a24", "友谊": "#4f6b53",
  "主仆": "#9c7b4a", "利用": "#6a4c7a", "疏远": "#8a8275", "其他": "#7a6f5f",
};
const REL_DASH = new Set(["敌对", "疏远", "利用"]);

const state = {
  view: "workspace",
  refId: "benchmark",
  refs: [],
  text: "",
  sample: null,
  metricsRes: null,
  interp: null,
  status: "idle", // idle | local | model | done | error
  modelError: "",
  error: "",
  running: false,
  libTag: "全部",
};

/* ============================================================ 工具 */

const $ = (id) => document.getElementById(id);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function norm(s) {
  return String(s || "").toLowerCase().replace(/\s+/g, " ").trim();
}

async function api(path, body) {
  const opt =
    body === undefined
      ? {}
      : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
  const r = await fetch(path, opt);
  let data = null;
  try { data = await r.json(); } catch (e) { data = null; }
  if (!r.ok || (data && data.ok === false)) {
    throw new Error((data && data.error) || `请求失败：${r.status}`);
  }
  return data || {};
}

function countWords(v) {
  return (String(v || "").match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length;
}

function loadingHTML(msg) {
  return `<div class="loading-line"><span class="dots"><i></i><i></i><i></i></span>${esc(msg)}</div>`;
}

function loadingCard(msg) {
  return `<div class="card">${loadingHTML(msg)}</div>`;
}

function emptyState(title, desc) {
  return `<div class="card empty-card">
    <svg class="empty-orn" viewBox="0 0 120 90" fill="none" stroke="#9c7b4a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60 24c-9-6-21-8-34-7v46c13-1 25 1 34 7 9-6 21-8 34-7V17c-13-1-25 1-34 7z"/>
      <path d="M60 24v46"/>
      <path d="M34 33c6 0 11 1 16 3M34 43c6 0 11 1 16 3M70 36c5-2 10-3 16-3M70 46c5-2 10-3 16-3"/>
      <path d="M84 8l-9 17 12-3-7 14" stroke="#7b2b26"/>
    </svg>
    <h3>${esc(title)}</h3>
    <p>${esc(desc)}</p>
    <button type="button" class="btn-wine" data-goto="workspace">去阅读台贴入原文</button>
  </div>`;
}

function statHTML(s) {
  return `<div class="stat">
    <div class="stat-label">${esc(s.label)}</div>
    <div class="stat-value">${esc(String(s.value))}<small>${esc(s.unit || "")}</small></div>
    <div class="stat-def">${esc(s.def || "")}</div>
  </div>`;
}

/* ============================================================ 信封开场 */

let opening = false;

function openCover() {
  if (opening || document.body.classList.contains("entered")) return;
  opening = true;
  const cover = $("cover");
  cover.classList.add("opening");
  setTimeout(() => { document.body.classList.add("entered"); }, 1550);
  setTimeout(() => { cover.classList.remove("opening"); opening = false; }, 2400);
}

function reseal() {
  const cover = $("cover");
  cover.classList.add("no-anim");
  document.body.classList.remove("entered");
  cover.classList.remove("opening");
  window.scrollTo(0, 0);
  void cover.offsetWidth;
  setTimeout(() => cover.classList.remove("no-anim"), 90);
  opening = false;
}

/* ============================================================ 外壳：导航 / 顶部 / 当前文本 */

function switchView(view) {
  if (!VIEW_META[view]) return;
  state.view = view;
  $$(".view").forEach((sec) => { sec.hidden = sec.id !== "view-" + view; });
  $("crumbGroup").textContent = VIEW_META[view].group;
  $("crumbView").textContent = VIEW_META[view].name;
  renderAll();
  window.scrollTo(0, 0);
}

function updateNavState() {
  const localReady = !!state.metricsRes;
  const modelLoading = state.status === "model" && state.running;
  const modelReady = !!state.interp;
  $$(".nav-item").forEach((btn) => {
    const v = btn.dataset.view;
    btn.classList.toggle("active", v === state.view);
    const mark = btn.querySelector(".nav-mark");
    if (!mark) return;
    if (v === "syntax" || v === "lexical" || v === "tokens") {
      mark.textContent = localReady ? "✓" : "";
      mark.className = "nav-mark" + (localReady ? " done" : "");
    } else if (["emotion", "relations", "features", "annot"].includes(v)) {
      if (modelReady) {
        mark.textContent = "✓";
        mark.className = "nav-mark done";
      } else if (modelLoading) {
        mark.textContent = "…";
        mark.className = "nav-mark loading";
      } else {
        mark.textContent = "";
        mark.className = "nav-mark";
      }
    }
  });
}

function updateMeta() {
  const s = state.sample;
  const hasText = (text.value || "").trim().length > 0;
  const topExcerpt = $("topExcerpt");
  const sideExcerpt = $("sideExcerpt");
  if (s) {
    topExcerpt.hidden = false;
    sideExcerpt.hidden = false;
    const portrait = s.img ? `<img src="${s.img}" alt="">` : esc(s.mono);
    $("topAvatar").innerHTML = portrait;
    $("topMeta").textContent = `${s.author} · ${s.work}`;
    $("sidePortrait").innerHTML = portrait;
    $("sideAuthor").textContent = s.author;
    $("sideWork").textContent = `${s.work} · ${s.year}`;
  } else if (hasText) {
    topExcerpt.hidden = false;
    sideExcerpt.hidden = false;
    const n = countWords(text.value);
    $("topAvatar").innerHTML = "文";
    $("topMeta").textContent = `自选文本 · ${n} 词`;
    $("sidePortrait").innerHTML = "文";
    $("sideAuthor").textContent = "自选文本";
    $("sideWork").textContent = `${n} 词 · 贴在阅读台`;
  } else {
    topExcerpt.hidden = true;
    sideExcerpt.hidden = true;
  }
}

function syncSample() {
  const t = (text.value || "").trim();
  const hit = EXCERPTS.find((s) => s.text.trim() === t);
  state.sample = hit || null;
}

function renderAll() {
  updateNavState();
  updateMeta();
  renderCurrentView();
}

function renderCurrentView() {
  switch (state.view) {
    case "workspace": renderWorkspace(); break;
    case "library": renderLibrary(); break;
    case "syntax": renderSyntax(); break;
    case "lexical": renderLexical(); break;
    case "tokens": renderTokens(); break;
    case "emotion": renderEmotion(); break;
    case "relations": renderRelations(); break;
    case "features": renderFeatures(); break;
    case "annot": renderAnnot(); break;
  }
}

/* ============================================================ 阅读台 */

const text = $("text");
const wordCount = $("wordCount");
const errorMsg = $("errorMsg");
const runBtn = $("runBtn");
const runStatus = $("runStatus");

function updateCount() {
  wordCount.textContent = `${countWords(text.value)} 词`;
}

function onTextInput() {
  updateCount();
  syncSample();
  updateMeta();
}

function renderRefChips() {
  const items = state.refs.map((r) => ({
    id: r.id,
    label: r.id === "benchmark" ? "文学综合基准" : r.name,
  }));
  items.push({ id: "none", label: "不对比" });
  $$(".ref-chips").forEach((box) => {
    box.innerHTML = items
      .map((it) => `<button type="button" class="chip${it.id === state.refId ? " active" : ""}" data-ref="${esc(it.id)}">${esc(it.label)}</button>`)
      .join("");
  });
}

function currentRef() {
  if (state.refId === "none") return null;
  return state.refs.find((r) => r.id === state.refId) || state.refs[0] || null;
}

function renderQuickSamples() {
  const box = $("quickSamples");
  box.innerHTML = QUICK_IDS.map((id) => {
    const s = EXCERPTS.find((x) => x.id === id);
    if (!s) return "";
    const pic = s.img ? `<img src="${s.img}" alt="">` : esc(s.mono);
    return `<button type="button" class="quick-item" data-sample="${esc(s.id)}">
      <span class="qi-pic">${pic}</span>
      <span class="qi-txt">
        <span class="qi-author">${esc(s.author)} · ${esc(s.year)}</span>
        <span class="qi-work">${esc(s.work)} · ${esc(s.label)}</span>
        <span class="qi-tag">${s.tags.map((t) => "#" + t).join("  ")}</span>
      </span>
      <span class="qi-arrow">→</span>
    </button>`;
  }).join("");
}

function renderRunStatus() {
  if (!state.metricsRes && state.status === "idle") {
    runStatus.hidden = true;
    runStatus.innerHTML = "";
    return;
  }
  runStatus.hidden = false;
  const localDone = !!state.metricsRes;
  const modelLoading = state.status === "model";
  const modelDone = state.status === "done";
  const modelClass = modelDone ? "done" : modelLoading ? "loading" : "";
  let html =
    `<span class="step ${localDone ? "done" : "loading"}"><i></i>本地指标</span>` +
    `<span class="step ${modelClass}"><i></i>文体与人物解读</span>` +
    `<span class="step ${modelClass}"><i></i>人物关系图</span>`;
  const err = state.modelError || state.error;
  if (err) html += `<span class="step" style="color:#a23a2a;border-color:#e0c2bb;background:#f8ece9"><i></i>${esc(err)}</span>`;
  runStatus.innerHTML = html;
}

function renderWorkspace() {
  renderQuickSamples();
  renderRefChips();
  renderRunStatus();
  updateCount();
}

/* ============================================================ 文学样例库 */

function renderLibrary() {
  const filters = $("libFilters");
  const grid = $("libraryGrid");
  const tags = ["全部", ...Array.from(new Set(EXCERPTS.flatMap((s) => s.tags)))];
  filters.innerHTML = tags
    .map((t) => `<button type="button" class="chip${t === state.libTag ? " active" : ""}" data-libtag="${esc(t)}">${esc(t)}</button>`)
    .join("");
  const list = state.libTag === "全部" ? EXCERPTS : EXCERPTS.filter((s) => s.tags.includes(state.libTag));
  grid.innerHTML = list.map((s) => `
    <article class="lib-card">
      <div class="lib-cover">
        ${s.img ? `<img src="${s.img}" alt="${esc(s.author)}">` : `<span class="lib-mono">${esc(s.mono)}</span>`}
        <span class="lib-tagline">${esc(s.label)}</span>
      </div>
      <div class="lib-body">
        <div class="lib-author">${esc(s.author)} · ${esc(s.authorEn)}</div>
        <div class="lib-work">${esc(s.work)}<small>${esc(s.workEn)}</small></div>
        <p class="lib-preview">${esc(s.text.replace(/\s+/g, " ").slice(0, 150))}…</p>
        <div class="lib-foot">
          <span class="lib-year">${esc(s.year)} · ${s.tags.map((t) => "「" + t + "」").join(" ")}</span>
          <button type="button" class="lib-load" data-sample="${esc(s.id)}">载入并细读</button>
        </div>
      </div>
    </article>`).join("");
}

function loadSampleById(id) {
  const s = EXCERPTS.find((x) => x.id === id);
  if (!s) return;
  state.sample = s;
  state.refId = s.ref || "none";
  text.value = s.text;
  updateCount();
  if (state.view === "library") switchView("workspace");
  else renderAll();
  analyze();
}

/* ============================================================ 分析流程 */

function setBusy(b) {
  runBtn.disabled = b;
  runBtn.textContent = b ? "细读中…" : "开始细读";
  state.running = b;
}

async function analyze() {
  const raw = text.value.trim();
  errorMsg.textContent = "";
  if (raw.length < 40) {
    errorMsg.textContent = "文本太短，至少贴入两三句英文。";
    return;
  }
  if (state.running) return;

  syncSample();
  const payloadText = raw.slice(0, 6000);
  state.text = payloadText;
  state.metricsRes = null;
  state.interp = null;
  state.modelError = "";
  state.error = "";
  state.status = "local";
  setBusy(true);
  renderAll();

  try {
    const mres = await api("/api/metrics", { text: payloadText, ref_id: state.refId });
    mres.reference = currentRef() || mres.reference || null;
    state.metricsRes = mres;
    state.status = "model";
    renderAll();
    if (state.view === "workspace" || state.view === "library") switchView("syntax");
    else renderCurrentView();

    try {
      const ires = await api("/api/interpret", { text: payloadText, metrics: mres.metrics });
      state.interp = ires;
      state.status = "done";
    } catch (e) {
      state.modelError = e.message || "模型解读失败";
      state.status = "error";
    }
  } catch (e) {
    state.error = e.message || "硬指标计算失败";
    state.status = "idle";
    errorMsg.textContent = state.error;
  } finally {
    setBusy(false);
    renderAll();
  }
}

function clearAll() {
  text.value = "";
  state.text = "";
  state.sample = null;
  state.metricsRes = null;
  state.interp = null;
  state.status = "idle";
  state.modelError = "";
  state.error = "";
  errorMsg.textContent = "";
  updateCount();
  renderAll();
  text.focus();
}

/* ============================================================ 图表：雷达 / 条形 / 句长 */

function radarSVG(dims, userScores, refScores) {
  const W = 460, H = 400, cx = 230, cy = 196, R = 132;
  const n = dims.length || 1;
  const angle = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const point = (i, v) => {
    const a = angle(i);
    const r = (R * Math.max(0, Math.min(100, Number(v) || 0))) / 100;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  const poly = (scores) =>
    dims.map((d, i) => {
      const [x, y] = point(i, scores[d.key] ?? 0);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");

  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="文体雷达图">`;
  [25, 50, 75, 100].forEach((v) => {
    const ring = {};
    dims.forEach((d) => (ring[d.key] = v));
    s += `<polygon points="${poly(ring)}" fill="none" stroke="#e2d7c3" stroke-width="1"/>`;
  });
  dims.forEach((d, i) => {
    const [x, y] = point(i, 100);
    s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e2d7c3" stroke-width="1"/>`;
    const a = angle(i);
    const lr = R + 26;
    const lx = cx + Math.cos(a) * lr;
    const ly = cy + Math.sin(a) * lr;
    let anchor = "middle";
    if (Math.cos(a) > 0.25) anchor = "start";
    else if (Math.cos(a) < -0.25) anchor = "end";
    let dy = "0.35em";
    if (Math.sin(a) < -0.8) dy = "-0.1em";
    if (Math.sin(a) > 0.8) dy = "0.9em";
    s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" dy="${dy}" font-size="13" fill="#4a3f33" font-family="inherit">${esc(d.label)}</text>`;
  });
  if (refScores) {
    s += `<polygon points="${poly(refScores)}" fill="rgba(156,123,74,0.08)" stroke="#9c7b4a" stroke-width="1.7" stroke-dasharray="6 5" stroke-linejoin="round"/>`;
  }
  s += `<polygon points="${poly(userScores)}" fill="rgba(123,43,38,0.10)" stroke="#7b2b26" stroke-width="2.3" stroke-linejoin="round"/>`;
  dims.forEach((d, i) => {
    const [x, y] = point(i, userScores[d.key] ?? 0);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#7b2b26" stroke="#fbf7ee" stroke-width="1.5"/>`;
  });
  s += `</svg>`;
  return s;
}

function barsHTML(dims, user, refScores) {
  return dims.map((d) => {
    const u = Number(user[d.key] ?? 0);
    const r = refScores ? Number(refScores[d.key] ?? 0) : null;
    return `<div class="bc-row">
      <div class="bc-label">${esc(d.label)}</div>
      <div class="bc-track">
        <div class="bc-bar-track"><div class="bc-fill bc-user" style="width:${u}%"></div></div>
        ${r !== null ? `<div class="bc-bar-track"><div class="bc-fill bc-ref" style="width:${r}%"></div></div>` : ""}
      </div>
      <div class="bc-val"><b>${u}</b>${r !== null ? ` / ${r}` : ""}</div>
    </div>`;
  }).join("");
}

function lenDistHTML(buckets) {
  const defs = [
    ["short", "短句", "≤10 词"],
    ["medium", "中句", "11–20 词"],
    ["long", "长句", "21–35 词"],
    ["xlong", "超长句", ">35 词"],
  ];
  return defs.map(([k, name, range]) => {
    const b = (buckets || {})[k] || { count: 0, percent: 0 };
    return `<div class="ld-row">
      <div class="ld-label">${name}<small>${range}</small></div>
      <div class="ld-track"><div class="ld-fill" style="width:${b.percent}%"></div></div>
      <div class="ld-val"><b>${b.percent}%</b> · ${b.count} 句</div>
    </div>`;
  }).join("");
}

function punctHTML(pb) {
  return `<span>标点节奏</span>` +
    Object.entries(pb || {})
      .map(([k, v]) => `<span>${esc(k)} <b>${v}</b></span>`)
      .join("");
}

/* ============================================================ 3 文风句法分析 */

function syntaxFactsHTML(m) {
  const syn = m.syntax || {};
  const markers = syn.clause_markers || [];
  const modals = syn.modals || [];
  const p = syn.pronouns || { first: 0, second: 0, third: 0 };
  return `
    <div class="fact-block">
      <div class="fb-label">从属与从句引导词</div>
      <div class="fact-chips">${
        markers.length
          ? markers.map((x) => `<span class="fact-chip">${esc(x.word)}<b>${x.count}</b></span>`).join("")
          : `<span class="fact-chip zh">几乎没有从属连词</span>`
      }</div>
    </div>
    <div class="fact-block">
      <div class="fb-label">情态动词</div>
      <div class="fact-chips">${
        modals.length
          ? modals.map((x) => `<span class="fact-chip">${esc(x.word)}<b>${x.count}</b></span>`).join("")
          : `<span class="fact-chip zh">未出现情态动词</span>`
      }</div>
    </div>
    <div class="fact-block">
      <div class="fb-label">人称代词分布</div>
      <div class="pron-row">
        <div class="pron-box"><span>第一人称</span><b>${p.first ?? 0}</b></div>
        <div class="pron-box"><span>第二人称</span><b>${p.second ?? 0}</b></div>
        <div class="pron-box"><span>第三人称</span><b>${p.third ?? 0}</b></div>
      </div>
    </div>
    <div class="fact-block">
      <div class="fb-label">句类与语态</div>
      <div class="fact-chips">
        <span class="fact-chip zh">疑问句<b>${syn.questions ?? 0}</b></span>
        <span class="fact-chip zh">感叹句<b>${syn.exclamations ?? 0}</b></span>
        <span class="fact-chip zh">被动语态<b>${m.passive_count ?? 0}</b></span>
        <span class="fact-chip zh">对话占比<b>${m.dialogue_ratio}%</b></span>
      </div>
    </div>`;
}

function sentenceRowsHTML(m) {
  const items = m.sentence_items || [];
  if (!items.length) return `<div class="empty-line">没有切分出句子。</div>`;
  const maxLen = Math.max(...items.map((x) => x.words), 1);
  return items.map((it) => `
    <div class="sent-row">
      <span class="sent-no">${String(it.n).padStart(2, "0")}</span>
      <span class="sent-len"><i style="width:${Math.max(4, Math.round((it.words / maxLen) * 34))}px"></i>${it.words} 词</span>
      <span class="sent-text">${esc(it.text)}</span>
    </div>`).join("");
}

function renderSyntax() {
  const body = $("syntaxBody");
  const mres = state.metricsRes;
  if (!mres) {
    body.innerHTML = emptyState(
      "还没有可分析的文本",
      "先贴入一段英文文学文本，或从样例库挑一段经典开篇，这里会立刻算出句长、节奏与标点结构。"
    );
    return;
  }
  const m = mres.metrics;
  const ref = mres.reference || null;
  const dims = mres.radar_dims || [];
  const refScores = ref && ref.scores ? ref.scores : null;
  const refLabel = ref ? (ref.id === "benchmark" ? "文学综合基准" : ref.name) : "";
  const stats = [
    { label: "平均句长", value: m.avg_sentence_length, unit: "词", def: `中位 ${m.median_sentence_length} 词 · 最长 ${m.max_sentence_length} 词` },
    { label: "句长变化", value: m.sentence_cv, unit: "CV", def: `标准差 ${m.sentence_sd} 词，越大越起伏` },
    { label: "对话占比", value: m.dialogue_ratio, unit: "%", def: `${m.dialogue_sentences} 句含引号对话` },
    { label: "标点密度", value: m.punctuation_density, unit: "/百词", def: "标点总数 ÷ 总词数 × 100" },
  ];
  const refHide = ref ? "" : 'style="display:none"';
  body.innerHTML = `
    <div class="stat-grid">${stats.map(statHTML).join("")}</div>
    <div class="ref-line">
      <span class="mini-label">对比基准</span>
      <div class="chips ref-chips" id="refChipsSyntax"></div>
    </div>
    <div class="chart-grid">
      <div class="card">
        <div class="card-head">
          <h3>文体雷达</h3>
          <span class="legend"><i class="lg-user"></i>这段文本<i class="lg-ref" ${refHide}></i><span>${esc(refLabel)}</span></span>
        </div>
        <div class="radar-box">${radarSVG(dims, m.scores, refScores)}</div>
      </div>
      <div class="card">
        <div class="card-head">
          <h3>并排对比</h3>
          <span class="legend"><i class="lg-user"></i>本文<i class="lg-ref" ${refHide}></i>${esc(refLabel)}</span>
        </div>
        <div class="bar-compare">${barsHTML(dims, m.scores, refScores)}</div>
        <p class="lex-note">六项均归一化到 0–100：句长变化看节奏起伏，词汇丰富度看用词宽度，长难词、对话、连接词、标点看句法与语气。</p>
      </div>
    </div>
    <div class="syntax-two">
      <div class="card">
        <div class="card-head"><h3>句长分布与标点</h3><span class="counter">${m.sentences} 句 · ${m.words} 词</span></div>
        <div class="len-dist">${lenDistHTML(m.buckets)}</div>
        <div class="punct-line">${punctHTML(m.punct_breakdown)}</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>句法特征</h3><span class="counter">每百词 ${(m.syntax && m.syntax.clause_marker_density) ?? 0} 个从属标记</span></div>
        <div class="syntax-facts">${syntaxFactsHTML(m)}</div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>逐句句长</h3><span class="counter">共 ${(m.sentence_items || []).length} 句</span></div>
      <div class="sent-table">${sentenceRowsHTML(m)}</div>
    </div>`;
  renderRefChips();
}

/* ============================================================ 4 词汇丰富度 */

function renderLexical() {
  const body = $("lexicalBody");
  const mres = state.metricsRes;
  if (!mres) {
    body.innerHTML = emptyState(
      "还没有词汇数据",
      "先贴入一段英文文学文本，这里会算词汇丰富度、词长分布、长难词与一次词。"
    );
    return;
  }
  const m = mres.metrics;
  const lex = m.lexical || {};
  const tok = m.tokens || {};
  const stats = [
    { label: "Guiraud 指数", value: m.guiraud, unit: "", def: "词汇种类 ÷ √总词数，比 TTR 更不受篇幅影响" },
    { label: "TTR 类符形符比", value: m.ttr, unit: "", def: `${lex.distinct_words ?? "—"} 个不同词形 ÷ ${m.words} 词` },
    { label: "长难词比例", value: m.long_word_ratio, unit: "%", def: "8 个字母及以上的词" },
    { label: "平均词长", value: m.avg_word_length, unit: "字母", def: `共 ${lex.long_word_types ?? 0} 种长难词` },
  ];
  body.innerHTML = `
    <div class="stat-grid">${stats.map(statHTML).join("")}</div>
    <div class="lex-two">
      <div class="card">
        <div class="card-head"><h3>词长分布</h3><span class="counter">按词数（含重复）</span></div>
        <div class="hist">${
          (lex.length_hist || []).map((h) => `
          <div class="hist-row">
            <span class="hist-label">${esc(h.label)} 字母</span>
            <div class="hist-track"><div class="hist-fill" style="width:${h.percent}%"></div></div>
            <span class="hist-val"><b>${h.percent}%</b> · ${h.count}</span>
          </div>`).join("")
        }</div>
        <p class="lex-note">词长是最直观的“重量感”：短词多，节奏轻快；长词多，阅读变慢、书面感变强。</p>
      </div>
      <div class="card">
        <div class="card-head"><h3>长难词</h3><span class="counter">${lex.long_word_types ?? 0} 种 · ≥8 字母</span></div>
        <div class="chip-cloud">${
          (lex.long_words || []).map((w) => `<span class="word-chip long">${esc(w.word)}<b>×${w.count}</b></span>`).join("") ||
          `<span class="empty-line">没有 8 个字母以上的词。</span>`
        }</div>
        <p class="lex-note">长难词多不等于文风好，它只说明用词偏书面、偏拉丁语源，理解成本更高。</p>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>一次词</h3><span class="counter">${tok.hapax_count ?? 0} 个 · 占实词 ${tok.hapax_ratio ?? 0}%</span></div>
      <div class="chip-cloud">${
        (tok.hapax || []).map((w) => `<span class="word-chip hapax">${esc(w)}</span>`).join("") ||
        `<span class="empty-line">没有只出现一次的实词。</span>`
      }</div>
      <p class="lex-note">一次词是只出现一次的实词，越多说明作者越少重复；但也可能只是同一个词根的不同变形。</p>
    </div>`;
}

/* ============================================================ 5 分词与停用词 */

function renderTokens() {
  const body = $("tokensBody");
  const mres = state.metricsRes;
  if (!mres) {
    body.innerHTML = emptyState(
      "还没有分词结果",
      "先贴入一段英文文学文本，这里会把文本切成词，去掉停用词，列出实词词频与过滤后的文本。"
    );
    return;
  }
  const m = mres.metrics;
  const t = m.tokens || {};
  const stats = [
    { label: "总词数", value: t.tokens ?? m.words, unit: "词", def: `${m.sentences} 句 · ${m.paragraphs} 段` },
    { label: "不同词形", value: t.types ?? 0, unit: "种", def: "大小写统一后的词形数" },
    { label: "停用词占比", value: t.stopword_ratio ?? 0, unit: "%", def: `${t.stopword_tokens ?? 0} 个功能词 · ${t.stopword_types ?? 0} 种` },
    { label: "实词词数", value: t.content_tokens ?? 0, unit: "词", def: `${t.content_types ?? 0} 种 · 占 ${t.content_ratio ?? 0}%` },
  ];
  const cw = t.content_words || [];
  const maxC = Math.max(...cw.map((x) => x.count), 1);
  body.innerHTML = `
    <div class="stat-grid">${stats.map(statHTML).join("")}</div>
    <div class="token-two">
      <div class="card">
        <div class="card-head"><h3>高频实词</h3><span class="counter">已去掉停用词</span></div>
        <div class="word-bars">${
          cw.map((x) => `
          <div class="wb-row">
            <span class="wb-word" title="${esc(x.word)}">${esc(x.word)}</span>
            <div class="wb-track"><div class="wb-fill" style="width:${Math.round((x.count / maxC) * 100)}%"></div></div>
            <span class="wb-count">×${x.count}</span>
          </div>`).join("") || `<span class="empty-line">没有实词。</span>`
        }</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>停用词</h3><span class="counter">出现最多的 ${(t.stopwords || []).length} 个</span></div>
        <div class="stop-cloud">${
          (t.stopwords || []).map((x) => `<span class="stop-chip">${esc(x.word)}<b>${x.count}</b></span>`).join("") ||
          `<span class="empty-line">没有停用词。</span>`
        }</div>
        <p class="lex-note">停用词表是通用英文功能词表（约 180 词），含冠词、介词、代词、助动词与常见连词。</p>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>去掉停用词后的文本</h3><span class="counter">保留原词序与大小写</span></div>
      <div class="filtered-text">${esc(t.filtered_text || "（空）")}</div>
    </div>`;
}

/* ============================================================ 6 人物情感分析 */

function renderEmotion() {
  const body = $("emotionBody");
  if (!state.metricsRes) {
    body.innerHTML = emptyState(
      "还没有人物可分析",
      "先贴入一段有对话或人物动作的文本，模型会从动作、对话、心理与叙述者用词中找线索。"
    );
    return;
  }
  if (state.status === "model" && !state.interp) {
    body.innerHTML = loadingCard("模型正在细读文本，寻找人物的情感与性格线索…");
    return;
  }
  if (!state.interp) {
    body.innerHTML = `<div class="warn-box">${esc(state.modelError || "模型解读暂不可用")}。硬指标不受影响，可以稍后重新细读。</div>`;
    return;
  }
  const data = state.interp;
  const characters = data.characters || {};
  const chars = characters.characters || [];
  const warn = data.warning ? `<div class="warn-box">${esc(data.warning)}</div>` : "";
  if (!chars.length) {
    body.innerHTML = warn + `<div class="card"><div class="empty-line">${esc(characters.note || "这段文本里没有识别到可分析的人物。")}</div></div>`;
    return;
  }
  body.innerHTML = warn + `<div class="char-list">` + chars.map((c) => `
    <div class="char-card">
      <div class="char-head">
        <span class="char-name">${esc(c.name)}</span>
        ${c.emotion ? `<span class="emotion-pill">${esc(c.emotion)}</span>` : ""}
      </div>
      ${c.arc ? `<div class="char-arc">${esc(c.arc)}</div>` : ""}
      ${c.traits && c.traits.length ? `<div class="trait-row">${c.traits.map((t) => `<span class="trait">${esc(t)}</span>`).join("")}</div>` : ""}
      ${(c.clues || []).map((cl) => `
      <div class="clue">
        <span class="clue-type">${esc(cl.type)}</span>
        <div>
          <div class="clue-quote" data-q="${esc(cl.quote)}">${esc(cl.quote)}</div>
          <div class="clue-analysis">${esc(cl.analysis)}</div>
        </div>
      </div>`).join("")}
    </div>`).join("") + `</div>` +
    (characters.note ? `<div class="caveat-line note-line"><b>说明</b>${esc(characters.note)}</div>` : "");
}

/* ============================================================ 7 人物关系图 */

function relationsSVG(nodes, edges) {
  const n = nodes.length;
  const W = 760, H = 400;
  const cx = W / 2, cy = H / 2 - 10;
  const pos = {};
  if (n === 1) {
    pos[nodes[0].name] = [cx, cy];
  } else if (n === 2) {
    pos[nodes[0].name] = [cx - 150, cy];
    pos[nodes[1].name] = [cx + 150, cy];
  } else {
    const R = n <= 3 ? 118 : n === 4 ? 138 : 150;
    nodes.forEach((nd, i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      pos[nd.name] = [cx + Math.cos(a) * R * 1.35, cy + Math.sin(a) * R * 0.82];
    });
  }
  const radiusOf = (name) => {
    const nd = nodes.find((x) => x.name === name);
    return nd && nd.group === "主角" ? 38 : 32;
  };
  const initials = (name) => {
    const words = String(name).replace(/[^A-Za-z\u4e00-\u9fa5\s.]/g, " ").split(/[\s.]+/).filter(Boolean);
    if (!words.length) return "?";
    return words.slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  };

  const isCjk = (ch) => /[\u4e00-\u9fff]/.test(ch);
  const tw = (str, size) => Array.from(String(str)).reduce((a, ch) => a + (isCjk(ch) ? size : size * 0.56), 0);

  // 节点及其姓名/身份标签所占的矩形，用来给连线标签让位
  const taken = [];
  nodes.forEach((nd) => {
    const p = pos[nd.name] || [cx, cy];
    const r = radiusOf(nd.name);
    taken.push({ x0: p[0] - r - 8, y0: p[1] - r - 8, x1: p[0] + r + 8, y1: p[1] + r + 8 });
    const nw = tw(nd.name, 13.5) + 10;
    taken.push({ x0: p[0] - nw / 2, y0: p[1] + r + 6, x1: p[0] + nw / 2, y1: p[1] + r + 24 });
    if (nd.role) {
      const rw = tw(nd.role, 10.5) + 10;
      taken.push({ x0: p[0] - rw / 2, y0: p[1] + r + 23, x1: p[0] + rw / 2, y1: p[1] + r + 40 });
    }
  });
  const hit = (a) => taken.some((b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0);
  const bez = (t, p1, q, p2) => [
    (1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * q[0] + t * t * p2[0],
    (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * q[1] + t * t * p2[1],
  ];

  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="人物关系图">`;
  s += `<circle cx="${cx}" cy="${cy}" r="168" fill="none" stroke="#e6dbc7" stroke-width="1" stroke-dasharray="2 6"/>`;

  edges.forEach((e) => {
    const p1 = pos[e.source], p2 = pos[e.target];
    if (!p1 || !p2) return;
    const color = REL_COLORS[e.type] || REL_COLORS["其他"];
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const r1 = radiusOf(e.source) + 5, r2 = radiusOf(e.target) + 5;
    const sx = p1[0] + ux * r1, sy = p1[1] + uy * r1;
    const ex = p2[0] - ux * r2, ey = p2[1] - uy * r2;
    const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
    const bend = 24;
    const qx = mx + (-uy) * bend, qy = my + (ux) * bend;
    const dash = REL_DASH.has(e.type) ? ` stroke-dasharray="6 5"` : "";
    s += `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.7"${dash} opacity="0.85"/>`;
    const label = e.label || e.type;
    const w = Math.max(46, tw(label, 11.5) + 20);
    const h = 22;
    let lx = 0, ly = 0, placed = false;
    for (const t of [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74, 0.2, 0.8, 0.14, 0.86]) {
      const [px, py] = bez(t, p1, [qx, qy], p2);
      if (px - w / 2 < 6 || px + w / 2 > W - 6 || py - h / 2 < 4 || py + h / 2 > H - 4) continue;
      const box = { x0: px - w / 2 - 3, y0: py - h / 2 - 3, x1: px + w / 2 + 3, y1: py + h / 2 + 3 };
      if (hit(box)) continue;
      lx = px; ly = py; placed = true;
      taken.push(box);
      break;
    }
    if (!placed) {
      const [px, py] = bez(0.5, p1, [qx, qy], p2);
      lx = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, px));
      ly = Math.min(H - h / 2 - 2, Math.max(h / 2 + 2, py));
      taken.push({ x0: lx - w / 2, y0: ly - h / 2, x1: lx + w / 2, y1: ly + h / 2 });
      // 默认中点会压到节点标签时，把连线标签沿垂直方向推开
      const near = taken.slice(0, -1).some((b) => lx - w / 2 < b.x1 && lx + w / 2 > b.x0 && ly - h / 2 < b.y1 && ly + h / 2 > b.y0);
      if (near) {
        const side = ly > cy ? -1 : 1;
        ly = Math.min(H - h / 2 - 2, Math.max(h / 2 + 2, ly + side * 26));
      }
    }
    s += `<g>
      <rect x="${(lx - w / 2).toFixed(1)}" y="${(ly - 11).toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="11" fill="#fbf7ee" stroke="${color}" stroke-width="1"/>
      <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-size="11.5" fill="${color}" font-family="inherit">${esc(label)}</text>
    </g>`;
  });

  nodes.forEach((nd) => {
    const p = pos[nd.name] || [cx, cy];
    const x = p[0], y = p[1];
    const r = radiusOf(nd.name);
    s += `<g>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 6}" fill="none" stroke="#d9ccb4" stroke-width="1" stroke-dasharray="2 5"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#fbf7ee" stroke="#7b2b26" stroke-width="1.8"/>
      <text x="${x.toFixed(1)}" y="${(y + 5).toFixed(1)}" text-anchor="middle" font-family="Georgia, serif" font-size="17" font-weight="600" fill="#7b2b26">${esc(initials(nd.name))}</text>
      <text x="${x.toFixed(1)}" y="${(y + r + 20).toFixed(1)}" text-anchor="middle" font-family="Palatino, Georgia, serif" font-size="13.5" fill="#221b14">${esc(nd.name)}</text>
      ${nd.role ? `<text x="${x.toFixed(1)}" y="${(y + r + 36).toFixed(1)}" text-anchor="middle" font-size="10.5" fill="#857763">${esc(nd.role)}</text>` : ""}
    </g>`;
  });
  s += `</svg>`;
  return s;
}

function renderRelations() {
  const body = $("relationsBody");
  if (!state.metricsRes) {
    body.innerHTML = emptyState(
      "还没有人物关系",
      "先贴入一段有两个人以上、彼此有互动或对话的文本，模型会画出关系图，并给每条连线配原文证据。"
    );
    return;
  }
  if (state.status === "model" && !state.interp) {
    body.innerHTML = loadingCard("模型正在读人物之间的称呼、动作与对话，绘制关系图…");
    return;
  }
  if (!state.interp) {
    body.innerHTML = `<div class="warn-box">${esc(state.modelError || "模型解读暂不可用")}。硬指标不受影响，可以稍后重新细读。</div>`;
    return;
  }
  const rel = state.interp.relations || {};
  const nodes = rel.nodes || [];
  const edges = rel.edges || [];
  if (!nodes.length || !edges.length) {
    body.innerHTML = `<div class="card"><div class="empty-line">${esc(rel.note || "这段文本里没有识别到明确的人物关系。")}</div></div>`;
    return;
  }
  const types = Array.from(new Set(edges.map((e) => e.type)));
  body.innerHTML = `
    <div class="rel-svg-wrap">
      ${relationsSVG(nodes, edges)}
      <div class="rel-legend">${types.map((t) => `<span><i style="border-color:${REL_COLORS[t] || REL_COLORS["其他"]};${REL_DASH.has(t) ? "border-top-style:dashed;" : ""}"></i>${esc(t)}</span>`).join("")}</div>
    </div>
    <div class="node-strip">${nodes.map((nd) => `<span class="node-chip"><b>${esc(nd.name)}</b>${nd.role ? esc(nd.role) : ""}<small>${nd.group === "主角" ? "主角" : "配角"}</small></span>`).join("")}</div>
    <div class="rel-list">${edges.map((e) => `
      <div class="rel-item">
        <div class="rel-pair">
          ${esc(e.source)}<span class="sep">—</span>
          <span class="rel-type" style="background:${REL_COLORS[e.type] || REL_COLORS["其他"]}">${esc(e.label || e.type)}</span>
          <span class="sep">—</span>${esc(e.target)}
        </div>
        <div class="evidence" data-q="${esc(e.evidence)}">${esc(e.evidence)}</div>
        <div class="rel-note">${esc(e.note)}</div>
      </div>`).join("")}</div>
    ${rel.note ? `<div class="caveat-line note-line"><b>说明</b>${esc(rel.note)}</div>` : ""}`;
}

/* ============================================================ 8 文体特征与模仿 */

function renderFeatures() {
  const body = $("featuresBody");
  if (!state.metricsRes) {
    body.innerHTML = emptyState(
      "还没有文体解读",
      "先贴入一段英文文学文本，模型会结合硬指标讲出它的写法，并给出可以动手的模仿练习。"
    );
    return;
  }
  if (state.status === "model" && !state.interp) {
    body.innerHTML = loadingCard("模型正在细读文本，整理解释与模仿练习…");
    return;
  }
  if (!state.interp) {
    body.innerHTML = `<div class="warn-box">${esc(state.modelError || "模型解读暂不可用")}。硬指标不受影响，可以稍后重新细读。</div>`;
    return;
  }
  const style = state.interp.style || {};
  const warn = state.interp.warning ? `<div class="warn-box">${esc(state.interp.warning)}</div>` : "";
  const feats = style.features || [];
  const imit = style.imitate || [];
  if (!style.profile && !feats.length) {
    body.innerHTML = warn + `<div class="card"><div class="empty-line">模型没有返回可用的文体解读，可以换一段更长的文本再试。</div></div>`;
    return;
  }
  body.innerHTML = warn + `
    <div class="card profile-card">
      ${style.profile ? `<p class="style-profile">${esc(style.profile)}</p>` : ""}
      ${style.genre ? `<span class="genre-chip">${esc(style.genre)}</span>` : ""}
    </div>
    <div class="feature-grid">${feats.map((f) => `
      <div class="feature-card">
        <div class="feature-name">${esc(f.name)}</div>
        <div class="evidence" data-q="${esc(f.evidence)}">${esc(f.evidence)}</div>
        <div class="feature-explain">${esc(f.explain)}</div>
      </div>`).join("")}</div>
    ${imit.length ? `<p class="block-title">模仿练习</p><div class="imitate-grid">${imit.map((it, i) => `
      <div class="imitate-card">
        <div class="imitate-no">练习 ${String(i + 1).padStart(2, "0")}</div>
        <div class="imitate-title">${esc(it.title)}</div>
        <div class="imitate-how">${esc(it.how)}</div>
        ${it.demo ? `<div class="imitate-demo"><span>示范</span>${esc(it.demo)}</div>` : ""}
      </div>`).join("")}</div>` : ""}
    ${style.caveat ? `<div class="caveat-line"><b>容易学偏</b>${esc(style.caveat)}</div>` : ""}`;
}

/* ============================================================ 9 原文标注 */

function escapeReg(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function findQuoteRange(source, quote) {
  const q = String(quote || "").trim();
  if (q.length < 3) return null;
  const parts = q.split(/\s+/).map((tok) =>
    escapeReg(tok)
      .replace(/['"“”‘’]/g, "['\"“”‘’]")
      .replace(/[—–-]/g, "[—–-]")
  );
  let re;
  try { re = new RegExp(parts.join("\\s+"), "i"); } catch (e) { return null; }
  const m = re.exec(source);
  return m ? { start: m.index, end: m.index + m[0].length } : null;
}

function annotatedHTML(source, data) {
  const style = data.style || {};
  const chars = data.characters || {};
  const rel = data.relations || {};
  const items = [];
  (style.features || []).forEach((f) => items.push({ q: f.evidence, type: "style" }));
  (chars.characters || []).forEach((c) => (c.clues || []).forEach((cl) => items.push({ q: cl.quote, type: "char" })));
  (rel.edges || []).forEach((e) => items.push({ q: e.evidence, type: "rel" }));

  const ranges = [];
  items.forEach((it) => {
    const r = findQuoteRange(source, it.q);
    if (!r) return;
    if (ranges.some((x) => r.start < x.end && x.start < r.end)) return;
    ranges.push({ start: r.start, end: r.end, type: it.type, q: it.q });
  });

  if (!ranges.length) {
    return `<div class="empty-line">模型给出的证据未能定位到原文，这里保留原文供你对照。</div><div>${esc(source)}</div>`;
  }
  ranges.sort((a, b) => a.start - b.start);
  let html = "";
  let pos = 0;
  ranges.forEach((r) => {
    html += esc(source.slice(pos, r.start));
    const raw = source.slice(r.start, r.end);
    html += `<mark class="hl-${r.type}" data-q="${esc(r.q)}">${esc(raw)}</mark>`;
    pos = r.end;
  });
  html += esc(source.slice(pos));
  return html;
}

function renderAnnot() {
  const body = $("annotBody");
  if (state.status === "model" && !state.interp) {
    body.innerHTML = loadingHTML("模型解读完成后，这里会标出证据在原文中的位置…");
    return;
  }
  if (!state.interp) {
    body.innerHTML = state.text
      ? `<div class="empty-line">模型解读暂不可用，暂无标注。可以回到阅读台重新细读。</div>`
      : `<div class="empty-line">先到阅读台贴入一段文本，这里会标出模型引用的证据。</div>`;
    return;
  }
  body.innerHTML = annotatedHTML(state.text, state.interp);
}

function flashQuote(q) {
  const marks = $$("#annotBody mark");
  if (!marks.length) return;
  const nq = norm(q);
  const target =
    marks.find((m) => norm(m.getAttribute("data-q")) === nq) ||
    marks.find((m) => {
      const t = norm(m.textContent);
      return t.length >= 4 && (nq.includes(t) || t.includes(nq));
    });
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.remove("flash");
  void target.offsetWidth;
  target.classList.add("flash");
  setTimeout(() => target.classList.remove("flash"), 1300);
}

/* ============================================================ 事件委托 */

document.addEventListener("click", (e) => {
  const ev = e.target.closest(".evidence, .clue-quote");
  if (ev) {
    const q = ev.getAttribute("data-q") || ev.textContent;
    if (state.view !== "annot") {
      switchView("annot");
      setTimeout(() => flashQuote(q), 90);
    } else {
      flashQuote(q);
    }
    return;
  }
  const nav = e.target.closest(".nav-item");
  if (nav) {
    switchView(nav.dataset.view);
    return;
  }
  const goto = e.target.closest("[data-goto]");
  if (goto) {
    switchView(goto.getAttribute("data-goto"));
    return;
  }
  const refBtn = e.target.closest("[data-ref]");
  if (refBtn) {
    const id = refBtn.getAttribute("data-ref");
    if (id === state.refId) return;
    state.refId = id;
    if (state.metricsRes) state.metricsRes.reference = currentRef();
    renderAll();
    return;
  }
  const libTag = e.target.closest("[data-libtag]");
  if (libTag) {
    state.libTag = libTag.getAttribute("data-libtag");
    renderLibrary();
    return;
  }
  const sampleBtn = e.target.closest("[data-sample]");
  if (sampleBtn) {
    loadSampleById(sampleBtn.getAttribute("data-sample"));
    return;
  }
});

/* ============================================================ 启动 */

async function init() {
  // 信封
  const envelope = $("envelope");
  envelope.addEventListener("click", openCover);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openCover();
    }
  });
  $("openEnvBtn").addEventListener("click", openCover);
  $("reselBtn").addEventListener("click", reseal);

  // 阅读台
  text.addEventListener("input", onTextInput);
  runBtn.addEventListener("click", analyze);
  $("clearBtn").addEventListener("click", clearAll);
  $("toLibrary").addEventListener("click", () => switchView("library"));

  updateCount();
  renderRefChips();
  renderQuickSamples();
  switchView("workspace");

  // 后端状态
  try {
    const h = await api("/api/health");
    $("modelDot").classList.toggle("on", !!h.configured);
    $("modelState").textContent = h.configured ? `模型在线 · ${h.model}` : "未配置 API Key · 仅硬指标可用";
  } catch (e) {
    $("modelState").textContent = "服务未连接";
  }
  try {
    const r = await api("/api/references");
    state.refs = r.references || [];
  } catch (e) {
    state.refs = [];
  }
  if (!state.refs.length) {
    state.refs = [{ id: "benchmark", name: "文学综合基准", meta: "", scores: {} }];
  }
  renderRefChips();
  if (state.view === "syntax") renderCurrentView();
}

document.addEventListener("DOMContentLoaded", init);
