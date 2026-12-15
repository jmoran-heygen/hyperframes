// Separate entry page for planning experiments. Only the planner and navigation change.
const layouts = new Map();
window.addDesign = (id, title, summary, view, css) => {
  const sheet = document.createElement("style");
  sheet.textContent = css;
  document.head.append(sheet);
  layouts.set(id, { id, title, summary, view });
};
const labState = { id: 0, section: -1, focus: 0, open: false };
function labLabel(i, j) {
  const o = opt(i, j);
  if (o[3] !== "feed") return o[0];
  if (webShot(brollId(i, j))) return webShot(brollId(i, j)).title;
  return footageBank[brollId(i, j)][3] ? "Alt angle" : "B-roll";
}
function sectionTools(i) {
  const selected = state.chosen[i],
    miss = state.chosen.findIndex((a) => !a.length);
  const last = i === sections.length - 1;
  const next =
    last || labState.id === 7
      ? miss < 0
        ? primary("build", "Build the video")
        : primary("section:" + miss, "Choose for " + sections[miss], miss === i)
      : primary("section:" + (i + 1), "Next", !selected.length);
  return {
    i,
    name: sections[i],
    range: range(i),
    total: sections.length,
    selected,
    focus: labState.focus,
    open: labState.open,
    picker: sectionPicker(i),
    clean: cleanPlayer(i),
    face: face(29),
    label: (j) => labLabel(i, j),
    art: (j) => preview(i, j),
    chat: (j) =>
      btn("chat:" + i + ":" + j, I("ChatCircleDots", 18), "lab-chat", "Refine " + labLabel(i, j)),
    mark: (j) => mark(selected.includes(j), true),
    source: (j) => '<span class="lab-source">' + source(i, j) + "</span>",
    back: btn(
      i ? "section:" + (i - 1) : "toRoll",
      I("ArrowLeft", 16) + (i ? "Previous" : "Back to A-roll"),
      "back",
    ),
    next,
    sfx: scoutControls(i),
    row: sectionTools,
  };
}
const originalHeader = header;
const originalRender = render;
const labelNumber = (n) => String(n).padStart(2, "0");
function labNav() {
  const id = labState.id,
    here = layouts.get(id);
  const name = '<div class="brand">' + pic("hf.svg") + "<span>HyperFrames</span></div>";
  if (!here)
    return '<header class="lab-bar">' + name + '<span class="lab-count">8 layouts</span></header>';
  return `<header class="lab-bar">${name}
 <div class="lab-browse">${btn("layout:" + (id === 1 ? 8 : id - 1), I("ArrowLeft", 17), "lab-arrow", "Previous layout")}
 ${btn("layout:0", "<span>" + labelNumber(id) + "</span>" + here.title, "lab-name", "Compare all layouts")}
 ${btn("layout:" + (id === 8 ? 1 : id + 1), I("ArrowRightB", 17), "lab-arrow", "Next layout")}</div>
 ${btn("layout:0", "<i></i>All layouts", "lab-all")}
 </header>`;
}
function shownDesign(d) {
  const view = sectionTools(state.section);
  return `<section class="lab lab${d.id}">${d.view(view)}</section>`;
}
function gallery() {
  const app = $("#app");
  stopPlayer();
  applyLook();
  app.className = "lab-home";
  app.innerHTML =
    labNav() +
    `<main><div class="lab-menu"><div class="lab-intro"><h1>Plan your cut</h1>
 <p>Try the same section eight ways. Your picks carry over.</p></div>
 <div class="lab-grid">${[...layouts.values()]
   .map(
     (d) => `<article>
 <div class="lab-window" inert aria-hidden="true"><div class="lab-mini">${shownDesign(d)}</div></div>
 <div class="lab-desc"><h3><span>${labelNumber(d.id)}</span>${d.title}</h3><p>${d.summary}</p></div>
 ${btn("layout:" + d.id, "", "open-lab", "Open " + d.title)}</article>`,
   )
   .join("")}</div></div></main>`;
  resizeLab();
  window.scrollTo(0, 0);
}
function resizeLab() {
  if (!$(".lab-window")) return;
  const rect = $(".lab-window").getBoundingClientRect();
  const h = Math.max(624, Math.min(855, innerHeight - 75));
  const scale = Math.min((rect.width - 10) / 1180, (rect.height - 6) / h);
  $("#app").style.setProperty("--scale-lab", scale);
}
window.addEventListener("resize", resizeLab);
window.header = () =>
  state.step === 3
    ? labNav()
    : originalHeader().replace(
        "</header>",
        btn("layout:0", "All layouts", "lab-all") + "</header>",
      );
window.plan = () => {
  if (labState.section !== state.section) {
    labState.section = state.section;
    labState.focus = labState.id === 4 ? 0 : (state.chosen[state.section][0] ?? 0);
    labState.open = false;
  }
  return shownDesign(layouts.get(labState.id));
};
window.render = (soft = false) => {
  if (state.step === 3 && !labState.id) {
    gallery();
    return;
  }
  originalRender(soft);
};
function showDesign(id, save = true) {
  closePicker?.();
  ++gen;
  labState.id = layouts.has(id) ? id : 0;
  labState.section = -1;
  labState.open = false;
  labState.focus = labState.id === 4 ? 0 : (state.chosen[state.section][0] ?? 0);
  if (save && location.hash !== "#" + labState.id) {
    try {
      history.pushState(null, "", "#" + labState.id);
    } catch {
      location.hash = String(labState.id);
    }
  }
  state.viaPlan = true;
  go(3);
}
window.addEventListener("hashchange", () => showDesign(+location.hash.slice(1), false));
document.addEventListener("click", (e) => {
  const menu = $(".cv-context[open]");
  if (menu && !menu.contains(e.target)) menu.open = false;
  const trigger = e.target.closest("[data-a]");
  if (!trigger || trigger.disabled || drawer) return;
  const [action, a, b] = trigger.dataset.a.split(":"),
    j = Number(a),
    i = state.section;
  if (action === "layout") {
    showDesign(j);
    return;
  }
  if (!labState.id || state.step !== 3) return;
  switch (action) {
    case "rowlike":
      state.section = j;
      toggleChoice(j, +b);
      break;
    case "like":
      toggleChoice(i, j);
      break;
    case "focuspick":
      labState.open = false;
      labState.focus = j;
      render(true);
      break;
    case "unfold":
      labState.open = !labState.open;
      render(true);
      break;
    case "keep":
    case "pass": {
      const change = state.chosen[i].includes(j) !== (action === "keep");
      labState.open = j === 3;
      labState.focus = (j + 1) % 4;
      if (change) toggleChoice(i, j);
      else render(true);
      break;
    }
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "lab-compose") return;
  e.preventDefault();
  const q = e.target.querySelector("input").value.trim();
  if (!q) return;
  const i = state.section,
    j = labState.focus;
  player?.pause();
  if (opt(i, j)[3] === "feed") {
    openStock(i, j);
    findStock(q);
  } else sendChat(i, j, q);
});
document.addEventListener("keydown", (e) => {
  if (
    e.target.closest(".drawer") ||
    e.defaultPrevented ||
    closePicker ||
    e.target.closest("input,select,textarea,[contenteditable]") ||
    e.altKey ||
    e.metaKey ||
    e.ctrlKey ||
    drawer ||
    state.step !== 3
  )
    return;
  if (/^[1-8]$/.test(e.key)) showDesign(+e.key);
  if (e.key === "Escape" && labState.id && !e.target.closest(".drawer,.backdrop")) showDesign(0);
});
window.startLayoutLab = () => {
  state.loaded = true;
  state.viaPlan = true;
  state.section = 1;
  document.title = "Plan your cut · 8 layouts";
  showDesign(+location.hash.slice(1), false);
};
