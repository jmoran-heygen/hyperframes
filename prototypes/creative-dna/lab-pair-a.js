// 1 • Lead with the choice. Keep the source and proposals on one baseline.
addDesign(
  1,
  "Quick picks",
  "Compare four stills with the clean take in one row.",
  (u) => `
  <div class="qp">
    <div class="qp-top">
      <div class="qp-where">${u.picker}<time>${u.range}</time></div>
      <h1>Pick all you like</h1>
    </div>
    <div class="qp-strip">
      <div class="qp-original">
        ${u.clean}
        <div class="qp-label">Cleaned A-roll</div>
      </div>
      <div class="qp-gallery">
        ${[0, 1, 2, 3]
          .map(
            (j) => `
          <div class="qp-option">
            <button type="button" class="lab-tile qp-visual" id="qp-visual-${j}" data-a="like:${j}" aria-label="${esc(u.label(j))}" aria-pressed="${u.selected.includes(j)}">
              ${u.art(j)}${u.mark(j)}${u.source(j)}
            </button>
            <div class="qp-label">
              <label class="qp-name" for="qp-visual-${j}">${esc(u.label(j))}</label>
              ${u.chat(j)}
            </div>
          </div>`,
          )
          .join("")}
      </div>
    </div>
    <div class="qp-foot">
      ${u.sfx}
      <div class="qp-nav">${u.back}${u.next}</div>
    </div>
  </div>`,
  `
.lab1 .qp{
  --space:clamp(14px,1.4vw,21px);
  --separation:clamp(34px,4.1vw,68px);
  width:min(100%,clamp(820px,calc((100svh - 348px)*2.8125 + 112px),1160px));
  margin:auto;
}
.lab1 .qp-top{display:grid;justify-items:center;gap:10px;margin-bottom:clamp(22px,4.1vh,40px)}
.lab1 .qp-top h1{font-size:clamp(36px,5vh,50px);line-height:1.06}
.lab1 .qp-where,.lab1 .qp-label,.lab1 .qp-foot,.lab1 .qp-nav{display:flex;align-items:center}
.lab1 .qp-where{gap:13px;font-size:15px;font-weight:600;line-height:1.2}
.lab1 .qp-where time{color:var(--muted);border-left:1px solid var(--rim);padding-left:13px;font-size:14px;font-variant-numeric:tabular-nums;font-weight:400}
.lab1 .qp-where .section-picker{gap:7px}
.lab1 .qp-where .section-count{font-size:14px}
.lab1 .qp-strip{display:grid;grid-template-columns:calc((100% - var(--separation) - var(--space)*3)/5) minmax(0,1fr);gap:var(--separation);text-align:left}
.lab1 .qp-original{position:relative}
.lab1 .qp-original::after{content:'';position:absolute;right:calc(var(--separation)/-2);top:0;bottom:42px;width:1px;background:var(--line)}
.lab1 .qp .clean-video .play{width:36px;height:36px;top:auto;left:11px;bottom:11px;transform:none;backdrop-filter:blur(7px)}
.lab1 .qp .clean-video time{bottom:15px;right:11px}
.lab1 .qp-gallery{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space)}
.lab1 .qp-visual{width:100%;display:block;border-radius:14px;isolation:isolate;box-shadow:0 0 0 1px var(--line)}
.lab1 .qp-visual:hover{box-shadow:0 0 0 2px #fff8}
.lab1 .qp-visual[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--mint)}
.lab1 .qp-visual .tick{position:absolute;top:11px;right:10px;width:23px;height:23px;box-shadow:0 1px 7px #0003}
.lab1 .qp-visual .tick:not(.on){background:#17151366;border-color:#ffffffd9;backdrop-filter:blur(5px)}
.lab1 .qp-visual:hover .tick:not(.on){background:#171513ba}
.lab1 .qp-label{justify-content:space-between;min-height:30px;margin-top:11px;gap:4px}
.lab1 .qp-original .qp-label{color:var(--muted);font-weight:500}
.lab1 .qp-label,.lab1 .qp-name{font-size:clamp(14px,1.15vw,17px);line-height:1.2;letter-spacing:-.015em}
.lab1 .qp-name{display:flex;align-items:center;cursor:pointer;font-weight:600;min-width:0;text-align:left;justify-content:flex-start;min-height:30px}
.lab1 .qp-name:hover{color:var(--mint)}
.lab1 .qp-label .lab-chat{flex:none}
.lab1 .qp-foot{justify-content:space-between;margin-top:clamp(20px,3.2vh,34px);padding-top:clamp(16px,2.8vh,28px);border-top:1px solid var(--line)}
.lab1 .qp-foot .soundline>svg{display:none}
.lab1 .qp-foot .soundpick{gap:9px;padding:7px 0}
.lab1 .qp-foot .soundpick span{display:none}
.lab1 .qp-foot .soundpick svg:first-of-type{order:-1;width:18px;height:18px}
.lab1 .qp-foot .soundpick:hover{color:var(--mint);background:transparent}
.lab1 .qp-foot .soundpick:hover b{color:inherit}
.lab1 .qp-nav{gap:26px}
.lab1 .qp-nav .primary{min-width:128px}
@media (max-height:750px){
 .lab1 .qp-top{gap:5px;margin-bottom:22px}
 .lab1 .qp-foot{margin-top:17px;padding-top:17px}
}
`,
);

// 2 • Put one playable view alongside four compact print-like proposals.
addDesign(
  2,
  "Contact sheet",
  "Keep the take in view as you choose from a compact grid.",
  (u) => `
  <div class="cs">
    <div class="cs-player">
      ${u.clean}
      <span class="cs-original">Cleaned A-roll</span>
    </div>
    <div class="cs-right">
      <div class="cs-where">${u.picker}<time>${u.range}</time></div>
      <div class="cs-title">
        <h1>Select all you like</h1>
        <span aria-live="polite">${u.selected.length} selected</span>
      </div>
      <div class="cs-options">
        ${[0, 1, 2, 3]
          .map(
            (j) => `
          <div class="lab-tile cs-card ${u.selected.includes(j) ? "cs-picked" : ""}">
            <button type="button" class="cs-like" data-a="like:${j}" aria-pressed="${u.selected.includes(j)}">
              ${u.art(j)}
              <span class="cs-titlebox">${u.mark(j)}<span class="cs-name">${esc(u.label(j))}</span></span>
            </button>
            ${u.source(j)}${u.chat(j)}
          </div>`,
          )
          .join("")}
      </div>
      <div class="cs-bottom">
        ${u.sfx}
        <div class="cs-nav">${u.back}${u.next}</div>
      </div>
    </div>
  </div>`,
  `
.lab2 .cs{
 --screen-h:clamp(448px,min(65vw,75svh),640px);
 --sheet-gap:clamp(12px,1vw,18px);
 --mat:clamp(8px,.7vw,11px);
 --photo-w:calc((var(--screen-h) - 187px - var(--sheet-gap) - 4 * var(--mat)) * .28125);
 width:min(100%,calc(664px + var(--screen-h)*.665));
 margin:auto;
 display:grid;
 grid-template-columns:calc(var(--screen-h)*.5625) minmax(0,1fr);
 gap:clamp(40px,5vw,82px);
 text-align:left;
 align-items:center;
}
.lab2 .cs-player{position:relative}
.lab2 .cs-player .clean-video{border-radius:19px}
.lab2 .cs-player .clean-video::after{content:'';position:absolute;inset:auto 0 0;height:25%;pointer-events:none;background:linear-gradient(transparent,#0a090882)}
.lab2 .cs-player .clean-video .play{top:auto;left:15px;bottom:15px;transform:none;width:42px;height:42px;backdrop-filter:blur(7px);z-index:1}
.lab2 .cs-player .clean-video .play svg{width:20px;height:20px}
.lab2 .cs-player .clean-video time{bottom:23px;right:15px;font-size:14px;z-index:1}
.lab2 .cs-original{position:absolute;bottom:27px;left:67px;line-height:18px;pointer-events:none;color:#fff;font-size:14px;font-weight:600;text-shadow:0 1px 4px #111b}
.lab2 .cs-where,.lab2 .cs-title,.lab2 .cs-bottom,.lab2 .cs-nav{display:flex;align-items:center}
.lab2 .cs-where{gap:12px;font-weight:600;line-height:1.15;font-size:16px}
.lab2 .cs-where .section-count{font-size:14px}
.lab2 .cs-where time{font-size:14px;line-height:1;font-weight:400;color:var(--muted);border-left:1px solid var(--rim);padding-left:12px;font-variant-numeric:tabular-nums}
.lab2 .cs-title{margin:10px 0 24px;justify-content:space-between;align-items:baseline;gap:10px}
.lab2 .cs-title h1{font-size:clamp(32px,4.4vh,43px);line-height:1.1}
.lab2 .cs-title span{font-size:14px;color:var(--muted);font-weight:500}
.lab2 .cs-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--sheet-gap)}
.lab2 .cs-card{position:relative;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line);border-radius:18px;transition:background .15s,box-shadow .15s}
.lab2 .cs-card:hover{background:#ffffff0f;box-shadow:inset 0 0 0 1px #ffffff52}
.lab2 .cs-card.cs-picked{background:#3ce4aa0c;box-shadow:inset 0 0 0 1.7px var(--mint)}
.lab2 .cs-card .cs-like{width:100%;padding:var(--mat);display:grid;grid-template-columns:var(--photo-w) minmax(0,1fr);gap:calc(var(--mat) * 1.8);border-radius:inherit;text-align:left}
.lab2 .cs-card .scene{border-radius:10px}
.lab2 .cs-titlebox{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:12px;padding:6px 9px 40px 0}
.lab2 .cs-titlebox .tick{width:21px;height:21px}
.lab2 .cs-titlebox .tick:not(.on){border-color:#ffffff52}
.lab2 .cs-card:hover .tick:not(.on){border-color:#ffffffb2}
.lab2 .cs-name{font-size:clamp(16px,1.25vw,19px);font-weight:650;letter-spacing:-.02em;line-height:1.1;text-wrap:balance}
.lab2 .cs-card .lab-chat{position:absolute;left:calc(var(--photo-w) + 2.8 * var(--mat) - 6px);bottom:calc(var(--mat) * 1.7);display:flex;gap:6px;width:auto;min-width:30px;min-height:30px;padding:0 7px;background:none;color:var(--muted);border:none;border-radius:8px}
.lab2 .cs-card .lab-chat:after{content:'Adjust';font-size:14px;font-weight:500}
.lab2 .cs-card .lab-chat:hover,.lab2 .cs-card .lab-chat:focus-visible{background:#ffffff0d;color:var(--mint)}
.lab2 .cs-card .lab-source{left:calc(var(--mat) + 6px);bottom:calc(var(--mat) + 6px);font-size:11px;white-space:nowrap;pointer-events:none}
.lab2 .cs-bottom{justify-content:space-between;gap:12px;margin-top:26px}
.lab2 .cs-nav{gap:21px}
.lab2 .cs-nav .primary{min-width:118px}
.lab2 .cs-bottom .soundline>svg{display:none}
.lab2 .cs-bottom .soundpick>span{display:none}
.lab2 .cs-bottom .soundpick{padding:8px 0}
.lab2 .cs-bottom .soundpick svg:first-of-type{order:-1;width:18px;height:18px}
.lab2 .cs-bottom .soundpick:hover{background:transparent}
.lab2 .cs-bottom .soundpick:hover b{color:var(--mint)}
@media (max-width:1090px) {
 .lab2 .cs{--screen-h:min(50vw,75svh);gap:34px}
}
@media (max-height:750px) {
 .lab2 .cs-title{margin-top:7px;margin-bottom:19px}
 .lab2 .cs-bottom{margin-top:20px}
}
`,
);
