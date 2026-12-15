// All six sections stay visible. Each row chooses independently.
addDesign(
  7,
  "Whole cut",
  "Choose visuals across the whole video without going section by section.",
  (u) => {
    const rows = Array.from({ length: u.total }, (_, i) => u.row(i));
    return `<div class="wc">
  <div class="wc-monitor">
   <div class="wc-line"><b>Cleaned A-roll</b>${u.picker}</div>
   ${u.clean}
  </div>
  <div class="wc-sheet">
   <div class="wc-line"><h1>Plan your cut</h1><span>Select all you like</span></div>
   <div class="wc-table">
   ${rows
     .map((r, i) => {
       const j = r.selected[0] ?? 0;
       return `<div class="wc-row ${i === u.i ? "wc-here" : ""}">
      <button type="button" class="wc-name" data-a="section:${i}" aria-current="${i === u.i ? "step" : "false"}">
        <b>${r.name}</b><time>${r.range}</time>
      </button>
      <div class="wc-cells">${[0, 1, 2, 3].map((k) => `<button type="button" class="lab-tile wc-cell" data-a="rowlike:${i}:${k}" title="${esc(r.label(k))}" aria-label="${r.name} · ${esc(r.label(k))}" aria-pressed="${r.selected.includes(k)}">${r.art(k)}${r.selected.includes(k) ? r.mark(k) : ""}${r.source(k)}</button>`).join("")}</div>
      <div class="wc-picked">
       <span>${r.selected.length ? esc(r.label(j)) : "Choose a visual"}${r.selected.length > 1 ? ` <b>+${r.selected.length - 1}</b>` : ""}</span>
       ${r.chat(j)}
      </div>
    </div>`;
     })
     .join("")}
   </div>
  </div>
  <div class="wc-foot">${u.sfx}<div>${u.back}${u.next}</div></div>
 </div>`;
  },
  `
.lab7 .wc{
 --h:clamp(385px,min(calc(100svh - 252px),49vw),620px);
 --rail:calc(var(--h)*.5625);
 --thumb:calc((var(--h)/6 - 16px)*.5625);
 width:min(100%,calc(var(--rail) + 715px));margin:auto;
 display:grid;grid-template-columns:var(--rail) minmax(0,1fr);column-gap:clamp(38px,4.3vw,68px);text-align:left
}
.lab7 .wc-line,.lab7 .wc-picked,.lab7 .wc-foot,.lab7 .wc-foot>div:last-child,.lab7 .wc-cells{display:flex;align-items:center}
.lab7 .wc-line,.lab7 .wc-picked,.lab7 .wc-foot,.lab7 .wc-cells{justify-content:space-between}
.lab7 .wc-line{height:37px;margin-bottom:19px;gap:8px;font-size:15px}
.lab7 .wc-line h1{font-size:clamp(30px,3.9svh,38px)}
.lab7 .wc-line>span{font-weight:500;color:var(--muted)}
.lab7 .wc-line .section-picker{font-size:14px;gap:5px;white-space:nowrap}
.lab7 .wc-monitor .clean-video .play{top:auto;left:14px;bottom:14px;transform:none;width:41px;height:41px}
.lab7 .wc-monitor .clean-video time{bottom:20px;right:14px}
.lab7 .wc-table{display:grid;height:var(--h);grid-template-rows:repeat(6,minmax(0,1fr));border-block:1px solid var(--line)}
.lab7 .wc-row{display:grid;align-items:center;grid-template-columns:.75fr 1.8fr 1.38fr;gap:clamp(18px,2.15vw,34px);padding:0 15px;border-bottom:1px solid var(--line);position:relative}
.lab7 .wc-row:last-child{border-color:transparent}
.lab7 .wc-row:hover{background:#ffffff04}
.lab7 .wc-row.wc-here{background:#3ce4aa0d}
.lab7 .wc-here:before{content:'';position:absolute;left:0;top:16%;bottom:16%;width:3px;border-radius:8px;background:var(--mint)}
.lab7 .wc-name{height:100%;flex-direction:column;align-items:flex-start;gap:5px;text-align:left;white-space:nowrap}
.lab7 .wc-name b{font-size:16px;letter-spacing:-.02em}
.lab7 .wc-name time{font-size:13px;font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums}
.lab7 .wc-here .wc-name b,.lab7 .wc-name:hover b{color:var(--mint)}
.lab7 .wc-cell{width:var(--thumb);display:block;border-radius:6px;position:relative;box-shadow:0 0 0 1px var(--line)}
.lab7 .wc-cell .scene{border-radius:6px}
.lab7 .wc-cell:hover{box-shadow:0 0 0 2px #fff9}
.lab7 .wc-cell[aria-pressed=true]{box-shadow:0 0 0 2px var(--mint)}
.lab7 .wc-cell .tick{position:absolute;top:-4px;right:-4px;width:15px;height:15px;box-shadow:0 0 0 2px var(--bg)}
.lab7 .wc-cell .tick svg{width:11px;height:11px}
.lab7 .wc-cell:hover,.lab7 .wc-cell:focus-visible{z-index:4}
.lab7 .wc-cell .lab-source{left:50%;bottom:calc(100% + 8px);translate:-50% 0;width:max-content;max-width:none;pointer-events:none}
.lab7 .wc-picked{font-size:14px;gap:8px;line-height:1.12;color:var(--muted);font-weight:500}
.lab7 .wc-here .wc-picked{color:var(--ink)}
.lab7 .wc-picked b{font-size:13px;color:var(--mint);margin-left:2px}
.lab7 .wc-picked .lab-chat{flex:none}
.lab7 .wc-foot{grid-column:1/-1;margin-top:24px;gap:16px}
.lab7 .wc-foot>div:last-child{gap:24px}
.lab7 .wc-foot .primary{min-width:118px}
@media (max-width:1080px){
 .lab7 .wc{column-gap:28px}
 .lab7 .wc-row{gap:18px}
 .lab7 .wc-line .section-picker{gap:3px}
}
`,
);

// One full-size canvas, with a switch to the underlying take.
addDesign(
  8,
  "Compare on canvas",
  "Switch between a proposed still and your clean take in the same frame.",
  (u) => {
    const j = u.focus;
    return `<div class="cc">
   <div class="cc-stage">
    <div class="cc-switch">
     <button type="button" ${u.open ? 'data-a="unfold"' : ""} aria-pressed="${!u.open}">Idea</button>
     <button type="button" ${u.open ? "" : 'data-a="unfold"'} aria-pressed="${u.open}">A-roll</button>
    </div>
    <div class="cc-layer">
     <div ${u.open ? "" : "hidden"}>${u.clean}</div>
     <div ${u.open ? "hidden" : ""} class="lab-tile cc-still">${u.art(j)}${u.source(j)}</div>
    </div>
   </div>
   <div class="cc-compose">
    <div class="cc-meta">${u.picker}<time>${u.range}</time></div>
    <div class="cc-title"><h1>${u.open ? "Cleaned A-roll" : esc(u.label(j))}</h1>${u.open ? "" : u.chat(j)}</div>
    <div class="cc-guide">Select all you like <span aria-live="polite">${u.selected.length} selected</span></div>
    <div class="cc-reel">${[0, 1, 2, 3]
      .map(
        (k) => `
     <div class="cc-option">
      <button class="lab-tile cc-frame" type="button" data-a="focuspick:${k}" aria-label="View ${esc(u.label(k))}" aria-pressed="${!u.open && k === j}">${u.art(k)}${u.source(k)}</button>
      <button class="cc-save" type="button" data-a="like:${k}" aria-pressed="${u.selected.includes(k)}">${u.mark(k)}<span>${esc(u.label(k))}</span></button>
     </div>`,
      )
      .join("")}</div>
    <div class="cc-bottom">${u.sfx}<div>${u.back}${u.next}</div></div>
   </div>
  </div>`;
  },
  `
.lab8 .cc{
 --h:clamp(376px,min(100svh - 213px,46vw),590px);
 width:min(100%,calc(var(--h) * .5625 + 747px));margin:auto;display:grid;grid-template-columns:calc(var(--h)*.5625) minmax(0,1fr);gap:clamp(38px,5vw,80px);align-items:center;text-align:left
}
.lab8 .cc-switch,.lab8 .cc-meta,.lab8 .cc-title,.lab8 .cc-bottom,.lab8 .cc-bottom>div:last-child,.lab8 .cc-guide{display:flex;align-items:center}
.lab8 .cc-switch{width:max-content;gap:3px;margin:0 auto 15px;background:#161513;padding:4px;border-radius:30px;box-shadow:0 0 0 1px var(--line)}
.lab8 .cc-switch button{font-size:14px;min-width:88px;padding:7px 13px;border-radius:30px;font-weight:500;color:var(--muted)}
.lab8 .cc-switch button[aria-pressed=true]{color:var(--ink);background:#3a3834;cursor:default}
.lab8 .cc-layer [hidden]{display:none}
.lab8 .cc-layer .scene{border-radius:17px}
.lab8 .cc-layer .clean-video .play{top:auto;bottom:12px;left:12px;transform:none}
.lab8 .cc-layer .clean-video time{bottom:16px;right:12px}
.lab8 .cc-still{position:relative}
.lab8 .cc-meta{font-size:16px;gap:14px;font-weight:600}
.lab8 .cc-meta time{font-size:14px;line-height:1;padding-left:14px;border-left:1px solid var(--rim);font-variant-numeric:tabular-nums;color:var(--muted);font-weight:400}
.lab8 .cc-title{gap:16px;margin:9px 0 clamp(23px,4svh,41px)}
.lab8 .cc-title h1{font-size:clamp(34px,5svh,48px)}
.lab8 .cc-title .lab-chat{width:36px;height:36px}
.lab8 .cc-guide{font-size:17px;line-height:1.2;font-weight:600;justify-content:space-between;margin-bottom:14px}
.lab8 .cc-guide span{font-weight:400;font-size:14px;color:var(--muted)}
.lab8 .cc-reel{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,1.2vw,19px)}
.lab8 .cc-frame{display:block;width:100%;border-radius:13px;box-shadow:0 0 0 1px var(--line)}
.lab8 .cc-frame:hover{box-shadow:0 0 0 2px var(--muted)}
.lab8 .cc-frame[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--mint)}
.lab8 .cc-save{width:100%;justify-content:flex-start;text-align:left;gap:7px;font-size:14px;line-height:1.12;min-height:32px;margin-top:9px;font-weight:500}
.lab8 .cc-save .tick{width:18px;height:18px}
.lab8 .cc-save .tick svg{width:12px;height:12px}
.lab8 .cc-save:hover .tick{border-color:var(--mint)}
.lab8 .cc-save[aria-pressed=true]{color:var(--mint)}
.lab8 .cc-bottom{justify-content:space-between;margin-top:clamp(18px,3.6vh,32px);padding-top:clamp(18px,3vh,28px);border-top:1px solid var(--line)}
.lab8 .cc-bottom>div:last-child{gap:24px}
.lab8 .cc-bottom .primary{min-width:120px}
@media (max-height:780px){
 .lab8 .cc{width:min(100%,915px);gap:48px}
 .lab8 .cc-title{margin:7px 0 20px}
 .lab8 .cc-bottom{margin-top:16px;padding-top:16px}
}
`,
);
