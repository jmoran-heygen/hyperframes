"use strict";
const { C, media } = window.fixture;
const { icons } = window;
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const I = (name, size = 18) =>
  '<svg aria-hidden="true" width="' +
  size +
  '" height="' +
  size +
  '" viewBox="0 0 256 256" fill="currentColor">' +
  (icons[name] || "") +
  "</svg>";
const pic = (file, cls = "") =>
  '<img draggable="false" alt="" class="' + cls + '" src="' + (media[file] || file || "") + '">';
const face = (size = 26) =>
  '<img alt="" width="' + size + '" class="face" src="' + media["framey.svg"] + '">';
const btn = (action, txt, cls = "", label = "", attr = "") =>
  `<button type="button" class="${cls}" data-a="${action}" ${label ? 'aria-label="' + esc(label) + '" title="' + esc(label) + '"' : ""} ${attr}>${txt}</button>`;
const primary = (a, txt, dis = false) =>
  btn(a, txt + I("ArrowRightB", 18), "primary", "", "" + (dis ? "disabled" : ""));
const mark = (on, round = false) =>
  `<span class="tick ${round ? "circle" : ""} ${on ? "on" : ""}">${on ? I("CheckB", 14) : ""}</span>`;
const cnt = (n, name) => n + " " + name + (n === 1 ? "" : "s");
const clock = (t) =>
  Math.floor(Math.max(0, Math.round(t)) / 60) +
  ":" +
  String(Math.max(0, Math.round(t)) % 60).padStart(2, "0");

const A = C.a,
  L = !!C.books;
document.body.classList.toggle("books", L);
const sections = [
  "Hook",
  ...Array.from({ length: C.cleanBase.length - 3 }, (_, i) => "Section " + (i + 1)),
  "Outro",
];

const formats = [
  {
    name: L ? "Founder School reading list" : A ? "Creator breakdown" : "Whiteboard walkthrough",
    defaults: sections.map(() => 0),
  },
];
const styles = L
  ? ["Bold white captions with blue accents", "Numbered book covers and kinetic type"]
  : A
    ? [
        "White serif headlines with burgundy highlights",
        "Screenshots over the speaker and grids of posts",
      ]
    : [
        "White captions with navy outlines and teal emphasis",
        "Speaker on top, working whiteboard underneath",
      ];
const originalNames = L
  ? [
      "Book stack",
      "Offer cover",
      "Elon cover",
      "Make cover",
      "Meditations",
      "Executive cover",
      "End card",
    ]
  : A
    ? [
        "Serif headline",
        "Desk B-roll",
        "Weekly grid",
        "Bot overlay",
        "Post overlay",
        "Closing title",
      ]
    : [
        "Outline text",
        "Split screen",
        "Live demo",
        "Board walkthrough",
        "Agent diagram",
        "Close-up",
      ];
const options = sections.map((s, i) => {
  const kind = L
    ? "talk"
    : A
      ? ["panel", "talk", "talk", "talk", "talk", "panel"][i]
      : i === 0
        ? "panel"
        : "talk";
  const talk = [
    L ? "Bold captions" : A ? "Serif captions" : "A-roll + text",
    "Your footage",
    styles[0],
    "talk",
  ];
  const panel = [
    A
      ? ["Bot overlay", "Team list", "Bot overlay", "Usage meter", "Trigger post", "Bot overlay"][i]
      : "Split screen",
    "HyperDrive",
    A ? "Workspace capture" : "Board capture",
    "panel",
  ];
  const graphic = [
    L
      ? [
          "Reading list",
          "Offer card",
          "Quote card",
          "Solo founder",
          "Quote card",
          "Focus card",
          "Reading list",
        ][i]
      : A
        ? ["Weekly grid", "Job list", "Weekly grid", "Bot roles", "Usage drop", "Post grid"][i]
        : "Board notes",
    "Creative DNA",
    styles[1],
    "poster",
  ];
  return [
    [
      originalNames[i],
      (A && i === 1) || (!L && !A && i > 0 && i < 5) ? "HyperDrive" : "Creative DNA",
      originalNames[i],
      "sequence",
    ],
    kind === "talk" ? talk : panel,
    ["B-roll", "HyperDrive", "Library footage", "feed"],
    A && i === 2 ? panel : graphic,
  ];
});
const sources = {
  HyperDrive: "Folder",
  "Creative DNA": "Dna",
  X: "XLogo",
  TikTok: "TiktokLogo",
  "Your footage": "VideoCamera",
  Generated: "Sparkle",
  YouTube: "YoutubeLogo",
};
const sample = { name: C.title, url: media[C.video], post: C.still[0], dur: C.duration, raw: true };
const words = C.words,
  pauses = C.gaps,
  gradeNames = L
    ? ["Founder School studio grade", "Cool daylight", "Warm studio"]
    : A
      ? ["Warm wood tones, natural skin", "Cool daylight", "Deep amber"]
      : ["Natural skin tones, neutral daylight", "Cool whites", "Warm daylight"];
const brief = [
  "Remove " + C.retakeCount + " false starts" + (L ? " and 4 asides." : ". Keep the full takes."),
  L
    ? "Center the speaker for a vertical cut."
    : A
      ? "Keep the mic in view and leave space for a headline."
      : "Keep your face centered with space for captions.",
];
const planCopy = L
  ? "Five books to read if you want to become a millionaire. Comment “books” for the full Founder School reading list."
  : A
    ? "35 shorts a week across seven channels. Here’s what I handed off to a team of bots."
    : "I’d rather run my own whiteboard. Here’s how I shared one tldraw canvas with my agents.";
const getUrl = (r) =>
  !r.url
    ? ""
    : `<a class="offsite" href="${esc(r.url)}" rel="noreferrer noopener" target="_blank">${I(sources[r.src], 15)}Open on ${r.src} ↗</a>`;
const avgText = () =>
  L ? "Founder School pacing" : C.n + " sentence gaps across " + C.clips + " videos";

C.zoom = 1;
let state,
  player = null,
  drawer = null,
  toastTimer,
  gen = 0;
function autoFormat() {
  return 0;
}
function reset(clip = sample, secondary = L) {
  state = {
    step: 0,
    clip,
    loaded: false,
    trim: defaultCuts(),
    checking: false,
    fixed: true,
    rollTime: 0,
    gapIndex: 0,
    editLine: -1,
    history: [],
    secondary,
    get wide() {
      return L && this.secondary;
    },
    fxChat: [[], [], [], []],
    grade: 0,
    pan: 50,
    zoom: C.zoom,
    headroom: 0,
    gap: C.avg,
    sfx: sections.map(() => -1),
    trials: [],
    trial: -1,
    schedule: startSchedule(),
    followup: null,
    pin: null,
    fix: [L, true, true, L && !secondary],
    fmt: autoFormat(),
    chosen: [],
    section: 0,
    edits: {},
    chats: {},
    notes: {},
    mode: "comment",
    draft: "",
    paths: [],
    activeNote: null,
    lastTime: 0,
    share: [true, false],
    copy: planCopy,
    done: false,
    viaPlan: false,
  };
  useFormat(state.fmt);
}
function useFormat(n) {
  state.fmt = n;
  state.chosen = formats[n].defaults.map((j) => [j]);
  state.section = 0;
  state.followup = null;
}
// The most recently selected visual in each section is used in the one working cut.
function completePlan() {
  return state.chosen.every((a) => a.length);
}
function liveChoice(i) {
  return state.chosen[i][0] ?? formats[state.fmt].defaults[i];
}
function cut() {
  const f = state.followup;
  return sections.map((_, i) =>
    f && (!f.original || f.i !== i) && f.picks[i] != null ? f.picks[i] : liveChoice(i),
  );
}
function setChoice(i, j) {
  state.chosen[i] = [j, ...state.chosen[i].filter((n) => n !== j)];
}
function ed(i, j) {
  const edit = state.edits[i + "-" + j];
  if (edit) return edit;
  if (j >= 4) return { asset: j - 4, type: options[i].findIndex((o) => o[3] === "feed") };
  return {};
}
function labelFor(i, j) {
  const o = opt(i, j);
  return o[3] === "feed" && j >= 4 ? o[2] : o[0];
}

function opt(i, j) {
  const row = options[i][j >= 4 ? 0 : j].slice(),
    edit = ed(i, j);
  if (edit.type !== undefined) Object.assign(row, options[i][edit.type]);

  if (row[3] === "panel" && C.panels?.[i]) row[2] = C.panels[i].name;
  if (row[3] === "feed") {
    const x = brollId(i, j);
    row[0] = assetName(x);
    row[1] = footageBank[x][1];
    row[2] = footageBank[x][0];
  }
  if (edit.caption) Object.assign(row, ["A-roll + text", "Your footage", styles[0], "talk"]);
  if (edit.color && row[3] === "talk") row[2] = A ? "Plum highlight" : "Blue emphasis";
  return row;
}
function source(i, j, full = false) {
  const [, src, asset] = opt(i, j);
  return (
    I(sources[src], 14) +
    (full
      ? src === "Your footage"
        ? esc(state.clip.name)
        : src === "X"
          ? "X · " + asset
          : src + " / " + asset
      : src === "X"
        ? "Social · X"
        : src)
  );
}
function flash(txt) {
  clearTimeout(toastTimer);
  $("#toast").textContent = txt;
  $("#toast").classList.add("show");
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2600);
}
function heading(title, sub = "") {
  return `<div class="heading"><h1>${title}</h1>${sub ? "<p>" + sub + "</p>" : ""}</div>`;
}
function header() {
  return `<header><div class="brand">${pic("hf.svg")}<span>HyperFrames</span></div>
 <details class="account"><summary aria-label="Creator menu" class="dna identity">${pic(C.avatar)}<span>@${C.handle}</span>${I("CaretDownB", 12)}</summary>
 <div class="account-items">${btn("dna", I("FolderOpen", 18) + "Creative DNA library" + I("CaretRight", 14), "library-link")}</div></details></header>`;
}
function closeAccount() {
  const menu = $(".account[open]");
  if (menu) menu.open = false;
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".account")) closeAccount();
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest(".account")) closeAccount();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $(".account[open]")) {
    e.stopImmediatePropagation();
    closeAccount();
    $(".account summary").focus();
  }
});
function landscape() {
  return L && (state.wide || !state.fix[3]);
}
function postVideo() {
  return media[L && !landscape() ? C.portrait : C.published];
}
function postCard(i) {
  return C.cards[i];
}
function footage() {
  const c = state.clip;
  const dest = [
    ["TikTok, Instagram", "Vertical · 9:16"],
    L ? ["YouTube, X", "Landscape · 16:9"] : ["YouTube Shorts, X", "Vertical · 9:16"],
  ];
  return `<section class="intro profile initial">
 ${heading("Start with your A-roll")}
 <div class="drop ${state.loaded ? "hasclip" : ""}" id="drop">
 ${
   !state.loaded
     ? `<button class="upload-box" data-a="sample" aria-label="Choose a file"><span class="upload-art">${I("CloudArrowUp", 40)}</span><strong>Drop your footage here</strong><span>MP4, MOV or WebM</span><span class="pick-file">Choose a file</span></button>`
     : `<div class="pickedfile">
 ${btn("preview", pic(c.post) + '<span class="play">' + I("PlayF", 17) + "</span><time>" + clock(c.dur) + "</time>", "oneclip", "Preview footage")}
 <div class="sampledesc"><div class="sourcehint">${I("VideoCamera", 16)} A-roll · ${L ? "16:9" : "9:16"}</div><h2>${esc(C.title)}</h2><p>Original take · ${clock(c.dur)}</p></div>
 ${btn("removeclip", I("X", 18), "icon removeclip", "Remove footage")}</div>`
 }
 </div>
 <div class="ratio-block"><h3>Where are you posting?</h3>
 <div class="ratios">${dest.map(([name, channels], i) => btn("ratio:" + i, `<span class="ratio-icon"><i></i></span><span><strong>${name}</strong><em>${channels}</em></span>`, "ratio " + (+state.secondary === i ? "selected" : ""), "", 'aria-pressed="' + (+state.secondary === i) + '"')).join("")}</div></div>
 ${state.loaded ? primary("analyze", "Analyze footage") : `<p class="demo-note">Choose a file to load ${C.first}’s sample.</p>`}
 </section>`;
}

function previewClip() {
  const c = state.clip;
  showDrawer(
    "A-roll preview",
    `<div class="refvideo"><video src="${c.url}" poster="${media[c.post]}" controls playsinline autoplay></video></div><h3 class="reftitle">${esc(C.title)}</h3><p>Original take · ${clock(c.dur)}</p>`,
  );
}
const libraryViews = ["Visual Guides", "Video References", "Lessons"];
function dna(tab = 0, focus = false) {
  closeAccount();
  const palette = L
    ? ["#141414", "#fff", "#2012ff", "#c92136"]
    : A
      ? ["#722639", "#f9f5ed", "#271416", "#fc6419"]
      : ["#0c1756", "#50d3d7", "#f6f8ff", "#fff1c2"];
  const looks = `<div class="look-preview">
   <div class="guide-shot">${pic(C.refs[0].img)}</div>
   <div class="look-copy"><h2>${formats[0].name}</h2>
   <div class="guide-item">${I("TextT", 21)}<span>${styles[0]}</span></div>
   <div class="guide-item">${I("Stack", 21)}<span>${styles[1]}</span></div>
   <div class="guide-item">${I("Palette", 21)}${palette.map((c) => '<span class="inkdot" title="' + c + '" style="background:' + c + '"></span>').join("")}</div></div>
  </div>`;
  const angles = C.alts
    .map(
      ([name, , , file, still]) =>
        `<div class="angle-ref"><video controls playsinline muted preload="metadata" poster="${media[still]}" src="${media[file]}"></video><b>${name}</b></div>`,
    )
    .join("");
  const refs = `<h3 class="angle-heading">HyperDrive shots</h3><div class="angle-list">${angles}</div><h3 class="angle-heading">Published videos</h3><div class="nw-lib-grid">${C.refs
    .map((r, i) =>
      btn(
        "ref:" + i,
        `<span class="nw-ref-media">${pic(r.img)}<span class="readmark">${I(sources[r.src], 16)}</span><span class="previewmark">${I(r.src === "YouTube" ? "ArrowUpRight" : "PlayF", 15)}</span></span><b>${esc(r.title)}</b>`,
        "nw-lib-one",
        "Preview " + r.title,
        'style="--n:' + Math.min(i, 12) + '"',
      ),
    )
    .join("")}</div>`;
  const lessons = `<div class="dna-lesson">${I("Waveform", 21)}<div><h3>Sentence pauses</h3><p>About ${C.avg.toFixed(2)}s · ${avgText()}</p></div>${L ? "" : btn("pace:1", I("PlayCircle", 16) + "Hear examples", "secondary small")}</div>
 <div class="dna-lesson">${I("Subtitles", 21)}<div><h3>Captions</h3><p>${styles[0]}</p></div></div>
 <div class="dna-lesson">${I("FilmSlate", 21)}<div><h3>Layout</h3><p>${styles[1]}</p></div></div>`;
  const tabs = libraryViews
    .map((name, k) =>
      btn(
        "library:" + k,
        name,
        "dna-library-tab",
        "",
        'id="dna-tab-' +
          k +
          '" data-dna-tab="' +
          k +
          '" role="tab" aria-selected="' +
          (k === tab) +
          '" tabindex="' +
          (k === tab ? 0 : -1) +
          '" aria-controls="dna-panel-' +
          k +
          '"',
      ),
    )
    .join("");
  showDrawer(
    "Creative DNA",
    `<div class="nw-lib" data-dna-cards data-ux="revamp">
  <div class="creator-byline">${pic(C.avatar)}<div><h3>${C.name}</h3><p>@${C.handle}</p></div></div>
  <div class="dna-library-tabs" role="tablist" aria-label="Library">${tabs}</div>
  ${[looks, refs, lessons].map((html, k) => '<div class="dna-library-panel" role="tabpanel" id="dna-panel-' + k + '" aria-labelledby="dna-tab-' + k + '" ' + (k === tab ? "" : "hidden") + ">" + (k === tab ? html : "") + "</div>").join("")}
 </div>`,
    "",
    true,
  );
  $(".drawer").classList.add("library-window");
  $(".dna-library-tabs").onkeydown = (e) => {
    const n = libraryViews.length,
      to = { ArrowLeft: (tab + n - 1) % n, ArrowRight: (tab + 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to != null) {
      e.preventDefault();
      dna(to, true);
    }
  };
  if (focus) $('[data-dna-tab="' + tab + '"]').focus({ preventScroll: true });
}
function reference(i = 0) {
  const r = C.refs[i],
    published = i === 0;
  const src = published ? media[C.published] : media[r.demo];
  const playerEl = src
    ? `<video src="${src}" poster="${media[r.img]}" controls playsinline></video>`
    : `<a href="${r.url}" rel="noopener noreferrer" target="_blank">${pic(r.img)}<b>${I("PlayF", 18)} Play on ${r.src} ↗</b></a>`;
  const script = published
    ? `<div class="transcript"><h3>Published transcript</h3>${C.publishedScript
        .map(([t, line], k) => {
          const txt = "<time>" + clock(t) + "</time><span>" + esc(line) + "</span>";
          return src
            ? btn("cue:" + k, txt, "pubcue", "Play from " + clock(t))
            : '<div class="pubcue">' + txt + "</div>";
        })
        .join("")}</div>`
    : "";
  showDrawer(
    published ? "Published video" : "Video reference",
    `<div class="reference-view ${published ? "has-script" : ""}"><div class="ref-media"><div class="refvideo">${playerEl}</div><h3 class="reftitle">${esc(r.title)}</h3><p>${r.src} · ${published ? "Full post · " + clock(C.publishedDuration) : src ? (L ? "Video clip" : "Timing excerpt") : C.name}</p></div>${script}</div>`,
    `<div class="row">${btn("library:1", I("ArrowLeft", 16) + "Video References", "back")}${getUrl(r)}</div>`,
    published,
  );
  const video = $(".refvideo video");
  if (!video) return;
  drawer.stop = () => video.pause();
  if (published) {
    const cues = $$(".pubcue");
    const update = () => {
      let k = C.publishedScript.findLastIndex(([t]) => t <= video.currentTime + 0.01);
      cues.forEach((node, n) => node.classList.toggle("speaking", n === k));
      if (!video.paused && cues[k]) cues[k].scrollIntoView({ block: "nearest" });
    };
    video.ontimeupdate = update;
    update();
    drawer.cue = (n) => {
      video.currentTime = C.publishedScript[n][0];
      video.play().catch(() => {});
    };
  }
}

function pacing(library = false) {
  const refs = C.refs.filter((r) => r.demo);
  showDrawer(
    "Sentence pauses",
    `<div class="pacinghead"><h1>${C.avg.toFixed(2)}s</h1><div><strong>Estimated average</strong><p>${avgText()}</p></div></div>
 <p class="met">Estimated from sentence boundaries in the published videos. Each gap counts equally.</p>
 ${refs.map((r, n) => `<div class="pacerow"><button data-a="hearpace:${n}:0" aria-label="Hear original pause"><video preload="metadata" poster="${media[r.img]}" playsinline></video><span>${I("PlayF", 14)}</span></button><div><h3>${esc(r.title)}</h3><p>${r.n} gaps · ${r.avg.toFixed(2)}s average</p><div class="listenpair">${btn("hearpace:" + n + ":0", I("PlayF", 10) + "Original " + r.gap.toFixed(2) + "s", "chip")}${btn("hearpace:" + n + ":1", I("PlayF", 10) + "Try " + C.avg.toFixed(2) + "s", "chip")}</div>${getUrl(r)}</div></div>`).join("")}`,
    `<div class="row">${library ? btn("library:2", I("ArrowLeft", 16) + "Lessons", "back") : btn("details:0", I("ArrowLeft", 16) + "Tighten pauses", "back")}${btn("close", "Done", "primary compact")}</div>`,
  );
  const vs = $$(".pacerow video");
  let selected = null;
  const pauseAll = () => {
    vs.forEach((v) => {
      v.pause();
      v.onended = null;
      v.closest("button").classList.remove("hearing");
    });
    $$(".listenpair .chip").forEach((x) => {
      x.classList.remove("audible");
      x.querySelector("svg").innerHTML = icons.PlayF;
    });
  };
  drawer.hear = (i, j) => {
    const v = vs[i],
      same = !v.paused && selected === i + ":" + j;
    pauseAll();
    if (same) return;
    selected = i + ":" + j;
    const chip = $('.listenpair [data-a="hearpace:' + selected + '"]');
    chip.classList.add("audible");
    chip.querySelector("svg").innerHTML = icons.PauseF;
    v.closest("button").classList.add("hearing");
    v.src = media[refs[i][j ? "matched" : "demo"]];
    v.onended = pauseAll;
    v.play().catch((e) => {
      if (e.name !== "AbortError") pauseAll();
    });
  };
  drawer.stop = pauseAll;
}

function availableGaps(cleanup = state.fix[1]) {
  return pauses.flatMap(([, len, at], id) =>
    len <= state.gap ||
    (cleanup &&
      words.some((list, i) =>
        list.some(
          (w, n) =>
            state.trim[i][n] &&
            (Math.abs(w.to - at) < 0.035 || Math.abs(w.from - at - len) < 0.035),
        ),
      ))
      ? []
      : [id],
  );
}
function appliedFixes() {
  return state.fix.filter(
    (on, i) => on && (i !== 3 || (L && !state.wide)) && (i !== 0 || availableGaps().length),
  ).length;
}
function fixData() {
  const n = availableGaps().length;
  return [
    [
      "Tighten pauses",
      n
        ? "Trim " +
          cnt(n, "pause") +
          " to " +
          state.gap.toFixed(2) +
          "s" +
          (state.gap === C.avg && !L ? ", your estimated average." : ".")
        : "No longer pauses in the kept lines.",
    ],
    [
      "Clean up the script",
      originalCuts()
        ? brief[0]
        : cutTotal()
          ? "Remove " + cnt(cutTotal(), "word") + " from the take."
          : "Keep every phrase.",
    ],
    ["Color grade", gradeNames[state.grade] + "."],
    ["Reframe for vertical", state.zoom === C.zoom && state.pan === 50 ? brief[1] : frameLabel()],
  ];
}

function render(soft = false) {
  closePicker?.();
  const top = window.scrollY;
  stopPlayer();
  const el = $("#app");
  el.className = (landscape() ? "wide " : "") + "page" + state.step;
  el.innerHTML =
    header() +
    "<main" +
    (soft ? "" : ' class="enter"') +
    ">" +
    { 0: footage, 1: fixes, 3: plan, 4: review, 5: trials, 6: publish }[state.step]() +
    "</main>";
  if (!soft) window.scrollTo(0, 0);
  else window.scrollTo(0, top);
  applyLook();
  if (state.step === 1)
    mountPlayer(
      state.checking ? (state.fixed ? "fixed" : "source") : "raw",
      state.checking ? state.rollTime : 0,
    );
  if (state.step === 3) {
    mountPlanSources();
  }
  if (state.step >= 4 && !state.done) mountPlayer("review", state.lastTime);
}
function go(i, keep = false) {
  $("#toast").classList.remove("show");
  closeDrawer();
  let old = state.step;
  state.followup = null;
  state.checking = false;
  if (i >= 4 && !completePlan()) {
    flash("Choose a visual for every section.");
    i = 3;
  }
  if (i >= 5 && old !== i) {
    state.lastTime = 0;
    state.trial = -1;
  }
  if (i < 5) state.trial = -1;
  if (i === 4 && !keep) state.lastTime = 0;
  if (i !== 6) state.done = false;
  if (old !== 4 || i !== 4) clearDraft();
  state.step = i;
  render();
}
function clearDraft() {
  state.pin = null;
  state.paths = [];
  state.mode = "comment";
  state.draft = "";
  state.activeNote = null;
}

function rollSwitch() {
  const tl = timeline(),
    c = state.clip;
  return `<div class="ab-switch" role="group" aria-label="Compare A-roll">
 ${[
   ["Original", c.dur],
   ["Fixed", tl.dur],
 ]
   .map(([name, d], n) =>
     btn(
       "rollMode:" + n,
       name + " <span>" + clock(d) + "</span>",
       state.fixed === !!n ? "current" : "",
       "",
       'aria-pressed="' + (state.fixed === !!n) + '"',
     ),
   )
   .join("")}
 </div>`;
}
function showRoll(fixed = true) {
  ++gen;
  closeDrawer();
  state.checking = true;
  state.fixed = fixed;
  state.step = 1;
  state.rollTime = 0;
  render(true);
}
function switchRoll(fixed) {
  if (state.fixed === fixed) return;
  const v = $("#main-video"),
    playing = !v.paused,
    muted = v.muted;
  const { skips } = manualTimeline({ direct: true }),
    t = player.time();
  const target =
    t < 0.05
      ? 0
      : fixed
        ? t - skips.reduce((n, [a, b]) => n + Math.min(Math.max(t - a, 0), b - a), 0)
        : skips.reduce((t, [a, b]) => (t >= a ? t + b - a : t), t);
  state.fixed = fixed;
  state.rollTime = Math.min(fixed ? timeline().dur : state.clip.dur, Math.max(0, target));
  render(true);
  if (muted) player.mute();
  if (playing) player.toggle();
}
function rollTimeline() {
  return state.fixed ? timeline() : manualTimeline({ pace: false, cleanup: false, direct: true });
}

function fixes() {
  const n = appliedFixes(),
    review = state.checking,
    less = state.clip.dur - timeline().dur;
  if (review) state.rollTime = Math.max(0, Math.min(state.rollTime, rollTimeline().dur - 0.01));
  return `<section class="center fixes">
 ${review ? heading("Review your A-roll", (n ? n + (n === 1 ? " fix" : " fixes") + " applied" : "Original take kept") + (less > 0.01 ? " · " + less.toFixed(2) + "s shorter" : A ? " · Full audio kept" : "")) : heading("Footage prep", L ? "Based on your Founder School edits." : "Suggested for " + C.first + "’s " + formats[0].name.toLowerCase() + ".")}
 <div class="pair">
 <div class="monitor fix-monitor">${review ? rollSwitch() : ""}${playerHTML(review ? (state.fixed ? "fixed" : "source") : "raw")}<div class="origin">${review && state.fixed ? "Fixed A-roll" : "Original A-roll"} · ${esc(C.title)}</div></div>
 <div class="fixlist">
 ${(L && !state.wide ? [1, 0, 2, 3] : [1, 0, 2])
   .map((i) => {
     const [t, detail] = fixData()[i],
       empty = i === 0 && !availableGaps().length,
       on = state.fix[i] && !empty;
     return `<div class="fixrow ${on ? "" : i < 2 && !empty ? "optional" : "off"}">${btn("fix:" + i, mark(on) + "<span><strong>" + t + "</strong><em>" + detail + "</em></span>", "toggle", "", 'aria-pressed="' + on + '"' + (empty ? " disabled" : ""))}${btn("details:" + i, "Details" + I("CaretRightB", 12), "detail", "See details for " + t)}</div>`;
   })
   .join("")}
 <div class="actions">${btn(review ? "step:1" : "step:0", I("ArrowLeft", 17) + "Back", "back")}${review ? `<div class="creation-routes">${btn("instant", "Build the video", "secondary")}${primary("plan", "Plan my cut")}</div>` : primary("approve", n ? "Preview fixed A-roll" : "Review original")}</div></div></div></section>`;
}

function gapPanel() {
  const ids = availableGaps();
  const row = (i, j) =>
    btn(
      "gap:" + i + ":" + j,
      I("PlayF", 13) + (j ? state.gap : pauses[i][1]).toFixed(2) + "s",
      "gap-play",
      "Play " + (j ? "planned" : "original") + " pause after “" + pauses[i][0] + "”",
    );
  return `<p>${ids.length ? "Compare each pause in the kept lines." : "No remaining gaps exceed this target."}</p>
 ${L ? "" : btn("pace", I("Waveform", 16) + "Hear examples · " + C.avg + "s average" + I("CaretRightB", 11), "plain insight")}<button class="gap-screen" data-a="gapToggle" aria-label="Play selected pause">
 <video playsinline preload="auto"></video><span class="gap-badge" aria-live="polite"></span>
 <span class="gap-bar"><span class="gap-icon"></span><span class="gap-track"><i></i><b></b></span></span></button>
 <table class="gap-table"><thead><tr><th>After</th><th>Original</th><th>Planned</th></tr></thead><tbody>
 ${ids.map((i) => `<tr><td>“${pauses[i][0]}”</td><td>${row(i, 0)}</td><td>${row(i, 1)}</td></tr>`).join("")}</tbody></table>
 <div class="gap-summary"><div class="compare-note">${I("Waveform", 18)} ${ids.reduce((total, id) => total + pauses[id][1] - state.gap, 0).toFixed(2)}s shorter overall</div>${btn("compareGap", I("ArrowsLeftRight", 15) + "Compare both", "secondary small", "Play original then planned for the selected pause")}</div>
 ${state.clip.raw ? "" : '<p class="note">Timing examples use the demo clip.</p>'}`;
}
function mountGap() {
  const ids = availableGaps(),
    box = $(".gap-screen"),
    v = box.querySelector("video"),
    pairs = $$(".gap-play");
  let id = ids.includes(state.gapIndex) ? state.gapIndex : ids[0],
    plan = 1,
    ab = false,
    raf,
    timer;
  if (id == null) {
    box.hidden = true;
    box.style.display = "none";
    $(".gap-summary").hidden = true;
    $(".gap-summary").style.display = "none";
    $(".gap-table").innerHTML = "";
    return;
  }
  v.src = sample.url;
  const ui = () => {
    const playing = !v.paused;
    $(".gap-icon").innerHTML = I(playing ? "PauseF" : "PlayF", 14);
    $(".gap-badge").textContent =
      (plan ? "Planned" : "Original") + " · " + (plan ? state.gap : pauses[id][1]).toFixed(2) + "s";
    const gap = plan ? state.gap : pauses[id][1];
    box.style.setProperty("--gap-start", (100 * 1.35) / (2.7 + gap) + "%");
    box.style.setProperty("--gap-width", (100 * gap) / (2.7 + gap) + "%");
    pairs.forEach((b, i) => {
      let on = ids.indexOf(id) * 2 + plan === i;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on && playing);
      b.querySelector("svg").innerHTML = icons[on && playing ? "PauseF" : "PlayF"];
    });
    $('[data-a="compareGap"]').innerHTML = ab
      ? I("PauseF", 15) + "Stop comparison"
      : I("ArrowsLeftRight", 15) + "Compare both";
  };
  function run() {
    if (!box.isConnected || v.paused) return;
    const [, orig, t] = pauses[id],
      skip = plan ? orig - state.gap : 0;
    if (skip > 0 && v.currentTime >= t && v.currentTime < t + skip - 0.002)
      v.currentTime = t + skip;
    box.style.setProperty(
      "--played",
      (100 * (v.currentTime - t + 1.35 - (v.currentTime >= t ? skip : 0))) / (2.7 + orig - skip) +
        "%",
    );
    if (v.currentTime >= t + orig + 1.35) {
      v.pause();
      if (ab && !plan) timer = setTimeout(() => play(id, 1, true), 230);
      else ab = false;
      ui();
      return;
    }
    raf = requestAnimationFrame(run);
  }
  function play(x, m, pair = false) {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    let repeat = !v.paused && x === id && m === plan && !pair;
    v.pause();
    id = state.gapIndex = x;
    plan = m;
    ab = pair;
    ui();
    if (repeat) return;
    v.currentTime = pauses[id][2] - 1.35;
    v.play().catch(() => {});
  }
  drawer.gap = (i = id, j = plan) => play(i, j);
  drawer.pair = () =>
    ab ? (clearTimeout(timer), v.pause(), (ab = false), ui()) : play(id, 0, true);
  drawer.stop = () => {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    v.onplay = v.onpause = null;
    v.pause();
  };
  v.onplay = () => {
    ui();
    cancelAnimationFrame(raf);
    run();
  };
  v.onpause = ui;
  v.currentTime = pauses[id][2] - 1.35;
  ui();
}

function mountLook() {
  const [left, right] = $$(".compare video"),
    b = $('[data-a="playLook"]');
  let frame;
  const sync = () => {
    if (!left.isConnected || left.paused) return;
    if (Math.abs(left.currentTime - right.currentTime) > 0.065)
      right.currentTime = left.currentTime;
    frame = requestAnimationFrame(sync);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    left.pause();
    right.pause();
    b.innerHTML = I("PlayF", 14) + "Play comparison";
  };
  drawer.stop = stop;
  drawer.look = () => {
    if (!left.paused) {
      stop();
      return;
    }
    if (left.ended || left.currentTime >= left.duration - 0.08) left.currentTime = 0;
    right.currentTime = left.currentTime;
    right.muted = true;
    Promise.all([left.play(), right.play()])
      .then(() => {
        if (!left.isConnected) return;
        b.innerHTML = I("PauseF", 14) + "Pause comparison";
        sync();
      })
      .catch(stop);
  };
  left.onended = stop;
}

function fixDetail(i) {
  if (i === 3 && (!L || state.wide)) return;
  let body = "";
  if (i === 0) body = gapPanel();
  if (i === 1) body = manualBody();
  if (i === 2 || i === 3)
    body = `<p>${i === 2 ? (L ? "Preserve natural skin tones and the soft studio light." : A ? "Keep the shelves warm and the orange sleeves vivid without washing out the whites." : "Balance the side light and keep the wall neutral.") : brief[1]}
</p><div class="compare ${i === 3 ? "crop" : ""}"><div><b>Original</b><video playsinline preload="auto" poster="${media[state.clip.post] || state.clip.post}" src="${state.clip.url}"></video></div><div><b>${i === 2 ? gradeNames[state.grade] : landscape() ? "16:9" : "9:16"}</b><div class="cropped ${i === 3 && !state.wide ? "portrait" : ""}"><video playsinline muted preload="auto" class="${i === 2 ? "graded" : "reframed"}" poster="${media[state.clip.post] || state.clip.post}" src="${state.clip.url}"></video></div></div></div><div class="look-tools">${btn("playLook", I("PlayF", 14) + "Play comparison", "secondary small")}</div>`;
  const history = state.fxChat[i];
  const prompts = [
    [
      "Use " + (C.avg - 0.1).toFixed(2) + "s",
      "Use " + (C.avg + 0.1).toFixed(2) + "s",
      "Reset to " + C.avg + "s",
    ],
    ["Restore first edit", "Restore all", "Cut all"],
    ["Cooler", "Warmer", "Reset grade"],
    ["More headroom", "Zoom in", "Move left", "Reset framing"],
  ][i];
  const replies = history
    .map(
      (m) =>
        `<div class="bubble-row"><b>You</b><span>${esc(m.q)}</span></div><div class="bubble-row">${face(23)}<span>${esc(m.a)}</span></div>`,
    )
    .join("");
  showDrawer(
    fixData()[i][0],
    body + `<div class="fxhistory">${replies}</div>`,
    `<div class="fixask"><div class="suggestions">${prompts.map((q, index) => btn("fxprompt:" + i + ":" + index, q, "chip")).join("")}</div><form class="inputbox" id="fxform">${face(24)}<input aria-label="Edit this fix with Framey" maxlength="300" placeholder="Ask Framey to change ${["the pacing", "the cleanup", "the grade", "the framing"][i]}…"><button class="send" aria-label="Send">${I("ArrowUpB")}</button></form></div>
 <div class="row">${btn("enable:" + i, mark(state.fix[i]) + "Apply this fix", "plain apply")}${btn("close", "Done", "primary compact")}</div>`,
    i !== 0,
  );
  $(".drawer").classList.add("fixdrawer");
  $("#fxform").onsubmit = (e) => {
    e.preventDefault();
    editFix(i, $("#fxform input").value);
  };
  if (i === 0) {
    $(".drawer").classList.add("timing");
    mountGap();
    if (history.length && availableGaps().length)
      $(".timing .drawer-body>p").textContent = history.at(-1).a;
  }
  if (i === 2 || i === 3) mountLook();
  if (history.length && i !== 0 && (i !== 1 || state.editLine < 0))
    $(".drawer-body").scrollTop = $(".drawer-body").scrollHeight;
}

function frameLabel() {
  return (
    (state.headroom
      ? "Extra headroom"
      : state.zoom > 1
        ? "Tighter crop"
        : state.pan !== 50
          ? "Adjusted framing"
          : "Center the speaker") + " in 9:16."
  );
}
function applyLook() {
  const r = document.documentElement.style;
  r.setProperty(
    "--lut",
    [
      L
        ? "brightness(1.08) saturate(1.1) contrast(1.07)"
        : A
          ? "brightness(1.045) saturate(1.09) sepia(.09)"
          : "brightness(1.024) contrast(1.09) saturate(1.12)",
      "brightness(1.07) saturate(.88) hue-rotate(7deg)",
      "brightness(1.12) saturate(1.27) sepia(.24)",
    ][state.grade],
  );
  r.setProperty("--pan", state.pan + "%");
  r.setProperty("--zoom", state.zoom);
  r.setProperty("--shift", state.headroom + "%");
}
function editFix(i, q) {
  q = q.trim();
  if (!q) return;
  let a = "",
    enabled = true,
    ok = true;
  if (/disable|turn off|skip this|remove this fix/i.test(q)) {
    a = "I turned this fix off.";
    enabled = false;
  } else if (i === 0) {
    const m = q.match(/(?:0?\.\d{1,2}|\d+)\s*(?:s|seconds?|ms)?/i);
    if (m || /slow|long|short|fast|reset|default/i.test(q)) {
      state.gap = m
        ? Math.max(0.01, Math.min(1, parseFloat(m[0]) * (/ms/i.test(m[0]) ? 0.001 : 1)))
        : /long|slow/i.test(q)
          ? C.avg + 0.1
          : /fast|short/i.test(q)
            ? C.avg - 0.1
            : C.avg;
      state.gap = Number(state.gap.toFixed(2));
      a = availableGaps().length
        ? "I’ll shorten longer pauses to " + state.gap + "s."
        : "No remaining pauses exceed " + state.gap + "s.";
    } else ok = false;
  } else if (i === 1) {
    if (!/restore|keep|cut|remove|undo|back|retry|retries/i.test(q)) ok = false;
    else {
      let drop = /cut|remove/i.test(q);
      const named = sections.findIndex((x) => q.toLowerCase().includes(x.toLowerCase()));
      const req = q.toLowerCase(),
        idx = [
          "first",
          "second",
          "third",
          "fourth",
          "fifth",
          "sixth",
          "seventh",
          "eighth",
        ].findIndex((n) => req.includes(n));
      const k = named >= 0 ? null : /last/.test(req) ? suggestedRanges.length - 1 : idx;
      if ((named >= 0 && !C.trim.includes(named)) || (k !== null && k >= suggestedRanges.length)) {
        a =
          named >= 0
            ? "There’s no suggested cut in " +
              sections[named] +
              ". You can edit the words directly."
            : "There are " + suggestedRanges.length + " suggested cuts.";
        state.editLine = named;
        state.fxChat[i].push({ q, a });
        fixDetail(i);
        $(".editing")?.scrollIntoView({ block: "nearest" });
        return;
      }
      pushTrim(state.editLine);
      resetRetry(k, drop, named);
      enabled = cutTotal() > 0;
      a =
        (drop ? "Removed " : "Restored ") +
        (named >= 0
          ? "the suggested cuts in " + sections[named] + "."
          : k === -1
            ? "all suggested cuts."
            : "the phrase in " + sections[suggestedRanges[k].section] + ".");
    }
  } else if (i === 2) {
    if (!/warm|cool|reset|natural|studio|default/i.test(q)) ok = false;
    else {
      state.grade = /warm/i.test(q) ? 2 : /cool/i.test(q) ? 1 : 0;
      a = "Updated the preview with the " + gradeNames[state.grade] + ".";
    }
  } else {
    if (/reset|default|center/i.test(q)) {
      state.zoom = 1;
      state.pan = 50;
      state.headroom = 0;
      a = "I centered the speaker and reset the crop.";
    } else if (/head\s?room|space above|lower|move down/i.test(q)) {
      state.zoom = 1.08;
      state.headroom = 3.6;
      a = "I moved the speaker lower in the frame to leave room above their head.";
    } else if (/out|wider|looser/i.test(q)) {
      state.zoom = 1;
      state.headroom = 0;
      a = "I used the widest crop that fills the frame.";
    } else if (/zoom|closer|tight|punch/i.test(q)) {
      state.zoom = Math.min(1.35, state.zoom + 0.13);
      state.headroom = 0;
      a = "Tightened the crop around the speaker.";
    } else if (/left|right/i.test(q)) {
      state.pan = /left/i.test(q) ? 56 : 44;
      state.zoom = 1.14;
      state.headroom = 0;
      a = "I moved the speaker toward the " + (/left/i.test(q) ? "left." : "right.");
    } else ok = false;
  }
  if (!ok)
    a = [
      "Try a shorter gap, a longer gap or a specific duration.",
      "Which section should I change?",
      "Try a cooler or warmer grade.",
      "Try more headroom, a tighter crop or moving left or right.",
    ][i];
  else {
    state.fix[i] = enabled;
  }
  state.fxChat[i].push({ q, a });
  render(true);
  fixDetail(i);
}

const headlines = L
  ? [
      ["5 books for", "founders"],
      ["Make a better", "offer"],
      ["Think like", "Elon Musk"],
      ["Build it", "solo"],
      ["Manage", "the struggle"],
      ["Get things", "done"],
      ["Comment", "books"],
    ]
  : A
    ? [
        ["How I Scaled to", "35 shorts a wk", "and stayed alive :)"],
        ["A five-person job", "by yourself."],
        ["Every week", "35 shorts"],
        ["Checking every", "10 minutes"],
        ["Usage down", "by 94%"],
        ["Comment", "Grok Bot"],
      ]
    : [
        ["Claude killed", "whiteboard apps?"],
        ["Claude’s new", "artifact"],
        ["A Linux box", "under my desk"],
        ["Remote", "access"],
        ["Three agents", "one whiteboard"],
        ["My own", "open source tools"],
      ];
const labels = L
  ? [
      "Five books",
      "$100M Offers",
      "The Book of Elon",
      "Make",
      "Meditations",
      "The Effective Executive",
      "Reading list",
    ]
  : A
    ? [
        "My weekly posts",
        "A one-person team",
        "Weekly output",
        "Weekly usage",
        "94% less usage",
        "My workflow",
      ]
    : [
        "Claude’s canvas",
        "Claude or tldraw",
        "Headless Linux",
        "Remote access",
        "One whiteboard",
        "Open source",
      ];
const panelStills = A
  ? ["as28.jpg", "as31.jpg", "as28.jpg", "as33.jpg", "as44.jpg", "as28.jpg"]
  : ["tk5.jpg", "tk12.jpg", "tk24.jpg", "tk60.jpg", "tk42.jpg", "tk19.jpg"];
function speechCues(i) {
  const cues = [],
    pristine = timeline().pristine;
  (pristine ? C.cleanWords[i] : words[i]).forEach((w, n) => {
    if (!pristine && state.fix[1] && state.trim[i][n]) return;
    const last = cues.at(-1);
    if (
      !last ||
      last.k !== w.k ||
      last.text.length + w.text.length > 25 ||
      /[.?!]$/.test(last.text)
    )
      cues.push({ k: w.k, from: w.from, to: w.to, text: w.text });
    else {
      last.to = w.to;
      last.text += " " + w.text;
    }
  });
  return cues;
}
function onScreen(i, t, kind, variant, src, cues) {
  if (t < 3.2) {
    const trialBroll = variant >= 4 && t < variant - 3;
    const regular = variant !== 0 && variant !== 2 && variant !== 3;
    if (!A && (trialBroll || (regular && kind === "feed"))) return "";
    if (!A && !trialBroll && regular && kind === "poster") return "";
  }
  const cue = cues[i].findLast((c) => c.from <= src + 0.045);
  if (!cue || src > cue.to + 0.17) return "";
  return cue === cues[i][0] ? cue.text.charAt(0).toUpperCase() + cue.text.slice(1) : cue.text;
}
function panel(i, live = false) {
  const insert = C.panels?.[i];
  if (insert)
    return (
      '<div class="splitshot">' +
      (live
        ? `<video class="surface" muted playsinline preload="auto" poster="${media[insert.still]}" src="${media[insert.file]}"></video>`
        : pic(insert.still, "scout-insert")) +
      "</div>"
    );
  if (!A) return '<div class="splitshot">' + pic(C.panels?.[i]?.still || panelStills[i]) + "</div>";
  return '<div class="topshot shot' + i + '">' + pic(panelStills[i]) + "</div>";
}
function poster(i) {
  if (L)
    return `<div class="book-art"><span>${i === 0 ? "Founder School" : i === 6 ? "The full list" : "Book 0" + i}</span><b>${["5 books to read", "An offer you can’t refuse", "Think & work differently", "No employees", "Manage the struggle", "Get things done", "Comment “books”"][i]}<i>.</i></b></div>`;

  const gallery = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
    .map((x, _n) => pic(C.refs[(3 + ((x + i - 3) % 13)) % C.refs.length].img))
    .join("");
  if (A)
    return `<div class="filmcard"><div>${["My <i>weekly</i> posts", "Five <i>jobs</i>", "My <i>weekly</i> content", "My <i>bot</i> team", "Less <i>usage</i>", "My <i>setup</i>"][i]}</div>${i === 4 ? "<strong>−94%</strong>" : i === 1 || i === 3 ? '<div class="listcard">' + ["Research", "Scripting", "Editing", "Publishing", "Community"].map((x) => "<span>" + x + "</span>").join("") + "</div>" : '<div class="mosaic">' + gallery + "</div>"}<i>${["35 a week", "One creator", "35 shorts", "15 bots", "Event triggers", "See the workflow"][i]}</i></div>`;
  const cards = [
    ["Claude", "tldraw"],
    ["Claude", "tldraw"],
    ["Linux", "Tailnet"],
    ["Phone", "Computer"],
    ["Codex", "Grok"],
    ["Cloud", "Local"],
  ][i];
  return `<div class="whiteboard"><div class="boardhead">${labels[i]}</div><div class="nodeRow"><strong>${cards[0]}</strong><strong>${cards[1]}</strong></div><svg viewBox="0 0 160 65"><path d="M39 1V19Q40 30 52 30H108Q121 30 121 19V1 M80 30V60 m-5 -6 5 6 5 -6" fill="none" stroke="#0c1b62" stroke-width="1.6"/></svg><span>${["My choice", "My choice", "Shared access", "Same board", "Shared canvas", "My own tools"][i]}</span></div>`;
}
function visual(i, j, t, live = false, unused = false, neutral = false, trial = -1) {
  const o = neutral ? options[i][j] : opt(i, j),
    e = neutral ? {} : ed(i, j),
    kind = [0, 2, 3].includes(trial) ? "talk" : o[3];
  if (kind === "sequence")
    return live
      ? ""
      : pic(postCard(i), "sequence-still" + (L ? " graphic-frame book-frame-" + i : ""));
  let content = "";
  if (live && t >= 3.2 && trial < 0) return "";
  if (kind === "feed") return stockVisual(i, neutral ? stockFor(i) : brollId(i, j), live);
  if (kind === "poster") content = poster(i);
  else if (kind === "panel") content = panel(i, live);
  else {
    const custom =
      trial === 2 || trial === 3
        ? esc(state.schedule.headlines[trial] || variations[trial][2])
        : "";
    const [top, lower, extra] = headlines[i];
    content = `<div class="type-treatment ${A ? "editorial" : "outlined"} ${e.color || trial === 0 ? "altcolor" : ""} ${custom ? "custom-copy" : ""}">${custom ? "<strong>" + custom + "</strong>" : top + "<br><strong>" + lower + "</strong>" + (extra ? "<br><small>" + extra + "</small>" : "")}</div>`;
  }
  return '<div class="treatment">' + content + "</div>";
}
function preview(i, j, neutral = false) {
  const kind = (neutral ? options[i][j] : opt(i, j))[3];
  const base = kind === "sequence" || kind === "poster" ? "" : pic(C.still[i], "poster");
  return `<div data-idea="${j}" data-part="${i}" class="scene ${state.fix[2] ? "grade" : ""} ${state.fix[3] ? "" : "fit"}">${base}${visual(i, j, 0.3, false, true, neutral)}</div>`;
}

const defaultTrim = (i) => words[i].map((w) => w.retry);
const defaultCuts = () => sections.map((_, i) => defaultTrim(i));
const originalCuts = () =>
  state.trim.every((mask, i) => mask.every((v, n) => v === words[i][n].retry));
const suggestedRanges = words.flatMap((row, section) => {
  const result = [];
  row.forEach((w, n) => {
    if (!w.retry) return;
    if (!row[n - 1]?.retry) result.push({ section, from: n, to: n });
    else result.at(-1).to = n;
  });
  return result;
});
function resetRetry(k, drop, named) {
  suggestedRanges.forEach(({ section, from, to }, index) => {
    if (named >= 0 ? section !== named : k >= 0 && k !== index) return;
    const m = state.trim[section];
    m.fill(drop, from, to + 1);
    if (m.every(Boolean)) m[m.length - 1] = false;
  });
}
function cleanText(i) {
  const t = words[i]
    .filter((_, n) => !state.trim[i][n])
    .map((w) => w.text)
    .join(" ");
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function cutTotal() {
  return state.trim.reduce((n, row) => n + row.filter(Boolean).length, 0);
}
function trimGroups(i, mask = state.trim[i]) {
  let groups = [];
  for (let s = 0, e; s < mask.length; s = e + 1) {
    e = s;
    while (
      e + 1 < mask.length &&
      mask[e + 1] === mask[s] &&
      (mask[s] || words[i][e + 1].k === words[i][s].k)
    )
      e++;
    groups.push({ s, e, del: mask[s] });
  }
  return groups;
}
function wordMarkup(i, active, mask = state.trim[i]) {
  return trimGroups(i, mask)
    .map(({ s, e, del }) => {
      let line = words[i].slice(s, e + 1),
        text = line.map((w) => w.text).join(" ");
      if (!active) return del ? "<del>" + text + "</del>" : text;
      const handle = (edge) =>
        `<button type="button" data-a="edge" class="bracket ${edge}" aria-label="Adjust ${edge} of cut. Drag or use arrow keys." data-edge="${edge}" data-start="${s}" data-end="${e}"></button>`;
      const inner = line
        .map(
          (w, n) =>
            `<span class="token" data-n="${s + n}">${del && n === 0 ? handle("start") : ""}${w.text}${del && n === e - s ? handle("end") : ""}</span>`,
        )
        .join(" ");
      const trigger = `<span role="button" tabindex="0" class="word" data-a="phrase:${i}:${s}:${e}" aria-pressed="${del}" aria-label="${del ? "Restore " : "Cut "}${text}">${inner}</span>`;
      return del ? `<span class="cut-run">${trigger}</span>` : trigger;
    })
    .join(" ");
}
function manualBody() {
  const i = state.editLine;
  return `<p>${i >= 0 ? "Click a phrase to cut or restore it. Drag the brackets on a cut to adjust it word by word." : "Full transcript · " + clock(C.duration) + (cutTotal() ? " " + btn("jumpcut", "Jump to first cut" + I("CaretDownB", 14), "plain jumpcut") : "")}</p>
 <div class="diff manual"><div class="dhead"><b>Original transcript</b><b>${!state.fix[1] ? "Proposed script" : "Cleaned script"}</b></div>
 ${sections
   .map((s, x) => {
     const active = i === x;
     return `<div class="manual-section ${active ? "editing" : ""}" data-line="${x}">
 ${btn("editline:" + x, `<strong>${s}</strong><span>${clock(C.base[x])} – ${clock(C.base[x + 1])}</span><em>${active ? "Done editing" : I("PencilSimple", 14) + " Edit cuts"}</em>`, "edit-line")}
 <div class="drow"><div class="tokens">${wordMarkup(x, true)}</div><div class="cleaned" aria-live="polite">${cleanText(x)}</div></div>
 ${active ? `<div class="take-preview"><img alt="" src="${media[C.still[x]]}"></div><div class="manual-tools">${btn("hearRaw", I("PlayF", 14) + "Original", "secondary small", "Play original " + s.toLowerCase())}${btn("hear", I("PlayF", 14) + (!state.fix[1] ? "Proposed" : "Cleaned"), "secondary small", "Preview cleaned " + s.toLowerCase())}${btn("undoLine", I("ArrowUUpLeft", 15) + "Undo", "plain", "", state.history.length ? "" : "disabled")}${btn("resetLine:" + x, "Reset section", "plain")}</div>` : ""}
 </div>`;
   })
   .join("")}</div>`;
}
function pushTrim(i) {
  state.history.push({ trim: state.trim.map((m) => m.slice()), i });
}
function saveMask(i, next) {
  if (next.every(Boolean)) {
    flash("Keep at least one word in this section.");
    return;
  }
  if (next.every((v, n) => v === state.trim[i][n])) return;
  pushTrim(i);
  state.trim[i] = next;
  state.editLine = i;
  syncTrim();
}
function cutPhrase(i, s, e) {
  const next = state.trim[i].slice();
  if (state.editLine !== i && !next[s]) {
    state.editLine = i;
    fixDetail(1);
    return;
  }
  next.fill(!next[s], s, e + 1);
  saveMask(i, next);
}
function syncTrim() {
  const y = $(".drawer-body")?.scrollTop || 0;
  state.fix[1] = cutTotal() > 0;
  render(true);
  fixDetail(1);
  $(".drawer-body").scrollTop = y;
  $(".editing")?.scrollIntoView({ block: "nearest" });
}
function changedRange(i, s, e, edge, target) {
  let a = s,
    b = e,
    m = state.trim[i].slice();
  if (edge === "start") a = Math.max(0, Math.min(target, e));
  else b = Math.min(m.length - 1, Math.max(target, s));
  m.fill(false, s, e + 1);
  m.fill(true, a, b + 1);
  if (m.every(Boolean)) {
    if (edge === "start") {
      while (a < s && m[a]) {
        m[a] = state.trim[i][a];
        a++;
        if (!m.every(Boolean)) break;
      }
    } else {
      while (b > e && m[b]) {
        m[b] = state.trim[i][b];
        b--;
        if (!m.every(Boolean)) break;
      }
    }
  }
  return { mask: m, a, b };
}
// Keep pointer capture outside the text being repainted so wrapping never interrupts a drag.
let dragging = null;
document.addEventListener(
  "pointerdown",
  (ev) => {
    const h = ev.target.closest(".bracket");
    if (!h || ev.button !== 0 || dragging) return;
    ev.preventDefault();
    ev.stopPropagation();
    stopLine();
    const row = h.closest(".manual-section"),
      box = row.querySelector(".tokens"),
      i = +row.dataset.line;
    const { edge, start, end } = h.dataset;
    const rects = [...box.querySelectorAll(".token")].map((el) => el.getBoundingClientRect());
    const parent = $(".drawer-body");
    dragging = {
      box,
      row,
      i,
      edge,
      s: +start,
      e: +end,
      id: ev.pointerId,
      rects,
      top: parent.scrollTop,
      parent,
      origin: ev.clientX,
      originY: ev.clientY,
    };
    parent.setPointerCapture(ev.pointerId);
    document.body.classList.add("adjusting");
    row.classList.add("trimming");
    h.closest(".cut-run").classList.add("moving");
  },
  true,
);
document.addEventListener("pointermove", (ev) => {
  const d = dragging;
  if (!d || ev.pointerId !== d.id) return;
  const { box, row, rects, i, edge, s, e } = d;
  if (!d.next && Math.hypot(ev.clientX - d.origin, ev.clientY - d.originY) < 3) return;
  let best = Infinity,
    target = 0;
  const y = ev.clientY + d.parent.scrollTop - d.top;
  rects.forEach((r, n) => {
    const vertical = Math.abs(y - (r.top + r.bottom) / 2);
    const distance = vertical * 1000 + Math.abs(ev.clientX - (edge === "start" ? r.left : r.right));
    if (distance < best) {
      best = distance;
      target = n;
    }
  });
  if (target === d.target) return;
  d.target = target;
  const { mask, a, b } = changedRange(i, s, e, edge, target);
  d.next = mask;
  box.innerHTML = wordMarkup(i, true, mask);
  const active = box.querySelector('[data-n="' + (edge === "start" ? a : b) + '"]');
  active?.closest(".cut-run")?.classList.add("moving");
  active?.classList.add("snapped");
  row.querySelector(".cleaned").textContent = words[i]
    .filter((w, k) => !mask[k])
    .map((w) => w.text)
    .join(" ");
});
function finishDrag(commit) {
  const d = dragging;
  if (!d) return;
  dragging = null;
  document.body.classList.remove("adjusting");
  d.row.classList.remove("trimming");
  if (d.parent.hasPointerCapture(d.id)) d.parent.releasePointerCapture(d.id);
  if (!d.row.isConnected) return;
  d.box.innerHTML = wordMarkup(d.i, true);
  d.row.querySelector(".cleaned").textContent = cleanText(d.i);
  if (commit && d.next) saveMask(d.i, d.next);
}
document.addEventListener("pointerup", (e) => {
  if (dragging?.id === e.pointerId) finishDrag(true);
});
document.addEventListener("pointercancel", () => finishDrag(false));
document.addEventListener("lostpointercapture", () => finishDrag(false));
document.addEventListener("keydown", (ev) => {
  if (ev.target.matches(".word") && ["Enter", " "].includes(ev.key)) {
    ev.preventDefault();
    ev.target.click();
    return;
  }
  const h = ev.target.closest(".bracket");
  if (!h || !["ArrowLeft", "ArrowRight"].includes(ev.key)) return;
  ev.preventDefault();
  const i = +h.closest(".manual-section").dataset.line;
  const { edge, start, end } = h.dataset;
  const t = +(edge === "start" ? start : end) + (ev.key === "ArrowLeft" ? -1 : 1);
  const { mask, a, b } = changedRange(i, +start, +end, edge, t);
  saveMask(i, mask);
  $('.manual-section[data-line="' + i + '"] [data-n="' + (edge === "start" ? a : b) + '"]')
    ?.closest(".cut-run")
    ?.querySelector("." + edge)
    ?.focus({ preventScroll: true });
});
document.addEventListener("click", (ev) => {
  const row = ev.target.closest(".manual-section");
  if (!row || ev.target.closest("button,.word") || !ev.target.closest(".drow")) return;
  state.editLine = +row.dataset.line;
  fixDetail(1);
});
function manualTimeline({ pace = state.fix[0], cleanup = state.fix[1], direct = false } = {}) {
  if (
    !direct &&
    cleanup &&
    originalCuts() &&
    (L ? pace && state.gap === C.avg : !pace || !availableGaps(cleanup).length)
  )
    return {
      url: media[C.cleanVideo],
      skips: [],
      bounds: C.cleanBase.slice(),
      dur: C.cleanDuration,
      pristine: true,
    };
  const base = C.base.slice();
  base[base.length - 1] = state.clip.dur;
  const skips = [];
  if (cleanup && state.clip.raw)
    words.forEach((a, i) =>
      a.forEach(({ from, to }, j) => {
        if (state.trim[i][j]) skips.push([from, to]);
      }),
    );
  if (pace && state.clip.raw)
    for (const id of availableGaps(cleanup)) {
      const at = pauses[id][2];
      skips.push([at, at + pauses[id][1] - state.gap]);
    }
  let merged = [];
  for (let [a, b] of skips.sort((x, y) => x[0] - y[0])) {
    const prev = merged.at(-1);
    if (prev && prev[1] >= a) prev[1] = Math.max(prev[1], b);
    else merged.push([a, b]);
  }
  let bounds = base.map(
    (s) => s - merged.reduce((n, [a, b]) => n + Math.max(0, Math.min(s - a, b - a)), 0),
  );

  return { url: state.clip.url, skips: merged, bounds, dur: bounds.at(-1) };
}
function timeline() {
  return manualTimeline();
}
let playingLine = null;

function listen(i, original = false) {
  const action = original ? "hearRaw" : "hear",
    was = playingLine?.dataset.action === action;
  stopLine();
  if (was) return;
  let v = (playingLine = document.createElement("video"));
  v.dataset.action = action;
  v.playsInline = true;
  const b = $('[data-a="' + action + '"]');
  b.innerHTML = I("PauseF", 14) + (original ? "Original" : !state.fix[1] ? "Proposed" : "Cleaned");
  b.classList.add("listening");
  v.className = "wordPreview";
  $(".editing .take-preview").append(v);
  $(".editing .manual-tools").scrollIntoView({ block: "nearest" });
  const info = manualTimeline({ pace: L && !original && state.fix[0], cleanup: !original }),
    base = info.pristine ? C.cleanBase : C.base;
  let lo = base[i],
    hi = base[i + 1];
  for (const [a, b] of info.skips) if (lo >= a && lo < b) lo = b;
  v.src = info.url;
  v.currentTime = lo;
  function check() {
    if (v !== playingLine || v.paused) return;
    if (!original)
      for (const [l, r] of info.skips)
        if (v.currentTime >= l && v.currentTime < r - 0.001) v.currentTime = r;
    if (v.currentTime >= hi - 0.02) {
      stopLine();
      return;
    }
    requestAnimationFrame(check);
  }
  v.onplay = check;
  v.onended = stopLine;
  v.play().catch(() => {
    if (v === playingLine) stopLine();
  });
}

function stopLine() {
  if (!playingLine) return;
  const audio = playingLine,
    action = audio.dataset.action;
  playingLine = null;
  audio.pause();
  audio.remove();
  const b = $('[data-a="' + action + '"]');
  if (b) {
    b.innerHTML =
      I("PlayF", 14) + (action === "hear" ? (!state.fix[1] ? "Proposed" : "Cleaned") : "Original");
    b.classList.remove("listening");
  }
}

function sectionAt(t, b = timeline().bounds) {
  const n = b.findIndex((v) => t < v);
  return n < 0 ? sections.length - 1 : Math.max(0, n - 1);
}
function range(i) {
  const b = timeline().bounds;
  return clock(b[i]) + " – " + clock(b[i + 1]);
}
function sectionDuration(i) {
  const b = timeline().bounds;
  return clock(Math.round(b[i + 1]) - Math.round(b[i]));
}
const sounds = [
  ["Soft click", "click-soft.mp3", "0.37s"],
  ["Slide whoosh", "whoosh-slide.mp3", "0.31s"],
  ["Soft chime", "chime-soft.mp3", "1.23s"],
  ["Airy sweep", "whoosh-morph.mp3", "0.97s"],
];
let playingSfx;
function stopSound() {
  if (playingSfx) {
    playingSfx.pause();
    playingSfx = null;
  }
  $$("[data-listening]").forEach((el) => {
    el.removeAttribute("data-listening");
    el.innerHTML = I("PlayF", 13);
  });
}
function playSound(n, button = null) {
  const same = button?.hasAttribute("data-listening");
  stopSound();
  if (n < 0 || same) return;
  const audio = new Audio(media[sounds[n][1]]);
  audio.volume = button ? 0.65 : 0.26;
  playingSfx = audio;
  if (button) {
    button.innerHTML = I("PauseF", 13);
    button.setAttribute("data-listening", "1");
  }
  audio.onended = () => {
    if (playingSfx === audio) stopSound();
  };
  audio.play().catch(() => {
    if (playingSfx === audio) stopSound();
  });
}
function sfxLine(i) {
  const n = state.sfx[i];
  return `<div class="soundline">${I(n >= 0 ? "Folder" : "SpeakerSlash", 15)}
 ${btn("sounds:" + i, "<span>SFX</span>" + (n >= 0 ? "<b>" + sounds[n][0] + "</b>" : "<b>Add sound</b>" + I("Folder", 16)) + I("CaretDownB", 11), "soundpick", (n >= 0 ? "HyperDrive · " + sounds[n][0] + " · " : "HyperDrive · ") + "Change sound effect for " + sections[i])}</div>`;
}
function scoutControls(i) {
  return (
    '<div class="scout-controls">' +
    sfxLine(i) +
    (webShots.length
      ? btn("scout:" + i, I("Broadcast", 16) + "Asset Scout", "asset-scout", "Browse online B-roll")
      : "") +
    planNoteLine(i) +
    "</div>"
  );
}
function soundDrawer(i) {
  showDrawer(
    sections[i] + " sound",
    `<div class="source">${I("FolderOpen", 19)} HyperDrive / ${C.first} / SFX</div><p class="sound-desc">Choose a sound to play when ${sections[i]} starts.</p>
 ${sounds.map(([name, , d], x) => `<div class="sounditem">${btn("audition:" + x, I("PlayF", 13), "audition", "Preview " + name)}${btn("sfx:" + i + ":" + x, "<b>" + name + "</b><span>" + d + "</span>" + mark(state.sfx[i] === x, true), "sel-sound")}` + "</div>").join("")}
 ${btn("sfx:" + i + ":-1", I("SpeakerSlash", 18) + "No sound effect " + mark(state.sfx[i] === -1, true), "no-sound")}`,
    "",
  );
}
// Only real source media can play while the cut is being planned.
function libraryClip(file) {
  if (
    !file ||
    !media[file] ||
    !(C.libraryClips?.includes(file) || C.scout?.some((shot) => shot.file === file))
  )
    return null;
  if ([C.video, C.cleanVideo, C.published, C.portrait].some((k) => k && media[k] === media[file]))
    return null;
  return file;
}
function planClip(i, j) {
  const kind = opt(i, j)[3];
  if (kind === "feed") return libraryClip(footageBank[brollId(i, j)][3]);
  if (kind === "panel") return libraryClip(C.panels?.[i]?.file);
  return null;
}
function cleanPlayer(i) {
  return `<button type="button" class="clean-video scene ${landscape() ? "land" : ""} ${state.fix[2] ? "grade" : ""} ${state.fix[3] ? "" : "fit"}" data-a="cleanplay" aria-label="Play cleaned ${sections[i]} A-roll"><video class="poster" playsinline preload="none" poster="${media[C.still[i]]}"></video><span class="asset-badge">${I("VideoCamera", 14)}Your footage</span><span class="play">${I("PlayF", 16)}</span><time>${sectionDuration(i)}</time></button>`;
}
function mountPlanSources() {
  const clean = $(".clean-video"),
    v = clean?.querySelector("video");
  const tl = timeline(),
    i = state.section;
  const raw = (t) => tl.skips.reduce((x, [a, b]) => (x >= a - 0.00001 ? x + b - a : x), t);
  let active, raf;
  function finish() {
    cancelAnimationFrame(raf);
    if (!active) return;
    const { video, button } = active;
    video.onended = null;
    active = null;
    video.pause();
    if (video === v) {
      video.currentTime = raw(tl.bounds[i]);
      clean.classList.remove("playing");
      clean.querySelector(".play").innerHTML = I("PlayF", 16);
      clean.setAttribute("aria-label", "Play cleaned " + sections[i] + " A-roll");
    } else {
      video.remove();
      button.innerHTML = I("PlayF", 14);
      button.setAttribute("aria-label", button.title);
    }
  }
  function start(video, button) {
    stopSound();
    active = { video, button };
    video.onended = finish;
    video.play().catch(() => {
      if (active?.video === video) {
        finish();
        flash("Couldn’t open this source.");
      }
    });
  }
  function toggle() {
    if (!v || !v.getClientRects().length) return;
    const same = active?.video === v;
    finish();
    if (same) return;
    clean.classList.add("playing");
    clean.setAttribute("aria-label", "Stop cleaned A-roll");
    clean.querySelector(".play").innerHTML = I("PauseF", 16);
    if (!v.src) v.src = tl.url;
    const begin = raw(tl.bounds[i]),
      end = raw(tl.bounds[i + 1]);
    v.currentTime = begin;
    start(v, clean);
    function check() {
      if (active?.video !== v) return;
      if (v.currentTime >= end - 0.014) {
        finish();
        return;
      }
      if (!v.seeking)
        for (const [a, b] of tl.skips)
          if (v.currentTime >= a && v.currentTime < b - 0.001) v.currentTime = b;
      raf = requestAnimationFrame(check);
    }
    check();
  }
  player = { pause: finish, dispose: finish, toggle };
  if (clean) clean.onclick = toggle;
  // Place playback beside the selection button. Playing a source never changes the shortlist.
  for (const scene of $$(".pick .shot .scene[data-idea],.lab .scene[data-idea]")) {
    if (
      scene.closest("[inert], .b-mini, .b-revisit, .cv-targets, .cx-compare, .wc-cell, .cc-frame")
    )
      continue;
    const j = +scene.dataset.idea,
      file = planClip(i, j);
    if (!file || +scene.dataset.part !== i || scene.closest("[hidden]")) continue;
    const card = scene.closest("button") || scene;
    const host = card.parentElement;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "source-control";
    const split = !!scene.querySelector(".splitshot");
    trigger.title = C.scout?.some((shot) => shot.file === file)
      ? "Play web capture"
      : split
        ? "Play HyperDrive screen recording"
        : "Play HyperDrive clip";
    trigger.setAttribute("aria-label", trigger.title);
    trigger.dataset.sourceClip = file;
    trigger.innerHTML = I("PlayF", 14);
    function place() {
      const r = scene.getBoundingClientRect(),
        h = host.getBoundingClientRect();
      trigger.hidden = r.width < 66 || !!host.closest("[inert]");
      const size = r.width < 125 ? 24 : 30;
      trigger.style.cssText =
        "width:" +
        size +
        "px;height:" +
        size +
        "px;left:" +
        (r.left - h.left + 7 - host.clientLeft) +
        "px;top:" +
        (r.bottom - h.top - size - 7 - host.clientTop) +
        "px";
    }
    host.append(trigger);
    place();
    const obs = new ResizeObserver(place);
    obs.observe(scene);
    obs.observe(host);
    const old = player.dispose;
    player.dispose = () => {
      obs.disconnect();
      old();
    };
    trigger.onclick = (e) => {
      e.stopPropagation();
      const same = active?.button === trigger;
      finish();
      if (same) return;
      const video = document.createElement("video");
      video.className = "source-only";
      video.playsInline = true;
      video.src = media[file];
      (scene.querySelector(".splitshot") || scene).append(video);
      trigger.innerHTML = I("PauseF", 14);
      trigger.setAttribute("aria-label", "Stop source clip");
      start(video, trigger);
    };
  }
}
function mountStockSource(x) {
  const file = libraryClip(footageBank[x][3]),
    host = $(".source-view");
  if (!file || !host) return;
  host.insertAdjacentHTML(
    "beforeend",
    btn("sourceClip", I("PlayF", 15), "rollplay", "Play " + footageBank[x][1] + " clip"),
  );
  const trigger = host.querySelector(".rollplay");
  let video;
  function stop() {
    video?.pause();
    video?.remove();
    video = null;
    trigger.innerHTML = I("PlayF", 15);
    trigger.setAttribute("aria-label", trigger.title);
  }
  drawer.stop = stop;
  trigger.onclick = () => {
    if (video) {
      stop();
      return;
    }
    player?.pause();
    video = document.createElement("video");
    video.className = "source-only";
    video.playsInline = true;
    video.src = media[file];
    video.onended = stop;
    host.prepend(video);
    trigger.innerHTML = I("PauseF", 15);
    trigger.setAttribute("aria-label", "Stop source clip");
    video.play().catch(stop);
  };
}
function notesFor(i) {
  return notes().filter((n) => n.section === i);
}
function planNoteLine(i) {
  const n = notesFor(i).length;
  return n
    ? btn("readNotes:" + i, I("ChatCircleDots", 17) + cnt(n, "comment"), "plain readnotes")
    : "";
}
function sectionPicker(i) {
  return btn(
    "sections",
    '<span class="section-count">' +
      (i + 1) +
      "/" +
      sections.length +
      "</span>" +
      sections[i] +
      I("CaretDownB", 12),
    "section-picker",
    "Jump to section, " + sections[i],
    'aria-haspopup="listbox" aria-expanded="false"',
  );
}
function publishSelect() {
  const entries = selectedPublications();
  if (entries.length < 2) return "<strong>" + trialTitle(entries[0] ?? -1) + "</strong>";
  return btn(
    "captions",
    trialTitle(state.trial) + I("CaretDownB", 12),
    "caption-menu",
    "Preview and edit caption",
    'aria-haspopup="listbox" aria-expanded="false"',
  );
}
let closePicker = null;
function openPicker(trigger, caption = false) {
  if (closePicker) {
    closePicker();
    return;
  }
  const list = document.createElement("div");
  const choices = caption ? selectedPublications() : sections.map((_, i) => i);
  const active = caption ? state.trial : state.section;
  list.id = "choices";
  list.className = "hf-menu";
  list.setAttribute("role", "listbox");
  list.setAttribute("aria-label", caption ? "Captions" : "Sections");
  list.innerHTML = choices
    .map((k) => {
      const on = active === k,
        unpicked = !caption && !state.chosen[k].length;
      const label = caption ? trialTitle(k) : sections[k];
      const desc = caption ? "" : unpicked ? "Choose a visual" : range(k);
      return `<button type="button" role="option" tabindex="-1" aria-selected="${on}" data-key="${k}"><span>${label}</span><small${unpicked ? ' class="missing"' : ""}>${desc}</small>${on ? I("CheckB", 16) : "<i></i>"}</button>`;
    })
    .join("");
  document.body.append(list);
  trigger.setAttribute("aria-controls", list.id);
  trigger.setAttribute("aria-expanded", "true");
  const rows = [...list.children];
  const box = trigger.getBoundingClientRect(),
    h = list.offsetHeight;
  const below = innerHeight - box.bottom - 20,
    above = box.top - 20,
    down = below >= h || below >= above;
  list.style.maxHeight = Math.max(125, down ? below : above) + "px";
  list.style.left = Math.max(10, Math.min(innerWidth - list.offsetWidth - 10, box.left - 9)) + "px";
  list.style.top = (down ? box.bottom + 8 : box.top - list.offsetHeight - 8) + "px";
  function dismiss(restore = false) {
    trigger.removeAttribute("aria-controls");
    trigger.setAttribute("aria-expanded", "false");
    list.remove();
    closePicker = null;
    events.abort();
    if (restore) trigger.focus({ preventScroll: true });
  }
  const events = new AbortController(),
    options = { capture: true, signal: events.signal };
  closePicker = dismiss;
  const refocus = () =>
    $(caption ? ".caption-menu" : ".section-picker")?.focus({ preventScroll: true });
  list.onclick = (e) => {
    const target = e.target.closest("[data-key]");
    if (!target) return;
    const k = +target.dataset.key;
    dismiss();
    if (caption) testTrial(k, false);
    else focusSection(k);
    refocus();
  };
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (!list.contains(e.target) && !trigger.contains(e.target)) dismiss();
    },
    options,
  );
  window.addEventListener("resize", () => dismiss(), options);
  window.addEventListener(
    "scroll",
    (e) => {
      if (e.target !== list) dismiss();
    },
    options,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      const k = e.key;
      if (k === "Tab") {
        dismiss(true);
        return;
      }
      if (k === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        dismiss(true);
        return;
      }
      if (k === "Enter" || k === " ") return;
      e.stopImmediatePropagation();
      const n = rows.indexOf(document.activeElement);
      const dest = { Home: 0, End: rows.length - 1, ArrowDown: n + 1, ArrowUp: n - 1 }[k];
      if (dest != null) {
        e.preventDefault();
        rows[(dest + rows.length) % rows.length].focus();
      }
    },
    options,
  );
  (rows[choices.indexOf(active)] || rows[0]).focus({ preventScroll: true });
}
document.addEventListener("keydown", (e) => {
  const trigger = e.target.closest(".section-picker,.caption-menu");
  if (!trigger || !["ArrowUp", "ArrowDown"].includes(e.key)) return;
  e.preventDefault();
  openPicker(trigger, trigger.classList.contains("caption-menu"));
});

function plan() {
  const i = state.section,
    arr = state.chosen[i],
    j = arr[0],
    s = sections[i],
    valid = completePlan(),
    last = i === sections.length - 1,
    missing = state.chosen.findIndex((a) => !a.length);
  const next = last
    ? valid
      ? primary("build", "Build the video")
      : primary("section:" + missing, "Choose for " + sections[missing], !arr.length)
    : primary("section:" + (i + 1), "Next", !arr.length);
  return `<section class="center plan sequence-plan">
 ${heading("Plan your cut")}
 <article class="plan-workspace" id="section${i}">
 <div class="clean-left"><h3>Cleaned A-roll</h3>${cleanPlayer(i)}</div>
 <div class="suggested"><div class="choice-heading"><h3>Select all you like</h3><span>${sectionPicker(i)}<i></i>${range(i)}</span></div>
 <div class="picks">${options[i]
   .map((_, x) => {
     let on = arr.includes(x),
       o = opt(i, x),
       key = i + "-" + x,
       label =
         o[3] === "feed"
           ? webShot(brollId(i, x))?.title ||
             (footageBank[brollId(i, x)][3] ? "Alt angle" : "B-roll")
           : o[0];
     if (A && i === 1 && x === 2 && brollId(i, x) === 16) label = "Typing detail";
     return `<div class="pick ${on ? "picked" : ""}">
 ${btn("choose:" + i + ":" + x, preview(i, x) + mark(on, true) + (on && arr.length > 1 && j === x ? '<span class="active-tag">In cut</span>' : ""), "shot", "Select " + label + " · " + o[1], 'aria-pressed="' + on + '"')}
 <div class="desc">${btn("choose:" + i + ":" + x, "<strong>" + label + "</strong>", "picklabel", "", 'aria-pressed="' + on + '"')}${btn("chat:" + i + ":" + x, I("ChatCircleDots", 19), "chat-icon " + (state.chats[key]?.length ? "touched" : ""), "Chat with Framey about " + s + " · " + o[0])}</div>
 ${btn("chat:" + i + ":" + x, source(i, x), "asset-badge", "Source · " + o[1] + " · " + o[2])}</div>`;
   })
   .join("")}</div>
 ${
   arr.some((k) => k >= 4)
     ? '<div class="extra-picks">' +
       arr
         .filter((k) => k >= 4)
         .map((k) =>
           btn(
             "choose:" + i + ":" + k,
             I("CheckB", 14) + labelFor(i, k) + I("X", 12),
             "chip",
             "Remove " + labelFor(i, k),
           ),
         )
         .join("") +
       "</div>"
     : ""
 }
 <div class="under-options">${scoutControls(i)}</div></div>
 </article>
 <div class="actions plan-actions">
 ${btn(i ? "section:" + (i - 1) : "toRoll", I("ArrowLeft", 17) + (i ? "Previous" : "Back to A-roll"), "back")}
 <div>${!arr.length ? '<span class="hint">Select a visual to continue</span>' : !last && valid ? btn("build", "Build the video", "back quick-build") : ""}${next}</div>
 </div></section>`;
}
function focusSection(i) {
  if (i < 0 || i >= sections.length || i === state.section) return;
  state.section = i;
  render(true);
}
// Storyboard cutaway candidates.
const stockData = L
  ? C.stockRows
  : A
    ? [
        ["Laptop cutaway", 8, "Shows the work behind a week of posts before the numbers appear."],
        ["Agent roster", 12, "Names the people-like roles behind the workflow."],
        ["Channel stack", 20, "Lets viewers count the channels as you describe the workload."],
        ["Trigger post", 44, "Shows the feature announcement as you explain what changed."],
        ["Usage meter", 33, "Gives the usage problem a visible scale."],
        ["Content grid", 18, "Shows how many clips go out in one week."],
        ["Desk close-up", 37, "Keeps the explanation personal after a run of interface shots."],
        ["Bot workspace", 28, "Pairs your explanation with the bot list overhead."],
        ["Comment prompt", 60, "Ends on the next step for viewers."],
        ["Posting grid", -1, 0],
        ["Team roles", -1, 1],
        ["Channel grid", -1, 3],
        ["Bot example", 49, "Shows what the agent actually does when it wakes up."],
        ["Usage change", -1, 4],
      ]
    : [
        ["The rebuttal", 3, "Cuts straight to your reaction to the whiteboard claim."],
        ["Claude canvas", 5, "Shows the product before you explain its constraints."],
        ["Local board", 19, "Puts the local alternative on screen as you name it."],
        ["Live diagram", 60, "Shows the finished workflow so viewers can picture the payoff."],
        ["Server label", 24, "Identifies the Linux host without breaking the walkthrough."],
        ["Shared access", 31, "Connects the network to the self-hosted canvas."],
        ["Close-up", 1, "Keeps attention on the opening claim."],
        ["Board preview", 36, "Gives viewers a moment to read the self-hosted label."],
        ["Agent window", 42, "Lets viewers see the second client access the same workspace."],
        ["Two choices", -1, 0],
        ["Local setup", -1, 3],
        ["Network map", -1, 4],
        ["Switch tools", 14, "Shows the moment you introduce your own setup."],
        ["Shared board", -1, 5],
      ];
const footageBank = L
  ? C.stockBank
  : stockData.map(([name, t, why], x) => [
      name,
      t < 0 ? "Generated" : x < 4 && !(A && x === 0) ? C.source : "HyperDrive",
      t < 0 ? "Design" : clock(t),
      null,
      t < 0 ? "" : (A ? "as" : "tk") + t + ".jpg",
      50,
      t < 0
        ? "Uses your " +
          (A ? "serif title and burgundy accent." : "dotted grid and navy board labels.")
        : why,
    ]);
for (const [title, tc, why, file, still] of C.alts)
  footageBank.push([title, "HyperDrive", tc, file, still, 50, why]);
const webBase = footageBank.length;
const webShots = C.scout || [];
const webIndexes = webShots.map((o, n) => n + webBase);
for (const shot of webShots) sources[shot.source] ??= "Broadcast";
for (const shot of webShots)
  footageBank.push([shot.title, shot.source, "0:04", shot.file, shot.still, 50, shot.why]);
const webShot = (x) => webShots[x - webBase];
const stockFor = (i) =>
  C.webDefaults?.[i] != null
    ? webBase + C.webDefaults[i]
    : (L ? [14, 6, 7, 14, 8, 15, 12] : A ? [15, 16, 14, 15, 16, 14] : [15, 14, 16, 3, 8, 2])[i];
function brollId(i, j) {
  const e = ed(i, j);
  return e.asset ?? (e.alt ? (stockFor(i) + 1) % 4 : stockFor(i));
}
function assetName(x) {
  if (webShot(x)) return webShot(x).title;
  return footageBank[x][3] ? footageBank[x][0] : "B-roll · " + footageBank[x][0];
}
function stockMedia(x, _live) {
  const [, src, , , still] = footageBank[x];
  return `<div class="stockstill">${src === "Generated" ? poster(stockData[x][2]) : pic(still, "surface")}</div>`;
}
function stockVisual(i, x, live) {
  const [, , , file, posterImg] = footageBank[x];
  if (file) {
    const shot = live
      ? `<video class="surface" muted playsinline preload="auto" data-cue="0" src="${media[file]}" poster="${media[posterImg]}"></video>`
      : pic(posterImg, "surface");
    return '<div class="treatment dna-angle">' + shot + "</div>";
  }
  const time = stockData[x][1];
  if (time >= 0) {
    const still = footageBank[x][4];
    if (!A && !L) {
      const file = x === 0 || x === 6 ? C.still[i] : still;
      const cls =
        file !== still ? "plain-speaker" : x === 1 ? "board-left" : x === 3 ? "board-right" : "";
      return `<div class="treatment"><div class="board-insert">${pic(file, cls)}<b>${esc(footageBank[x][0])}</b></div></div>`;
    }
    const start = Math.min(time, C.publishedDuration - 3.25);
    if (L && !live) return pic(still, "sequence-still graphic-frame");
    const shot = live
      ? `<video class="surface" data-cue="${start}" muted playsinline preload="auto" poster="${media[still]}" src="${media[C.published]}#t=${start}"></video>`
      : pic(still, "surface");
    return '<div class="treatment"><div class="footage-insert">' + shot + "</div></div>";
  }
  return '<div class="treatment">' + stockMedia(x, live) + "</div>";
}
const shotSources = L
  ? [
      {
        name: "HyperDrive",
        icon: "Folder",
        action: "Search HyperDrive",
        picks: [14, 15, 16, 4, 5, 6, 7, 8, 12],
        ideas: ["Studio", "Covers", "At the desk"],
        sentence: (i) =>
          "I’ll look for book covers and studio takes in your Founder School folder for " +
          labels[i] +
          ".",
      },
      {
        name: "Online & social",
        icon: "Broadcast",
        action: "Find clips",
        picks: [0, 1, 2, 3],
        ideas: ["Book stack", "Author", "Book cover"],
        sentence: (i) =>
          "I’ll check your reading list videos for cutaways about " + labels[i] + ".",
      },
      {
        name: "Generated",
        icon: "Sparkle",
        action: "Generate options",
        picks: [9, 10, 11, 13],
        ideas: ["List", "Quote", "Bold number"],
        sentence: (i) =>
          "I’ll draft a graphic for " + labels[i] + " with your blue accents and bold black type.",
      },
    ]
  : [
      {
        name: "HyperDrive",
        icon: "Folder",
        action: "Search HyperDrive",
        picks: A ? [14, 15, 16, 17, 0, 6, 4, 7, 8, 5, 12] : [14, 15, 16, 6, 4, 7, 8, 5, 12],
        ideas: A
          ? ["At the laptop", "Bot workspace", "Usage meter"]
          : ["On camera", "Linux server", "Agent window"],
        sentence: (i) =>
          "I’ll look in your " +
          (A
            ? "content workflow folder for saved screenshots and desk shots"
            : "whiteboard project for setup shots and screen recordings") +
          " that show " +
          labels[i].toLowerCase() +
          ".",
      },
      {
        name: "Online & social",
        icon: "Broadcast",
        action: "Find clips",
        picks: A ? [1, 2, 3] : [0, 1, 2, 3],
        ideas: A
          ? ["Trigger post", "Channel stack", "Agent roster"]
          : ["Presenter", "Claude canvas", "Diagram"],
        sentence: () =>
          "I’ll check your " +
          C.source +
          " post for " +
          (A
            ? "cutaways that show how much you publish and how the bots work."
            : "a close-up of the whiteboard or the moment you switch tools."),
      },
      {
        name: "Generated",
        icon: "Sparkle",
        action: "Generate options",
        picks: [9, 10, 11, 13],
        ideas: A
          ? ["Post grid", "Team list", "Usage change"]
          : ["Comparison", "Setup steps", "Network map"],
        sentence: (i) =>
          "I’ll sketch " +
          labels[i].toLowerCase() +
          " using your " +
          (A ? "burgundy highlights and editorial type." : "dotted canvas and navy labels."),
      },
    ];

if (webShots.length) {
  const web = shotSources[1];
  web.picks = webIndexes;
  web.action = "Find clips";
  web.sentence = (i) =>
    L
      ? "I’ll check author and publisher pages for the book in " + sections[i].toLowerCase() + "."
      : A
        ? "I’ll look for Grok Bot interfaces and the trigger announcement in Grok’s docs and changelog."
        : "I’ll look for the tldraw canvas, its GitHub repo and Tailscale setup guides.";
  web.ideas = webShots.slice(0, 4).map((o) => o.title);
}
function openScout(i) {
  const j = options[i].findIndex((o) => o[3] === "feed");
  const original = brollId(i, j);
  state.browse = {
    i,
    j,
    original,
    x: original,
    source: 1,
    stage: "results",
    prompt: "",
    scout: true,
  };
  findStock();
}
function openStock(i, j) {
  const original = opt(i, j)[3] === "sequence" ? 14 : brollId(i, j);
  state.browse = { i, j, original, x: original, source: -1, stage: "similar", prompt: "" };
  stockDrawer();
}
function steerPage(stage, source = -1) {
  const b = state.browse;
  if (stage === "where" || stage === "similar") {
    b.x = b.original;
    b.prompt = "";
    b.source = -1;
  }
  if (source >= 0) {
    b.source = source;
    b.prompt = "";
    b.x = b.original;
  }
  b.stage = stage;
  stockDrawer();
}
function findStock(q = "") {
  const b = state.browse;
  if (b.source === -1)
    b.source = /generat|create|animate|motion graphic/i.test(q)
      ? 2
      : /social|online|\bx\b|tweets?|repl(y|ies)/i.test(q) && !/no social|no screen/i.test(q)
        ? 1
        : 0;

  b.prompt = q.trim();
  b.x = b.original;
  b.stage = "results";
  const ranked = rankedShots(b.i, b.source, q);
  if (b.scout || b.source === 1) b.x = ranked[0] ?? b.original;
  b.matches = ranked.filter((x) => x !== b.x).slice(0, 4);
  stockDrawer();
}
function rankedShots(i, source, q) {
  const method = shotSources[source];
  const text = q.toLowerCase(),
    idx = method.ideas.findIndex((x) => text.includes(x.toLowerCase()));
  if (source === 1 && webShots.length) {
    const preferred = C.webDefaults?.[i] ?? (L ? 0 : A ? i % 3 : i % 2);
    const score = (id) => {
      const item = webShot(id);
      return (
        (id === webBase + preferred ? 4 : 0) +
        text
          .split(/[^a-z0-9]+/)
          .filter(
            (w) => w.length > 2 && (" " + item.tags + " " + item.title.toLowerCase()).includes(w),
          ).length *
          10
      );
    };
    return [...webIndexes].sort((a, b) => score(b) - score(a));
  }
  const order = [A ? [14, 7, 4] : [14, 15, 16], A ? [3, 2, 1] : [0, 1, 3], [9, 10, 11]][source];
  const prefer =
    idx >= 0
      ? order[idx]
      : method.picks.find((n) =>
          text
            .split(/\s+/)
            .some((w) => w.length > 3 && footageBank[n][0].toLowerCase().includes(w)),
        );
  return [...new Set([prefer ?? method.picks[i % method.picks.length], ...method.picks])];
}

function steerField(hint, txt = "") {
  return `<form id="steer-form" class="inputbox">${face(24)}<input aria-label="Steer the B-roll search" maxlength="180" value="${esc(txt)}" placeholder="${esc(hint)}"><button aria-label="Search" class="send">${I("ArrowUpB")}</button></form>`;
}
function stockDrawer() {
  const b = state.browse,
    { i, original, x, source, stage, prompt } = b,
    method = shotSources[source];
  const [name, src, tc, video, , , why] = footageBank[x];
  const results = stage === "results",
    choosing = stage === "where",
    directing = stage === "how";
  const matches = results
    ? b.matches
    : webShot(original)
      ? rankedShots(i, 1, "")
          .filter((y) => y !== original)
          .slice(0, 4)
      : (footageBank[original][3]
          ? [14, 15, 16, ...(A && footageBank[17] ? [17] : []), 4, 5, 7]
          : footageBank[original][1] === "Generated"
            ? [9, 10, 11, 13, 4]
            : footageBank[original][1] === "HyperDrive"
              ? [4, 5, 6, 7, 8]
              : [0, 1, 2, 3, 4, 5, 7]
        )
          .filter((y) => y !== original)
          .slice(0, 4);
  const reason = why;
  const item = webShot(x);
  const sourceText = item
    ? `<a class="scout-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${item.source} · 0:04 ↗</a>`
    : video
      ? "HyperDrive · " +
        (L
          ? "Founder School"
          : A
            ? x === 17
              ? "AI and livestreaming"
              : "35 shorts a week"
            : x === 14
              ? "Desk recording"
              : "Home office") +
        " · " +
        tc
      : src === "Generated"
        ? "Concept · " + C.first + "’s DNA"
        : src === "HyperDrive"
          ? "HyperDrive · " + tc
          : src + " · Published post at " + tc;
  const current = `<div class="sourcecard"><div class="source-view ${landscape() ? "land" : ""}">${stockMedia(x, false)}</div>
 <div><span class="pre-label">${x === original ? "Current shot" : "Preview"}</span><h3>${name}</h3><div class="source">${I(sources[src], 15)}${sourceText}</div>
 <p>${reason}</p>${x !== original ? btn("candidate:" + original, I("ArrowUUpLeft", 14) + "Show current shot", "plain return-source") : ""}</div></div>`;
  let body = "",
    footer = "";
  if (choosing || directing) {
    body =
      current +
      `<div class="steer-step">${btn(choosing ? "similar" : "steer", I("ArrowLeft", 15) + (choosing ? "Similar shots" : "Change source"), "back")}<span>${choosing ? "1" : "2"} of 2</span></div>`;
    if (choosing) {
      body +=
        ' <h2 class="source-title">Where should I look?</h2><div class="where-list">' +
        shotSources
          .map((m, k) =>
            btn("pool:" + k, I(m.icon, 21) + m.name + I("CaretRight", 16), "where-row"),
          )
          .join("") +
        "</div>";
    } else {
      body += `<div class="source-title"><h2>${method.name}</h2></div><div class="scope-sentence">${face(22)}<p>${method.sentence(i)}</p></div>
   <div class="filterchips">${method.ideas.map((q, y) => btn("idea:" + y, q, "chip " + (q === prompt ? "active" : ""))).join("")}</div>`;
      footer =
        steerField(source === 2 ? "Describe the shot…" : "Narrow the search…", prompt) +
        `<div class="row source-actions">${btn("similar", "Cancel", "back")}${btn("runSearch", method.action + I("ArrowRightB", 15), "primary compact")}</div>`;
    }
  } else {
    const grid = matches
      .map((y) => {
        const [label, s, time] = footageBank[y];
        return btn(
          "candidate:" + y,
          `<div class="similar-shot">${stockMedia(y, false)}<span>${time === "Design" || webShot(y) ? time : "At " + time}</span></div><b>${label}</b><em>${I(sources[s], 13)} ${s === "X" ? "Social" : s}</em>`,
          "altchoice " + (x === y ? "on" : ""),
          "Preview " + label,
          'aria-pressed="' + (x === y) + '"',
        );
      })
      .join("");
    body =
      current +
      `<div class="roll-subhead"><h3>${results ? method.name : "Similar shots"}</h3>${btn("steer", I("SlidersHorizontal", 16) + "Steer elsewhere", "plain steer")}</div>
  ${results ? `<div class="results-filter">${btn("similar", I("ArrowLeft", 13) + "Similar shots", "plain")}${btn("how", I("PencilSimple", 13) + (prompt ? esc(prompt) : "Edit direction"), "plain")}</div>` : ""}
  <div class="altgrid">${grid}</div>`;
    footer =
      steerField(results ? "Refine these options…" : "Try “Show the speaker instead”") +
      `<div class="row source-actions">${btn("close", "Cancel", "back")}${btn("useasset", I("CheckB", 17) + "Use this shot", "primary compact", "", x === original && !b.scout ? "disabled" : "")}</div>`;
  }
  showDrawer(sections[i] + (b.scout ? " · Asset Scout" : " · B-roll"), body, footer, false, true);
  $(".drawer").classList.add("stockdrawer");
  mountStockSource(x);
  const form = $("#steer-form");
  if (form)
    form.onsubmit = (e) => {
      e.preventDefault();
      const q = $("#steer-form input").value.trim();
      if (q || directing) findStock(q);
    };
}
function useAsset() {
  const { i, j, x } = state.browse;
  state.edits[i + "-" + j] = { type: options[i].findIndex((o) => o[3] === "feed"), asset: x };

  setChoice(i, j);
  closeDrawer();
  render(true);
  flash(footageBank[x][0] + " applied to " + sections[i].toLowerCase() + " option " + (j + 1));
}

function showChat(i, j, focus = false) {
  if (A && i === 1 && opt(i, j)[3] === "sequence") {
    openStock(i, j);
    return;
  }
  if (opt(i, j)[3] === "feed") {
    openStock(i, j);
    return;
  }
  const k = i + "-" + j,
    o = opt(i, j),
    chat = state.chats[k] || [];

  const sugg =
    o[3] === "talk"
      ? [A ? "Try plum text" : "Try blue text", "Show B-roll"]
      : ["Show other options", "Try captions"];
  showDrawer(
    sections[i] + " · Option " + (j + 1),
    `<div class="chatasset"><div class="mini">${preview(i, j)}</div><div><h3>${o[0]}</h3><div class="source">${source(i, j, true)}</div><p>${o[3] === "talk" ? styles[0] : o[3] === "panel" ? styles[1] : "A graphic in your reference style."}
</p></div></div>
 <div class="messages"><div class="message">${face(24)}<div>What would you change about this option?</div></div>
 ${chat.map((m, _index) => `<div class="message ${m.mine ? "mine" : ""}">${m.mine ? "" : face(24)}<div>${esc(m.text)}${m.picks ? '<div class="swatches">' + m.picks.map(([type, v, name]) => btn("swap:" + i + ":" + j + ":" + type + ":" + v, (type === "type" ? '<span class="tiny">' + preview(i, v, true) + "</span>" : I("Sparkle", 19)) + "<span>" + name + "</span>" + I("ArrowRight", 15), "swap")).join("") + "</div>" : ""}</div></div>`).join("")}</div>`,
    `<div class="chat-foot"><div class="suggestions">${sugg.map((s, x) => btn("suggest:" + i + ":" + j + ":" + x, s, "chip")).join("")}</div>
 <form id="chat-form" class="inputbox"><input autofocus autocomplete="off" aria-label="Ask Framey" maxlength="400" placeholder="Ask Framey about this option…"><button aria-label="Send to Framey" class="send">${I("ArrowUpB")}</button></form></div>`,
    false,
    true,
  );
  $("#chat-form").onsubmit = (e) => {
    e.preventDefault();
    sendChat(i, j, $("#chat-form input").value);
  };
  $$(".suggestions button").forEach(
    (b, x) =>
      (b.onclick = (ev) => {
        ev.stopPropagation();
        sendChat(i, j, sugg[x]);
      }),
  );
  const body = $(".drawer-body");
  body.scrollTop = body.scrollHeight;
  if (focus) $("#chat-form input").focus({ preventScroll: true });
}
function sendChat(i, j, q) {
  q = q.trim();
  if (!q) return;
  const k = i + "-" + j,
    t = (state.chats[k] ??= []),
    now = opt(i, j);

  t.push({ mine: true, text: q });
  let text = "Here are other visuals for this line. Pick one to replace the current option.",
    picks = options[i].map((o, x) => ["type", x, o[0]]).filter((v) => v[2] !== now[0]);
  if (/caption|blue|plum|text|color/i.test(q)) {
    text = "Choose a caption accent.";
    picks = [
      ["color", 1, A ? "Plum emphasis" : "Blue emphasis"],
      ["color", 0, A ? "Burgundy highlight" : "Teal highlight"],
    ];
  } else if (/roll|clip|social|footage/i.test(q)) {
    text = "Try one of these two cutaways.";
    picks = [
      ["alt", 0, footageBank[stockFor(i)][0]],
      ["alt", 1, footageBank[(stockFor(i) + 1) % 4][0]],
    ];
  }
  t.push({ text, picks });
  showChat(i, j, true);
}
function swap(i, j, key, v) {
  const k = i + "-" + j;
  state.edits[k] =
    key === "small"
      ? { ...ed(i, j), small: v }
      : key === "color"
        ? {
            type: Math.max(
              0,
              options[i].findIndex((o) => o[3] === "talk"),
            ),
            color: v,
            caption: true,
          }
        : key === "alt"
          ? { type: options[i].findIndex((o) => o[3] === "feed"), alt: v }
          : { [key]: v };
  const o = opt(i, j);
  state.chats[k].push({
    text:
      "Updated option " +
      (j + 1) +
      " with " +
      (key === "small" ? (v ? "the smaller logo" : "the original size") : o[2]) +
      "." +
      (state.chosen[i].includes(j) ? "" : " Select it to include it in your cut."),
  });
  render(true);
  showChat(i, j);
  flash("Option " + (j + 1) + " updated");
}

// Review and publishing
function currentKey() {
  return JSON.stringify([state.wide, state.fix, state.trim, state.gap]);
}
function notes() {
  return (state.notes[currentKey()] ??= []);
}
function pending(i) {
  return notes().filter((n) => !n.sent && (i == null || n.section === i));
}
function rail(active) {
  const f = state.followup;
  return `<div class="cuts-col mix-rail"><div class="panel-heading"><h3>Sections</h3><span>${clock(timeline().dur)}</span></div>
 <div class="cut-stack">${sections
   .map((name, i) => {
     const j = f?.picks[i] ?? liveChoice(i),
       n = pending(i).length,
       saved = state.chosen[i].length;
     const flag =
       f?.picks[i] != null
         ? I("CheckCircleF", 18)
         : n
           ? '<span class="rail-count">' + I("ChatCircleDots", 14) + n + "</span>"
           : saved > 1
             ? '<span class="rail-count">' + I("Stack", 14) + saved + "</span>"
             : I("CaretRight", 14);
     return btn(
       (f ? "inspect:" : "seek:") + i,
       `<span class="cut-thumb">${preview(i, j)}</span><span class="cut-copy"><b>${name}</b><em>${labelFor(i, j)}</em></span>${flag}`,
       "cut-option " + (i === active ? "current" : ""),
       name + " · " + range(i) + " · " + cnt(saved, "pick"),
       'data-part="' + i + '" aria-pressed="' + (active === i) + '"',
     );
   })
   .join("")}</div><div class="locked">${I("LockSimple", 15)} A-roll locked</div></div>`;
}
function tile(i, j, action, selected, tag = "") {
  const title = labelFor(i, j),
    o = opt(i, j);
  return btn(
    action + ":" + i + ":" + j,
    `<span class="swap-pic">${preview(i, j)}${selected ? mark(true, true) : ""}</span><b>${title}</b>${tag ? "<small>" + tag + "</small>" : ""}`,
    "mix-choice " + (selected ? "selected" : ""),
    title + " · " + o[1],
    'aria-pressed="' + selected + '"',
  );
}
function quickChoices(i) {
  const list = state.chosen[i];
  return `<div class="section-top"><h2>${sections[i]}</h2><span>${range(i)}</span></div>
 <div class="pick-head"><strong>${list.length > 1 ? "Your picks" : "In this cut"}</strong>${btn("revisit:" + i, "See options" + I("ArrowUpRightB", 13), "seeplan", "See all options for " + sections[i])}</div>
 <div class="quick-choices ${list.length === 1 ? "single" : ""}">${list
   .slice()
   .sort((a, b) => a - b)
   .map((j) => tile(i, j, "livePick", j === liveChoice(i)))
   .join("")}</div>`;
}
function noteItems(i, inWorkspace = false) {
  return notesFor(i)
    .map((n) => {
      const idx = notes().indexOf(n);
      return `<div class="item ${state.activeNote === idx ? "pinned" : ""} ${n.sent ? "addressed" : ""}">${btn((inWorkspace ? "inspectNote:" : "note:") + idx, "<span>" + I(n.paths.length ? "PencilSimple" : "ChatCircle", 14) + " " + clock(n.time) + "</span><strong>" + esc(n.text || "Drawing on this frame") + "</strong>" + (n.sent ? I("CheckB", 14) : ""), "note-link", n.sent ? "Resolved · Jump to feedback" : "Jump to feedback")}${inWorkspace ? "" : btn("remove:" + idx, I("X", 13), "icon", "Delete feedback")}</div>`;
    })
    .join("");
}
function conversation(i) {
  return `<div class="pick-head feedback-label"><strong>Feedback</strong><span>${notesFor(i).length || ""}</span></div>
 ${noteItems(i) || '<div class="quiet-note">' + I("ChatCircleDots", 22) + "<span>No comments on this section</span></div>"}`;
}
function review() {
  if (state.followup) return feedbackPage();
  const i = sectionAt(state.lastTime);
  return `<section class="review-space">
 <div class="review-heading">${btn(state.viaPlan ? "step:3" : "toRoll", I("ArrowLeft", 17) + (state.viaPlan ? "Back to storyboard" : "Back to A-roll"), "back")}<h1>Review your cut</h1>${primary("step:5", "Trial reels")}</div>
 <div class="studio mix">
 ${rail(i)}
 <div class="cinema">${playerHTML("review")}</div>
 <div class="notes-col"><div id="selected-picks" data-part="${i}">${quickChoices(i)}</div>
 <div id="conversation">${conversation(i)}</div>
 <div class="response"><div id="tools">${toolset()}</div><div id="sendbatch">${sendBatch()}</div></div>
 </div></div></section>`;
}
function sendBatch() {
  const n = pending().length;
  return btn(
    "submitNotes",
    face(21) + (n ? "Send " + cnt(n, "comment") : "Send feedback"),
    "batch-btn",
    "",
    n ? "" : "disabled",
  );
}
function syncReviewPart(i, force = false) {
  const box = $("#selected-picks");
  if (!box || (!force && +box.dataset.part === i)) return;
  box.dataset.part = i;
  box.innerHTML = quickChoices(i);
  $("#conversation").innerHTML = conversation(i);
  $$(".cut-option").forEach((el, n) => {
    el.classList.toggle("current", n === i);
    el.setAttribute("aria-pressed", n === i);

    const count = pending(n).length;
    if (force) {
      const saved = state.chosen[n].length;
      el.lastElementChild.outerHTML = count
        ? '<span class="rail-count">' + I("ChatCircleDots", 14) + count + "</span>"
        : saved > 1
          ? '<span class="rail-count">' + I("Stack", 14) + saved + "</span>"
          : I("CaretRight", 14);
    }
  });
  $(".cut-option.current")?.scrollIntoView({ block: "nearest" });
}
function refreshNotes() {
  syncReviewPart(activeSection(), true);
  $("#sendbatch").innerHTML = sendBatch();
  $("#tools").innerHTML = toolset();
  $("#draw-tools").innerHTML = modes();
  $("#chapters").innerHTML = chapters(activeSection());
  syncFeedback();
  $("#conversation .pinned")?.scrollIntoView({ block: "nearest" });
}
function swapLive(i, j) {
  if (state.paths.length || state.draft.trim()) saveNote();
  const muted = $("#main-video").muted;
  player.pause();
  clearDraft();
  setChoice(i, j);
  state.lastTime = timeline().bounds[i] + 0.01;
  render(true);
  if (muted) player.mute();
  player.toggle();
}

function activeSection() {
  return sectionAt(player?.time?.() ?? state.lastTime);
}
function toolset() {
  let draw = state.mode === "draw";
  return `<div class="compose-title"><span>${I(draw ? "PencilSimple" : "ChatCircleDots", 16)} <span id="target-section">${sections[activeSection()]}</span></span><span id="stamp">${clock(player?.time?.() || state.lastTime)}</span></div>
 ${draw ? `<div class="drawhint">Draw on the frame. ${btn("undo", I("ArrowUUpLeft", 15) + "Undo", "plain", "", " " + (state.paths.length ? "" : "disabled"))}</div>` : ""}
 <form id="feedback-form" class="feedback-form"><textarea id="feedback-field" maxlength="900" aria-label="Feedback on this cut" placeholder="${draw ? "Add a note to your drawing…" : "Leave a comment…"}">${esc(state.draft)}</textarea>
 <button aria-label="${draw ? "Save drawing" : "Add comment"}" class="send" ${!state.draft.trim() && !state.paths.length ? "disabled" : ""}>${I("ArrowUpB", 16)}</button></form>`;
}

function modes() {
  return (
    btn("comment", I("ChatCircleDots", 17) + "Comment", state.mode === "comment" ? "active" : "") +
    btn("draw", I("PencilSimple", 17) + "Draw", state.mode === "draw" ? "active" : "")
  );
}
function saveNote() {
  if (!state.paths.length && !state.draft.trim()) return;
  player.pause();
  const list = notes();
  list.push({
    section: activeSection(),
    paths: state.paths,
    time: player.time(),
    text: state.draft.trim(),
    point: state.pin,
    sent: false,
  });
  clearDraft();
  state.activeNote = list.length - 1;
  refreshNotes();
}
function paint() {
  const el = $("#drawlayer");
  if (!el) return;
  const n = notes()[state.activeNote],
    show = n && Math.abs(player.time() - n.time) < 0.18;
  const p = state.mode === "draw" ? state.paths : show ? n.paths : [],
    pin = state.pin || (show ? n.point : null);
  const html = p
    .map(
      (line) =>
        '<polyline points="' +
        line.join(" ") +
        '" fill="none" stroke="#ff664d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>',
    )
    .join("");
  if (el.innerHTML !== html) el.innerHTML = html;
  const dot = $("#pin-dot");
  if (dot) {
    dot.hidden = !pin;
    if (pin) {
      dot.style.left = pin.x + "%";
      dot.style.top = pin.y + "%";
    }
  }
}

function syncFeedback() {
  const node = $("#feedback-form");
  if (!node) return;
  node.onsubmit = (e) => {
    e.preventDefault();
    saveNote();
  };
  const field = $("#feedback-field");
  field.oninput = () => {
    state.draft = field.value;
    node.querySelector(".send").disabled = !state.paths.length && !state.draft.trim();
  };
  field.onfocus = () => player?.pause();
  field.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      saveNote();
    }
  };
  $("#player-scene").classList.toggle("drawing", state.mode === "draw");
  paint();
}
// Feedback is staged by section. Only Apply writes the choices to the working cut.
function openFeedback(i) {
  if (state.paths.length || state.draft.trim()) saveNote();
  const origin = state.step,
    fromTime = player?.time?.() ?? state.lastTime;
  if (!completePlan()) {
    flash("Pick a visual for every section before reviewing.");
    return;
  }
  const target = i ?? pending()[0]?.section ?? sectionAt(fromTime);
  state.followup = { i: target, origin, fromTime, picks: {}, searches: {}, original: false };
  state.step = 4;
  state.trial = -1;
  clearDraft();
  inspectPart(target);
}
function inspectPart(i) {
  const f = state.followup;
  f.i = i;
  f.original = false;
  const note = pending(i)[0];
  state.activeNote = note && f.picks[i] == null ? notes().indexOf(note) : null;
  state.lastTime = state.activeNote != null ? note.time : timeline().bounds[i] + 0.015;
  render();
}
function inspectNote(idx) {
  const n = notes()[idx],
    f = state.followup;
  f.original = true;
  state.activeNote = idx;
  state.lastTime = n.time;
  render(true);
}
function suggestChoice(i) {
  const current = liveChoice(i),
    txt = pending(i)
      .map((n) => n.text)
      .join(" ");
  const type = /caption|text|talking head|a.roll/i.test(txt)
    ? "talk"
    : /b.roll|example|footage|cutaway/i.test(txt)
      ? "feed"
      : /overlay|split/i.test(txt)
        ? "panel"
        : null;
  const rest = planList(i).filter((j) => j !== current);
  return (
    rest.find((j) => type && opt(i, j)[3] === type) ??
    rest.find((j) => opt(i, j)[3] === "feed") ??
    rest[0]
  );
}
function planList(i) {
  return [...new Set([...state.chosen[i], 0, 1, 2, 3])];
}
function feedbackChoices(i) {
  const f = state.followup,
    q = f.searches[i],
    home = liveChoice(i),
    chosen = f.picks[i] ?? home;
  if (q && q.view === "plan") return searchPlan(i, q);
  const show = q?.view === "results",
    hasNotes = pending(i).length > 0;
  const rec = hasNotes ? suggestChoice(i) : null;
  const list = show ? q.results : planList(i);

  return `<div class="pick-head solve-bar">
 <strong>${show ? "New examples" : "From your storyboard"}</strong>
 ${show ? btn("searchView:base", I("ArrowLeft", 14) + "Storyboard", "plain link-action") : btn("find:" + i, I("Sparkle", 16) + "Find new examples", "plain link-action")}</div>
 ${show ? `<div class="search-result-head"><span>${I(shotSources[q.source].icon, 15)}${shotSources[q.source].name}</span>${btn("searchView:plan", I("PencilSimple", 14) + "Edit search plan", "plain link-action")}</div>` : ""}
 <div class="resolution-grid">${list.map((j) => tile(i, j, "propose", chosen === j, j === home ? "In cut" : !show && j === rec ? "Suggested" : state.chosen[i].includes(j) ? "Saved" : "")).join("")}</div>
 <div class="solution-footer">
 ${show ? "" : q?.results ? btn("searchView:results", "View new examples" + I("ArrowRight", 14), "plain link-action") : ""}
 ${f.picks[i] != null ? btn("undoPick:" + i, I("ArrowUUpLeft", 15) + "Undo choice", "plain undo-pick") : hasNotes ? btn("keepPick:" + i, I("CheckB", 14) + "Keep current", "plain undo-pick") : ""}
 </div>`;
}
function feedbackPage() {
  const f = state.followup,
    i = f.i,
    n = pending(i).length,
    recommend = suggestChoice(i),
    choice = f.picks[i];
  const hasSwitch = choice != null && choice !== liveChoice(i);
  const num = Object.keys(f.picks).length,
    changes = Object.entries(f.picks).filter(([k, v]) => v !== liveChoice(+k)).length;
  const others = sections
    .map((_, x) => (i + 1 + x) % sections.length)
    .find((x) => x !== i && pending(x).length && f.picks[x] == null);
  const fromPlan = f.origin === 3;
  return `<section class="review-space feedback-workspace">
 <div class="review-heading">${btn("cancelFeedback", I("ArrowLeft", 17) + (fromPlan ? "Back to storyboard" : "Back to review"), "back")}
 <h1>${notes().length ? "Feedback by section" : "Choose your visuals"}</h1>
 <div class="apply-picks">${num ? "<span>" + cnt(num, "section") + "</span>" : ""}${primary("applySolutions", num && !changes ? "Resolve feedback" : "Apply changes", !num)}</div></div>
 <div class="studio feedback-layout">${rail(i)}
 <div class="cinema isolated">
 <div class="compare-mix">${hasSwitch ? [true, false].map((orig, x) => btn("compareMix:" + x, orig ? "In cut" : "Preview", orig === f.original ? "selected" : "", "", 'aria-pressed="' + (orig === f.original) + '"')).join("") : "<span>" + sections[i] + " · " + range(i) + "</span>"}</div>
 ${playerHTML("feedback")}
 </div>
 <div class="notes-col solutions-panel">
 <div class="section-top"><h2>${sections[i]}</h2>${others != null ? btn("inspect:" + others, "Next feedback" + I("CaretRightB", 12), "plain link-action", "Next feedback · " + sections[others]) : "<span>" + range(i) + "</span>"}</div>
 <div class="section-notes">${noteItems(i, true)}</div>
 ${f.searches[i]?.view === "plan" || f.searches[i]?.view === "results" ? "" : `<div class="agent-choice">${face(23)}<span>${hasSwitch ? "Previewing " + labelFor(i, choice) + "." : choice != null ? "Keeping the current visual." : n ? "Try " + labelFor(i, recommend) + " for " + (n === 1 ? "this comment" : "these " + n + " comments") + "." : "Choose a visual to preview it in this section."}</span></div>`}
 <div class="solutions-content">${feedbackChoices(i)}</div>
 </div></div></section>`;
}
function updateFeedback(reset = false) {
  const f = state.followup,
    i = f.i;
  state.lastTime = reset ? timeline().bounds[i] + 0.015 : player.time();
  state.activeNote = null;
  f.original = false;
  render(true);
}
function stagePick(i, j) {
  const picks = state.followup.picks;
  if (j == null || (j === liveChoice(i) && !pending(i).length)) delete picks[i];
  else picks[i] = j;
  updateFeedback(true);
}
function cancelFeedback() {
  const { fromTime, origin } = state.followup;
  state.followup = null;
  state.lastTime = fromTime;
  state.activeNote = null;
  state.step = origin;
  render();
}
function applyFeedback() {
  const f = state.followup,
    parts = Object.keys(f.picks).map(Number);
  if (!parts.length) return;
  const first = parts.includes(f.i) ? f.i : parts[0];
  for (const i of parts) {
    setChoice(i, f.picks[i]);
    pending(i).forEach((n) => (n.sent = true));
  }
  state.followup = null;
  state.lastTime = timeline().bounds[first] + 0.02;
  clearDraft();
  state.step = 4;
  render();
  flash("Updated " + cnt(parts.length, "section"));
}
function startSearch(i) {
  const f = state.followup;
  const text = pending(i)
    .map((n) => n.text)
    .join(" ");
  const source = /generate|animation|graphic/i.test(text)
    ? 2
    : /online|social|tweet|\bx\b/i.test(text)
      ? 1
      : 0;
  const q = (f.searches[i] ??= { source, brief: "", results: null });
  q.view = "plan";
  updateFeedback();
}
function searchPlan(i, q) {
  const src = shotSources[q.source];
  return `<div class="pick-head solve-bar"><strong>Search plan</strong>${btn("searchView:base", I("ArrowLeft", 14) + "Storyboard", "plain link-action")}</div>
 <div class="source-tabs">${shotSources.map((s, x) => btn("pickSource:" + x, I(s.icon, 16) + (x === 1 ? "Online & social" : s.name), q.source === x ? "selected" : "", "", 'aria-pressed="' + (q.source === x) + '"')).join("")}</div>
 <div class="agent-choice">${face(22)}<span>${src.sentence(i)}</span></div>
 <label class="brief-label" for="source-brief">Direction <span>Optional</span></label>
 <input type="text" id="source-brief" placeholder="${src.ideas[0]}…" maxlength="140" value="${esc(q.brief)}">
 <div class="search-execute">${btn("approveSearch", src.action + I("ArrowRightB", 15), "primary compact")}</div>`;
}
function approveSearch() {
  const f = state.followup,
    i = f.i,
    q = f.searches[i];
  q.brief = $("#source-brief").value;
  const existing = new Set(
    planList(i)
      .filter((j) => opt(i, j)[3] === "feed")
      .map((j) => brollId(i, j)),
  );
  const values = rankedShots(
    i,
    q.source,
    q.brief +
      " " +
      pending(i)
        .map((n) => n.text)
        .join(" "),
  );
  q.results = values
    .filter((id) => !existing.has(id))
    .slice(0, 4)
    .map((id) => id + 4);
  if (!q.results.length) {
    flash("These examples are already in your storyboard. Try another source.");
    return;
  }
  q.view = "results";
  updateFeedback();
}

function board() {
  const layer = $("#drawlayer");
  if (!layer) return;
  let active = false;
  const point = (e) => {
    const b = layer.getBoundingClientRect();
    return (
      Math.round(((e.clientX - b.x) / b.width) * 1000) +
      "," +
      Math.round(((e.clientY - b.y) / b.height) * 1000)
    );
  };
  layer.onpointerdown = (e) => {
    if (state.mode !== "draw") return;
    e.preventDefault();
    player.pause();
    active = true;
    layer.setPointerCapture(e.pointerId);
    const p = point(e);
    state.paths.push([p, p]);
    paint();
  };
  layer.onpointermove = (e) => {
    if (active) {
      state.paths.at(-1).push(point(e));
      paint();
    }
  };
  layer.onpointerup = layer.onpointercancel = () => {
    active = false;
    $("#feedback-form .send").disabled = false;
    $('[data-a="undo"]').disabled = false;
  };
}
function channels() {
  return state.secondary
    ? [
        ["YoutubeLogo", L ? "YouTube" : "YouTube Shorts"],
        ["XLogo", "X"],
      ]
    : [
        ["InstagramLogo", "Instagram Reels"],
        ["TiktokLogo", "TikTok"],
      ];
}
const variations = L
  ? [
      ["Blue accent", "Color", "Blue"],
      ["Warm tint", "Color", "Warm"],
      ["Ask a question", "Copy", "What should founders read?"],
      ["Short headline", "Copy", "5 essential books"],
      ["Quick cutaway", "B-roll", "1 second"],
      ["Longer cutaway", "B-roll", "2 seconds"],
    ]
  : [
      [A ? "Plum accent" : "Blue accent", "Color", A ? "Plum" : "Blue"],
      ["Warm tint", "Color", "Warm"],
      ["Ask a question", "Copy", A ? "35 shorts a week?" : "Is Claude enough?"],
      ["Short headline", "Copy", A ? "My 15 bots" : "My own board"],
      ["Quick cutaway", "B-roll", "1 second"],
      ["Longer cutaway", "B-roll", "2 seconds"],
    ];
function trialList() {
  return state.trials;
}
function trialTitle(x) {
  return x < 0 ? "Main cut" : variations[x][0];
}
function trialEffect(x, i, j, t, live) {
  if (i !== 0 || x < 0 || t >= 3.2) return visual(i, j, t, live);
  if (x >= 4)
    return t < x - 3
      ? stockVisual(0, x === 4 ? stockFor(0) : (stockFor(0) + 1) % 4, live)
      : visual(i, j, t, live);
  if (x === 1) return visual(i, j, t, live);
  return visual(i, 0, t, live, true, true, x);
}
function tryThumb(x) {
  const j = cut()[0];
  return `<div class="scene ${state.fix[2] ? "grade" : ""} v${x}">${pic(C.still[0], "poster")}${trialEffect(x, 0, j, 0.5, false)}</div>`;
}

function trials() {
  const list = trialList();
  return `<section class="center trials">
 ${heading("Trial reels", "Choose the hooks you want to test. The rest of your cut stays the same.")}
 <div class="trial-layout"><div class="trial-view">
 <div class="trial-head"><b>${trialTitle(state.trial)}</b>${state.trial >= 0 ? btn("test:-1", "Compare original", "plain") : ""}</div>
 ${playerHTML("trial")}
 ${[2, 3].includes(state.trial) ? `<label class="headline-label">Hook text<input maxlength="44" id="hook-text" value="${esc(state.schedule.headlines[state.trial] ?? variations[state.trial][2])}"></label>` : ""}</div>
 <div class="choices-col">
 <div class="trial-top"><h3>Six hook variations</h3><span id="trial-count">${list.length} selected</span></div>
 <div class="six">${variations
   .map(
     (
       [t, g, a],
       x,
     ) => `<article class="trial-card ${state.trial === x ? "watching" : ""} ${list.includes(x) ? "included" : ""}">
 ${btn("test:" + x, tryThumb(x) + '<span class="view-play">' + I("PlayF", 13) + "</span>", "test-thumb", "Preview " + t)}
 ${btn("include:" + x, mark(list.includes(x), true), "include", "Include " + t + " as a trial reel", 'aria-pressed="' + list.includes(x) + '"')}
 ${btn("include:" + x, `<b>${t}</b><em>${g} · ${x < 4 ? [A ? "Plum" : "Blue", "Warm", "Question", "Short"][x] : a}</em>`, "trial-text")}
 </article>`,
   )
   .join("")}</div>
 <p>Select trial reels to schedule with or without your main cut.</p>
 <div class="actions">${btn("step:4", I("ArrowLeft", 16) + "Review", "back")}${primary("step:6", "Schedule posts")}</div>
 </div></div></section>`;
}

function testTrial(x, autoplay = true) {
  state.trial = x;
  state.lastTime = 0;
  render(true);
  if (autoplay) player.toggle();
}
function includeTrial(x) {
  const list = trialList(),
    k = list.indexOf(x);
  if (k === -1) list.push(x);
  else list.splice(k, 1);
  let b = $('[data-a="include:' + x + '"].include');
  b.setAttribute("aria-pressed", k < 0);
  b.innerHTML = mark(k < 0, true);
  b.closest(".trial-card").classList.toggle("included", k < 0);
  $("#trial-count").textContent = list.length + " selected";
}

function localDay(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
function startSchedule() {
  const next = new Date();
  next.setDate(next.getDate() + 1);
  return {
    date: localDay(next),
    time: "09:00",
    main: true,
    trials: true,
    overrides: {},
    headlines: {},
  };
}
function selectedPublications() {
  const sc = state.schedule,
    variants = trialList();
  return [...(sc.main || !variants.length ? [-1] : []), ...(sc.trials ? variants : [])];
}
function scheduleTime() {
  const { date, time } = state.schedule;
  if (!date || !time) return null;
  const dt = new Date(date + "T" + time);
  return Number.isFinite(dt.getTime()) &&
    dt.getTime() > Date.now() &&
    localDay(dt) === date &&
    dt.getHours() === Number(time.slice(0, 2))
    ? dt
    : null;
}
function scheduledFor(dt) {
  return (
    dt?.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }) || ""
  );
}
function publishedCopy(x) {
  return x === -1 ? state.copy : (state.schedule.overrides[x] ?? state.copy);
}
function scheduleError() {
  if (!selectedPublications().length) return "Choose a cut or trial reel.";
  if (!state.share.some(Boolean)) return "Choose a destination.";
  if (!scheduleTime()) return "Choose a future date and time.";
  return "";
}
function validateSchedule() {
  const b = $('[data-a="publish"]');
  if (!b) return;
  const error = scheduleError();
  b.disabled = !!error;
  $("#when-error").textContent = error || "Demo only. Nothing will be posted.";
  $("#when-error").classList.toggle("invalid", !!error);
}
function bindScheduler() {
  const sc = state.schedule,
    x = state.trial;
  $("#copy").oninput = (e) => {
    if (x < 0) state.copy = e.target.value;
    else {
      sc.overrides[x] = e.target.value;
      $("#reset-copy").hidden = false;
      $("#copy-state").textContent = "Custom caption";
    }
  };
  for (const key of ["date", "time"])
    $("#post-" + key).oninput = (e) => {
      sc[key] = e.target.value;
      $("#time-zone").textContent = displayZone();
      validateSchedule();
    };
  validateSchedule();
}
function confirmSchedule() {
  if (scheduleError()) {
    validateSchedule();
    return;
  }
  state.scheduledAt = scheduledFor(scheduleTime());
  state.done = true;
  render();
}
function displayZone() {
  const city = Intl.DateTimeFormat()
    .resolvedOptions()
    .timeZone.split("/")
    .pop()
    .replaceAll("_", " ");
  const zone = new Intl.DateTimeFormat("en-US", { timeZoneName: "short" })
    .formatToParts(scheduleTime() || new Date())
    .find((part) => part.type === "timeZoneName").value;
  return zone === city ? zone : city + " · " + zone;
}
function publish() {
  const sc = state.schedule,
    names = channels(),
    apps = names
      .filter((_, x) => state.share[x])
      .map((n) => n[1])
      .join(" and ");
  const variants = trialList(),
    entries = selectedPublications(),
    n = entries.length;
  if (!entries.includes(state.trial)) state.trial = entries[0] ?? -1;
  const x = state.trial,
    custom = sc.overrides[x] != null,
    zone = displayZone();

  if (state.done)
    return `<section class="center done schedule-done">
 <div class="success">${I("CheckB", 40)}</div>${heading("Schedule preview", esc(state.scheduledAt) + " · " + apps)}
 <div class="scheduled-items">${entries.map((id) => `<div><div class="scheduled-image">${tryThumb(id)}</div><div><strong>${trialTitle(id)}</strong><p>${esc(publishedCopy(id) || "No caption")}</p></div></div>`).join("")}</div>
 <p class="note">Demo only. No posts were scheduled.</p>
 <div class="center-actions">${btn("editSchedule", "Edit schedule", "secondary")}${btn("restart", "Start over", "primary")}</div></section>`;
  return `<section class="center publish scheduler">
 ${heading("Schedule your posts")}
 <div class="pair"><div class="monitor">
 <div class="scheduled-preview"><div class="preview-name"><strong>${trialTitle(x)}</strong><span>${landscape() ? "16:9" : "9:16"} · ${clock(timeline().dur)}</span></div>${playerHTML("review")}</div>
 </div><div class="shareform">
 ${
   variants.length
     ? `<div class="publish-row">
 ${btn("sendType:main", mark(sc.main) + "Main cut", "send-type", "", 'aria-pressed="' + sc.main + '"')}
 ${btn("sendType:trials", mark(sc.trials) + cnt(variants.length, "trial reel"), "send-type", "", 'aria-pressed="' + sc.trials + '"')}
 ${btn("step:5", "Edit trials" + I("ArrowUpRight", 14), "plain link-action")}</div>`
     : ""
 }
 <div class="caption-box">
 <div class="caption-head"><label for="copy">Caption</label>${publishSelect()}</div>
 <textarea maxlength="1500" id="copy" placeholder="Write a caption…">${esc(publishedCopy(x))}</textarea>
 ${x >= 0 ? `<div class="copy-status"><span id="copy-state">${custom ? "Custom caption" : "Using main caption"}</span><button id="reset-copy" data-a="resetCopy" ${custom ? "" : "hidden"}>Use main caption</button></div>` : ""}
 </div>
 <h3>Publish to</h3>
 <div class="platforms">${names.map(([ic, name], k) => btn("channel:" + k, I(ic, 21) + name + mark(state.share[k], true), "send-type", "", 'aria-pressed="' + state.share[k] + '"')).join("")}</div>
 <div class="calendar-label"><h3>Schedule for</h3><span id="time-zone">${esc(zone)}</span></div>
 <div class="schedule-when">
 <input id="post-date" aria-label="Publication date" type="date" value="${sc.date}" min="${localDay(new Date())}" required>
 <input id="post-time" aria-label="Publication time" type="time" value="${sc.time}" required></div>
 <div class="actions">${btn("step:5", I("ArrowLeft", 16) + "Trial reels", "back")}${btn("publish", I("CalendarBlank", 19) + (n ? "Schedule " + cnt(n, "post") : "Schedule"), "primary", "", "disabled")}</div>
 <p class="hint note" id="when-error" aria-live="polite"></p></div></div></section>`;
}

function chapters(current) {
  const { bounds: b } = state.checking ? rollTimeline() : timeline();
  return sections
    .map((s, i) =>
      btn(
        "seek:" + i,
        s + (state.step === 4 && notesFor(i).length ? " <b>" + notesFor(i).length + "</b>" : ""),
        "chapter " + (current === i ? "current" : ""),
        "Jump to " + s,
        'style="flex-grow:' + (b[i + 1] - b[i]) + '"',
      ),
    )
    .join("");
}
function playerHTML(mode) {
  const raw = mode === "raw" || mode === "source",
    isolated = mode === "feedback",
    review = state.step === 4 && !isolated,
    tl = raw ? { url: state.clip.url, dur: state.clip.dur } : timeline(),
    w = raw ? L : landscape();
  const composed = !raw && !state.checking && state.step >= 4;
  const master =
    composed &&
    tl.pristine &&
    state.trial < 0 &&
    cut().every((j, i) => opt(i, j)[3] === "sequence");
  const mixed = composed && !master && cut().some((j, i) => opt(i, j)[3] === "sequence");
  const play = btn("play", I("PlayF", 17), "icon", "Play"),
    stamp = '<span class="playtime">0:00</span>',
    end = "<span>" + clock(tl.dur) + "</span>",
    bar =
      '<input aria-label="Video position" type="range" min="0" max="' +
      tl.dur +
      '" step="0.01" value="0">',
    volume = btn("mute", I("SpeakerHigh", 18), "icon", "Mute");
  return `<div class="player ${w ? "horizontal" : ""} ${raw ? "original" : ""}"><div id="player-scene" class="scene ${raw ? "original-scene" : ""} ${w ? "land" : ""} ${!raw && state.fix[2] ? "grade" : ""} ${!raw && !state.fix[3] ? "fit" : ""}">
 <video id="main-video" playsinline preload="auto" class="${master ? "master" : ""}" poster="${master ? media[L && !landscape() ? C.portCards[0] : C.cards[0]] : media[state.clip.post] || state.clip.post}" src="${master ? postVideo() : tl.url}"></video>${mixed ? `<video class="reference-track" muted playsinline preload="auto" src="${postVideo()}"></video>` : ""}<div id="graphics"></div>
 ${state.checking ? '<div class="roll-play">' + I("PlayF", 22) + "</div>" : ""}
 ${review || isolated ? '<svg id="drawlayer" preserveAspectRatio="none" viewBox="0 0 1000 1000"></svg><div id="pin-dot" hidden></div>' : ""}
 </div>
 ${isolated || raw || state.checking ? "" : '<div id="chapters">' + chapters(state.checking ? 0 : sectionAt(state.lastTime)) + "</div>"}
 ${
   review
     ? `<div class="player-controls projectbar">${bar}<div class="transport"><div id="draw-tools">${modes()}</div>
 <div class="playset">${play}${stamp}<em>/</em>${end}${volume}${btn("sounds:" + sectionAt(state.lastTime), I("Waveform", 18), "icon current-sound", "HyperDrive sound effects")}</div></div></div>`
     : `<div class="player-controls">${play}${stamp}${bar}${end}${volume}</div>`
 }</div>`;
}
function stopPlayer() {
  stopSound();
  if (player) {
    player.dispose();
    player = null;
  }
}

// Drive every graphic with the cut clock. Seek and pause have the same effect as on a video track.
function animateSelection(root) {
  const tracks = [];
  const animate = (el, frames, delay, duration, easing = "cubic-bezier(.19,.85,.26,1)") => {
    if (!el) return;
    const a = el.animate(frames, { duration, delay, easing, fill: "both" });
    a.pause();
    a.currentTime = 0;
    tracks.push(a);
  };
  const enter = (selector, delay, dy = 16, stagger = 0) => {
    root.querySelectorAll(selector).forEach((node, index) =>
      animate(
        node,
        [
          { opacity: 0, translate: "0 " + dy + "px", scale: ".96" },
          { opacity: 1, translate: "0 0", scale: "1" },
        ],
        delay + index * stagger,
        395,
      ),
    );
  };
  enter(".boardhead,.filmcard>div:first-child,.book-art>span", 0, -12);
  root.querySelectorAll(".nodeRow strong").forEach((note, index) => {
    const dir = index % 2 ? 1 : -1;
    animate(
      note,
      [
        { opacity: 0, scale: ".72", rotate: dir * 13 + "deg", translate: dir * 25 + "px -22px" },
        { opacity: 1, scale: "1.055", rotate: -dir * 3 + "deg", translate: "0 3px", offset: 0.7 },
        { opacity: 1, scale: "1", rotate: "0deg", translate: "0 0" },
      ],
      160 + index * 260,
      460,
      "cubic-bezier(.24,.8,.4,1)",
    );
  });
  root.querySelectorAll(".whiteboard path").forEach((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    animate(path, [{ strokeDashoffset: length }, { strokeDashoffset: 0 }], 795, 640, "ease-in-out");
  });
  enter(".whiteboard>span", 1330, 13);
  enter(".mosaic img,.listcard span", 175, 21, 77);
  enter(".filmcard>strong", 205, 24);
  enter(".filmcard>i", 1010, 12);
  enter(".book-art>b", 235, 25);
  enter(".book-art>b i", 560, 7);
  enter(".type-treatment,.topshot", 0, -18);
  enter(".type-treatment strong", 145, 14);
  enter(".board-insert b", 155, 13);
  animate(
    root.querySelector(".splitshot"),
    [{ clipPath: "inset(98% 0 0)" }, { clipPath: "inset(0 0 0)" }],
    20,
    425,
  );
  animate(
    root.querySelector(".splitshot img,.topshot img,.board-insert img"),
    [{ scale: "1" }, { scale: "1.09" }],
    0,
    3180,
    "linear",
  );
  const treatment = root.querySelector(".treatment");
  if (treatment && !treatment.querySelector("video")) {
    animate(treatment, [{ opacity: 1 }, { opacity: 0 }], 3000, 195, "ease-in");
  }
  return (local) => {
    for (const track of tracks) track.currentTime = Math.round(Math.max(0.01, local) * 1000);
  };
}

function mountPlayer(mode, start = 0) {
  let setAnimation = null;
  const raw = mode === "raw" || mode === "source",
    v = $("#main-video"),
    screen = $("#player-scene"),
    bar = $(".player-controls input"),
    graphics = $("#graphics"),
    play = $('[data-a="play"]'),
    mute = $('[data-a="mute"]');
  if (!v) return;

  const backing = screen.querySelector(".reference-track");
  const mapEdits = backing ? C.effectiveCuts : [];
  const isolated = !!state.followup;
  const info = state.checking
      ? rollTimeline()
      : raw
        ? { dur: state.clip.dur, skips: [], bounds: [] }
        : timeline(),
    d = info.dur;
  const lo = isolated ? info.bounds[state.followup.i] : 0,
    hi = isolated ? info.bounds[state.followup.i + 1] : d;
  if (isolated) {
    bar.min = lo;
    bar.max = hi;
    bar.value = start;
    bar.nextElementSibling.textContent = clock(hi);
  }
  let lastSound = -1,
    tick = 0,
    prev = "",
    destroy = false,
    target = start;
  const cues = sections.map((_, i) => speechCues(i));
  const subtitle = document.createElement("div");
  subtitle.className = "live-copy" + (A ? "" : " cue-blue");
  const toClip = (t) => info.skips.reduce((x, [a, b]) => (x >= a - 0.000001 ? x + b - a : x), t);
  const fromClip = (t) =>
    t - info.skips.reduce((r, [a, b]) => r + Math.min(Math.max(t - a, 0), b - a), 0);
  const time = () => (v.readyState === 0 ? target : Math.min(d, fromClip(v.currentTime)));
  const seek = (t) => {
    target = Math.min(isolated ? hi - 0.02 : d, Math.max(lo, t));
    v.currentTime = toClip(target);
    update();
  };
  function update() {
    if (destroy) return;
    if (!v.paused && v.readyState >= 2)
      for (let [a, b] of info.skips)
        if (v.currentTime >= a && v.currentTime < b - 0.001) v.currentTime = b;
    let t = time();
    if (isolated && t >= hi - 0.012 && !v.paused) {
      v.pause();
      seek(lo + 0.012);
      return;
    }
    if (isolated) t = Math.max(lo, Math.min(hi - 0.01, t));
    bar.value = t;
    bar.style.setProperty("--pos", ((t - lo) / (hi - lo)) * 100 + "%");
    $(".playtime").textContent = clock(t);
    if (state.checking) {
      state.rollTime = t;
    } else if (!raw) {
      let i = sectionAt(t, info.bounds),
        j = cut()[i],
        local = Math.max(0, t - info.bounds[i]),
        kind = opt(i, j)[3];
      const variant = i === 0 && state.step >= 5 ? state.trial : -1;
      let key =
        i +
        ":" +
        j +
        ":" +
        (local < 3.2 ? "opening" : "body") +
        ":" +
        (variant >= 4 ? local < variant - 3 : variant >= 2 ? local < 3.25 : "");
      if (key !== prev) {
        graphics.innerHTML = trialEffect(variant, i, j, local, true);
        graphics.append(subtitle);
        prev = key;
        setAnimation = animateSelection(graphics);
        screen.classList.toggle("warm-trial", variant === 1);
        screen.classList.toggle("blue-trial", variant === 0);
        if ($("#chapters")) $("#chapters").innerHTML = chapters(i);
        if (state.step === 4) {
          if (!isolated) syncReviewPart(i);
          if ($("#target-section")) $("#target-section").textContent = sections[i];
          if ($(".current-sound")) $(".current-sound").dataset.a = "sounds:" + i;
        }
      }
      setAnimation?.(local);
      const customIntro =
        variant >= 0 && variant !== 1 && local < (variant >= 4 ? variant - 3 : 3.2);
      const useFootage = kind === "sequence" && !customIntro;
      if (backing) {
        let srcTime = toClip(t);
        const restored = !info.pristine && mapEdits.some(([a, b]) => srcTime >= a && srcTime < b);
        if (!info.pristine)
          srcTime -= mapEdits.reduce(
            (n, [a, b]) => n + Math.min(Math.max(toClip(t) - a, 0), b - a),
            0,
          );
        const visible = useFootage && !restored;
        backing.classList.toggle("displayed", visible);
        if (visible && Math.abs(backing.currentTime - srcTime) > 0.072 && !backing.seeking)
          backing.currentTime = Math.min(C.publishedDuration - 0.001, Math.max(0, srcTime));
        if ((!visible || v.paused) && !backing.paused) backing.pause();
        if (visible && !v.paused && backing.paused && !backing.ended)
          backing.play().catch(() => {});
      }
      const text = useFootage ? "" : onScreen(i, local, kind, variant, toClip(t), cues);
      if (subtitle.textContent !== text) subtitle.textContent = text;
      subtitle.classList.toggle("on-grid", A && !!graphics.querySelector(".filmcard"));
      subtitle.classList.toggle("on-split", !A && kind === "panel" && local < 3.2);
      if (!v.paused && !v.seeking && lastSound !== i) {
        if (local < 0.36 && !v.muted) playSound(state.sfx[i]);
        lastSound = i;
      }
      if (v.paused && local < 0.05) lastSound = -1;

      const b = graphics.querySelector("video");
      if (b) {
        let x = Number(b.dataset.cue || 0) + Math.max(0, local);
        if (Math.abs(b.currentTime - x) > 0.22) b.currentTime = x;
        if (v.paused && !b.paused) b.pause();
        if (!v.paused && b.paused) b.play().catch(() => {});
      }

      if ($("#stamp")) $("#stamp").textContent = clock(t);
      paint();
    }
  }
  function frame() {
    update();
    if (!v.paused && !destroy) tick = requestAnimationFrame(frame);
  }
  function setPlay() {
    if (destroy) return;
    play.innerHTML = I(v.paused ? "PlayF" : "PauseF", 17);
    play.title = v.paused ? "Play" : "Pause";
    play.setAttribute("aria-label", play.title);
    screen.classList.toggle("playing", !v.paused);
    cancelAnimationFrame(tick);
    frame();
  }
  function toggle() {
    if (v.paused) {
      if (state.step === 4 && state.draft.trim()) {
        flash("Save your comment before playing.");
        return;
      }
      if (state.step === 4) state.pin = null;
      if (state.mode === "draw" && state.paths.length) {
        flash("Save or undo your drawing first.");
        return;
      }
      if (state.mode === "draw") {
        state.mode = "comment";
        refreshNotes();
      }
      if (v.ended || time() >= hi - 0.05) {
        lastSound = -1;
        seek(lo);
      }
      v.play().catch((e) => {
        if (e.name !== "AbortError") flash("This video can’t play here. Try the sample clip.");
      });
    } else v.pause();
  }
  player = {
    time,
    seek,
    toggle,
    pause: () => v.pause(),
    mute: () => {
      v.muted = !v.muted;
      if (v.muted) stopSound();
      mute.title = v.muted ? "Unmute" : "Mute";
      mute.setAttribute("aria-label", mute.title);
      mute.innerHTML = I(v.muted ? "SpeakerSlash" : "SpeakerHigh", 18);
    },
    dispose() {
      stopSound();
      destroy = true;
      cancelAnimationFrame(tick);
      v.pause();
      v.removeAttribute("src");
      v.load();
      backing?.pause();
      graphics.querySelector("video")?.pause();
    },
  };
  bar.oninput = () => {
    if (state.paths.length || state.draft.trim()) {
      bar.value = time();
      flash("Save this feedback first.");
      return;
    }
    v.pause();
    seek(+bar.value);
  };
  screen.onclick = (e) => {
    if (state.step !== 4 || isolated) {
      toggle();
      return;
    }
    if (state.mode === "draw") return;
    v.pause();
    state.activeNote = null;
    const rect = screen.getBoundingClientRect();
    state.pin = {
      x: ((e.clientX - rect.x) * 100) / rect.width,
      y: ((e.clientY - rect.y) * 100) / rect.height,
    };
    paint();
    $("#feedback-field").focus();
  };

  v.onplay = v.onpause = v.onended = setPlay;
  v.onseeked = v.ontimeupdate = update;
  v.onloadedmetadata = () => {
    if (!destroy && (target > 0 || !v.classList.contains("master"))) seek(target);
  };
  if (v.readyState) seek(target);
  else update();
  if (state.step === 4 && !isolated) {
    syncFeedback();
    board();
  }
  if ($("#source-brief")) {
    $("#source-brief").oninput = (e) =>
      (state.followup.searches[state.followup.i].brief = e.target.value);
    $("#source-brief").onkeydown = (e) => {
      if (e.key === "Enter" && !e.isComposing) approveSearch();
    };
  }
  if ($("#copy")) bindScheduler();
  if ($("#hook-text"))
    $("#hook-text").oninput = (e) => {
      const x = state.trial;
      state.schedule.headlines[x] = e.target.value.trim();
      v.pause();
      prev = "";
      seek(0.25);
      $(".trial-card.watching .test-thumb").innerHTML =
        tryThumb(x) + '<span class="view-play">' + I("PlayF", 13) + "</span>";
    };
}

// Layers, navigation and local file preview
function showDrawer(title, body, foot = "", wide = false, isChat = false) {
  drawer?.stop?.();
  stopLine();
  const oldFocus = drawer?.focus || document.activeElement;
  player?.pause();
  stopSound();
  drawer = { focus: oldFocus };
  const overlay = $("#overlay"),
    prev = $(".drawer");
  document.body.classList.add("modal");
  overlay.innerHTML = `<div class="veil ${prev ? "still" : ""}" data-a="close"></div><aside class="drawer ${wide ? "large" : ""} ${prev ? "still" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="drawer-head">${isChat ? face(25) : ""}<h2>${title}</h2>${btn("close", I("X", 20), "icon", "Close")}</div><div class="drawer-body">${body}</div>${foot ? '<div class="drawer-foot">' + foot + "</div>" : ""}</aside>`;
  $("#app").inert = true;
  $(".drawer-head .icon").focus({ preventScroll: true });
}
function closeDrawer() {
  if (!drawer) return;
  finishDrag(false);
  drawer.stop?.();
  stopLine();
  stopSound();
  const focus = drawer.focus;
  drawer = null;
  $("#app").inert = false;
  document.body.classList.remove("modal");
  $("#overlay").innerHTML = "";
  if (focus?.isConnected) focus.focus({ preventScroll: true });
}

function loading(title, detail, done, duration = 740) {
  stopPlayer();
  const x = ++gen;
  $("#app").innerHTML =
    header() +
    `<main class="enter"><section class="center loading" role="status" style="--load:${duration}ms">${face(60)}<h2>${title}</h2><p>${detail}</p><span></span></section></main>`;
  window.scrollTo(0, 0);
  setTimeout(() => {
    if (gen === x) done();
  }, duration);
}
function changeRatio(w) {
  if (w === state.secondary) return;
  state.secondary = w;
  state.share = [true, false];
  state.fix[3] = L && !w;
  render(true);
}
function enable(i) {
  if (i === 3 && (!L || state.wide)) return;
  state.fix[i] = !state.fix[i];
  if (i === 1 && state.fix[1] && !cutTotal()) state.trim = defaultCuts();
  render(true);
}
function toggleChoice(i, j) {
  let arr = state.chosen[i];
  if (arr.includes(j)) arr.splice(arr.indexOf(j), 1);
  else arr.unshift(j);

  render(true);
}
function mode(s) {
  if (state.paths.length && s !== "draw") {
    flash("Save or undo your drawing first.");
    return;
  }
  player.pause();
  state.mode = s;
  state.pin = null;
  state.activeNote = null;
  refreshNotes();
  if (s === "comment") $("#feedback-field").focus();
}

document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-a]");
  if (!b || b.disabled) return;
  const [a, u, v, key, val] = b.dataset.a.split(":"),
    i = +u,
    j = +v;
  if (a === "jumpcut") {
    const target = $(".cut-run");
    if (target) {
      const row = target.closest(".manual-section");
      state.editLine = +row.dataset.line;
      fixDetail(1);
      $(".editing .cut-run").scrollIntoView({ block: "center" });
      $(".editing .cut-run .word").focus({ preventScroll: true });
    }
    return;
  }
  if (a === "editline") {
    state.editLine = state.editLine === i ? -1 : i;
    fixDetail(1);
    $(".editing")?.scrollIntoView({ block: "nearest" });
    return;
  }
  if (a === "phrase") {
    cutPhrase(i, j, +key);
    return;
  }
  if (a === "gap") {
    drawer.gap(i, j);
    return;
  }
  if (a === "gapToggle") {
    drawer.gap();
    return;
  }
  if (a === "compareGap") {
    drawer.pair();
    return;
  }
  if (a === "playLook") {
    drawer.look();
    return;
  }
  if (a === "undoLine") {
    const h = state.history.pop();
    if (h) {
      state.trim = h.trim;
      state.editLine = h.i;
      syncTrim();
    }
    return;
  }
  if (a === "resetLine") {
    saveMask(i, defaultTrim(i));
    return;
  }
  if (a === "hear" || a === "hearRaw") {
    listen(state.editLine, a === "hearRaw");
    return;
  }
  if (a === "fxprompt") {
    editFix(i, b.textContent);
    return;
  }

  if (a === "audition") {
    player?.pause();
    playSound(i, b);
    return;
  }
  if (a === "scout") {
    player?.pause();
    openScout(i);
    return;
  }
  if (a === "sounds") {
    player?.pause();
    soundDrawer(i);
    return;
  }
  if (a === "sfx") {
    state.sfx[i] = j;
    closeDrawer();
    if (state.step === 3) render(true);
    flash(j < 0 ? "Sound removed" : sounds[j][0] + " · " + sections[i]);
    return;
  }
  if (a === "readNotes" || a === "revisit") {
    openFeedback(i);
    return;
  }
  if (a === "seek" || a === "note") {
    if (state.paths.length || state.draft.trim()) {
      flash("Save this comment before switching frames.");
      return;
    }
    player.pause();
    clearDraft();
    const t =
      a === "seek"
        ? (state.checking ? rollTimeline() : timeline()).bounds[i] + 0.01
        : notes()[i].time;
    if (a === "note") state.activeNote = i;
    player.seek(t);
    if (state.step === 4) refreshNotes();
    return;
  }
  if (a === "remove") {
    notes().splice(i, 1);
    state.activeNote = null;
    refreshNotes();
    return;
  }
  if (a === "livePick") {
    swapLive(i, j);
    return;
  }
  if (a === "submitNotes") {
    openFeedback();
    return;
  }
  if (a === "inspect") {
    inspectPart(i);
    return;
  }
  if (a === "inspectNote") {
    inspectNote(i);
    return;
  }
  if (a === "cancelFeedback") {
    cancelFeedback();
    return;
  }
  if (a === "find") {
    startSearch(i);
    return;
  }
  if (a === "propose") {
    stagePick(i, j);
    return;
  }
  if (a === "keepPick") {
    stagePick(i, liveChoice(i));
    return;
  }
  if (a === "undoPick") {
    stagePick(i, null);
    return;
  }
  if (a === "compareMix") {
    state.lastTime = player.time();
    state.activeNote = null;
    state.followup.original = !i;
    render(true);
    return;
  }
  if (a === "pickSource") {
    const q = state.followup.searches[state.followup.i];
    q.source = i;
    q.results = null;
    updateFeedback();
    return;
  }
  if (a === "searchView") {
    state.followup.searches[state.followup.i].view = u;
    updateFeedback();
    return;
  }
  if (a === "approveSearch") {
    approveSearch();
    return;
  }
  if (a === "applySolutions") {
    applyFeedback();
    return;
  }
  if (a === "test") {
    testTrial(i);
    return;
  }
  if (a === "include") {
    includeTrial(i);
    return;
  }
  if (a === "candidate") {
    state.browse.x = i;
    stockDrawer();
    return;
  }
  if (a === "steer") {
    steerPage("where");
    return;
  }
  if (a === "similar") {
    steerPage("similar");
    return;
  }
  if (a === "pool") {
    steerPage("how", i);
    return;
  }
  if (a === "how") {
    steerPage("how");
    return;
  }
  if (a === "idea") {
    const field = $("#steer-form input");
    field.value = shotSources[state.browse.source].ideas[i];
    $$(".filterchips button").forEach((el) => el.classList.toggle("active", el === b));
    field.focus();
    return;
  }
  if (a === "runSearch") {
    findStock($("#steer-form input").value);
    return;
  }
  if (a === "ref") {
    reference(i);
    return;
  }
  if (a === "library") {
    dna(i, true);
    return;
  }
  if (a === "cue") {
    drawer.cue(i);
    return;
  }
  if (a === "pace") {
    pacing(i === 1);
    return;
  }
  if (a === "hearpace") {
    drawer.hear(i, j);
    return;
  }
  if (a === "useasset") {
    useAsset();
    return;
  }

  if (a === "step") {
    if (state.checking && i === 1) {
      go(1);
      return;
    }

    if (state.step === 4 && i !== 4 && (state.paths.length || state.draft.trim())) saveNote();
    if (!state.loaded && i > 0) {
      flash("Choose a file to load the demo clip.");
      return;
    }
    ++gen;
    if (state.followup && i === 4) {
      cancelFeedback();
      return;
    }
    if (i !== state.step || !$("main section:not(.loading)")) go(i);
    return;
  }
  if (a === "dna") {
    closeAccount();
    $(".account summary")?.focus();
    dna();
    return;
  }
  if (a === "preview") {
    previewClip();
    return;
  }
  if (a === "close") closeDrawer();
  if (["sample", "restart", "removeclip"].includes(a)) {
    if (!state.clip.raw) URL.revokeObjectURL(state.clip.url);
    reset(sample, a === "restart" ? L : state.secondary);
    state.loaded = a === "sample";
    render();
  }
  if (a === "ratio") changeRatio(!!i);
  if (a === "analyze")
    loading("Reading your footage", "Checking sentence gaps, color and framing…", () => go(1));
  if (state.checking && ["details", "enable", "fix"].includes(a)) state.rollTime = player.time();
  if (a === "fix") enable(i);
  if (a === "details") {
    state.editLine = -1;
    fixDetail(i);
  }
  if (a === "enable") {
    enable(i);
    fixDetail(i);
  }
  if (a === "approve") {
    showRoll(!!appliedFixes());
  }
  if (a === "rollMode") {
    switchRoll(!!i);
    return;
  }
  if (a === "toRoll") {
    if (state.step === 4 && (state.paths.length || state.draft.trim())) saveNote();
    clearDraft();
    state.trial = -1;
    state.followup = null;
    showRoll(!!appliedFixes());
    return;
  }
  if (a === "plan" || a === "instant") {
    state.viaPlan = a === "plan";
    const match = formats[state.fmt];
    if (state.viaPlan) {
      if (state.section < 0) state.section = 0;
      loading(
        "Creating your storyboard",
        "Finding visuals and sound effects for each section…",
        () => go(3),
        1150,
      );
    } else {
      // Keep intentional picks on a return visit. Fill only empty sections.
      state.chosen.forEach((picks, i) => {
        if (!picks.length) picks.push(match.defaults[i]);
      });
      loading("Building your video", match.name + " · Creative DNA", () => go(4), 1050);
    }
    return;
  }
  if (a === "build" && completePlan()) {
    state.viaPlan = true;
    loading("Building your video", "Applying your storyboard to the A-roll…", () => go(4));
    return;
  }
  if (a === "sections" || a === "captions") {
    openPicker(b, a === "captions");
    return;
  }
  if (a === "section") {
    focusSection(i);
    return;
  }
  if (a === "jump") {
    closeDrawer();
    focusSection(i);
  }
  if (a === "choose") toggleChoice(i, j);
  if (a === "chat") {
    player?.pause();
    showChat(i, j);
  }
  if (a === "swap") swap(i, j, key, +val);

  if (a === "play") player?.toggle();
  if (a === "mute") player?.mute();
  if (a === "comment" || a === "draw") mode(a);
  if (a === "undo") {
    state.paths.pop();
    paint();
    b.disabled = !state.paths.length;
    $("#feedback-form .send").disabled = !state.paths.length && !state.draft.trim();
  }
  if (a === "sendType") {
    state.schedule[u] = !state.schedule[u];
    state.lastTime = 0;
    render(true);
  }
  if (a === "resetCopy") {
    delete state.schedule.overrides[state.trial];
    state.lastTime = player.time();
    render(true);
  }
  if (a === "editSchedule") {
    state.done = false;
    state.lastTime = 0;
    render();
  }
  if (a === "channel") {
    state.share[i] = !state.share[i];
    state.lastTime = player.time();
    render(true);
  }
  if (a === "publish") confirmSchedule();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && dragging) {
    finishDrag(false);
    return;
  }
  if (e.key === "Escape" && drawer) {
    e.stopImmediatePropagation();
    closeDrawer();
    return;
  }
  if (e.key === "Escape" && state.followup) {
    cancelFeedback();
    return;
  }
  if (e.key === "Tab" && drawer) {
    const list = $$(
      '.drawer button:not(:disabled):not([tabindex="-1"]),.drawer [role=button],.drawer input,.drawer textarea,.drawer video[controls],.drawer a',
    );
    if (e.shiftKey && document.activeElement === list[0]) {
      e.preventDefault();
      list.at(-1).focus();
    } else if (!e.shiftKey && document.activeElement === list.at(-1)) {
      e.preventDefault();
      list[0].focus();
    }
  }
  if (
    !drawer &&
    e.code === "Space" &&
    player &&
    !e.target.closest("input,textarea,button,video,summary")
  ) {
    e.preventDefault();
    player.toggle();
  }
});
window.ondragover = (e) => {
  e.preventDefault();
  if (state.step === 0 && !drawer) $("#drop")?.classList.add("drag");
};
window.ondragleave = (e) => {
  if (!e.relatedTarget) $("#drop")?.classList.remove("drag");
};
window.ondrop = (e) => {
  e.preventDefault();
  if (state.step === 0 && !drawer) $('[data-a="sample"]')?.click();
};

reset();
render();
