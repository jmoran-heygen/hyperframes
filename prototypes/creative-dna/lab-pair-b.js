/* The preview and the saved set are independent. */
addDesign(
  3,
  "Side by side",
  "Compare each idea with the A-roll and check every option you like.",
  (u) => {
    const j = u.focus;
    return `<div class="b-compare">
   <div class="b-head">
    <h1>Plan your cut</h1>
    <div class="b-time">${u.picker}<span>${u.range}</span></div>
   </div>
   <div class="b-compare-grid">
     <div class="b-label b-raw-title">Cleaned A-roll</div>
     <div class="b-label b-look-title"><strong>${u.label(j)}</strong>${u.chat(j)}</div>
     <div class="b-label b-choices-title"><strong>Select all you like</strong><small aria-live="polite">${u.selected.length} selected</small></div>
     ${u.clean}
     <button type="button" class="lab-tile b-preview" data-a="like:${j}" aria-label="${u.selected.includes(j) ? "Deselect" : "Select"} ${u.label(j)}" aria-pressed="${u.selected.includes(j)}">${u.art(j)}${u.source(j)}</button>
     <div class="b-menu">
       ${[0, 1, 2, 3]
         .map(
           (k) => `<div class="b-choice${k === j ? " b-here" : ""}">
         <button type="button" class="b-view" data-a="focuspick:${k}" aria-label="Compare ${u.label(k)}" aria-pressed="${k === j}"><span class="b-mini">${u.art(k)}</span><span>${u.label(k)}</span></button>
         <button type="button" class="b-save" data-a="like:${k}" aria-pressed="${u.selected.includes(k)}" aria-label="${u.selected.includes(k) ? "Deselect" : "Select"} ${u.label(k)}">${u.mark(k)}</button>
       </div>`,
         )
         .join("")}
     </div>
   </div>
   <div class="b-base">${u.sfx}<div class="b-go">${u.back}${u.next}</div></div>
 </div>`;
  },
  `
.lab3 .b-compare{--bh:clamp(336px,min(100svh - 306px,46vw),548px);--bw:calc(var(--bh)*.5625);--rail:clamp(268px,24vw,337px);--air:clamp(20px,2vw,35px);width:min(100%,calc(2 * var(--bw) + var(--rail) + var(--air) + 18px));margin:auto;text-align:left}
.lab3 .b-head,.lab3 .b-label,.lab3 .b-base,.lab3 .b-go,.lab3 .b-time,.lab3 .b-choice,.lab3 .b-view{display:flex;align-items:center}
.lab3 .b-head,.lab3 .b-label,.lab3 .b-base,.lab3 .b-choice{justify-content:space-between}
.lab3 .b-head{margin-bottom:clamp(12px,2vh,22px)}
.lab3 .b-head h1{font-size:clamp(31px,4.3svh,40px)}
.lab3 .b-time{gap:14px;font-size:16px;font-weight:600}
.lab3 .b-time>span{font-size:14px;font-weight:500;font-variant-numeric:tabular-nums;color:var(--muted)}
.lab3 .b-compare-grid{display:grid;grid-template-columns:var(--bw) var(--bw) minmax(0,1fr);grid-template-rows:30px var(--bh);gap:10px 18px;align-items:center}
.lab3 .b-compare-grid>.scene,.lab3 .b-preview,.lab3 .b-preview>.scene{width:100%;height:auto;aspect-ratio:9/16;margin:0;display:block}
.lab3 .b-preview{border-radius:13px}
.lab3 .b-compare-grid .clean-video .play{top:auto;left:11px;bottom:11px;transform:none}
.lab3 .b-preview:hover{box-shadow:0 0 0 2px var(--rim)}
.lab3 .b-label{font-size:17px;gap:12px;height:30px;letter-spacing:-.017em}
.lab3 .b-raw-title{color:var(--muted);font-size:16px;font-weight:500}
.lab3 .b-choices-title small{font-weight:500;color:var(--muted);letter-spacing:0;font-size:13px}
.lab3 .b-menu,.lab3 .b-choices-title{margin-left:calc(var(--air) - 18px)}
.lab3 .b-menu{align-self:stretch;display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:6px}
.lab3 .b-choice{border-radius:13px;min-height:0;border:1px solid transparent;transition:background .16s;gap:8px}
.lab3 .b-choice:not(.b-here):hover{background:#ffffff07}
.lab3 .b-choice.b-here{background:#ffffff0c;border-color:#ffffff23}
.lab3 .b-view{height:100%;flex:1;min-width:0;text-align:left;padding:7px 0 7px 8px;justify-content:flex-start;font-size:16px;gap:15px;line-height:1.12;border-radius:13px}
.lab3 .b-view .b-mini{display:block;height:100%;aspect-ratio:9/16;flex:none;position:relative;pointer-events:none}
.lab3 .b-view .b-mini .scene{border-radius:7px;width:100%;height:100%;position:absolute;inset:0}
.lab3 .b-save{width:45px;min-height:44px;border-radius:22px;margin-right:4px}
.lab3 .b-save:hover .tick{border-color:var(--mint)}
.lab3 .b-save .tick{height:23px;width:23px}
.lab3 .b-base{margin-top:clamp(18px,3vh,31px);padding-top:clamp(15px,2.3vh,25px);border-top:1px solid var(--line)}
.lab3 .b-go{gap:24px}
.lab3 .b-go .primary{min-width:118px}
@media(max-height:765px){.lab3 .b-compare{--bh:clamp(310px,100svh - 285px,480px)}.lab3 .b-head{margin-bottom:10px}.lab3 .b-base{padding-top:14px;margin-top:16px}}
`,
);

/* A decision at a time. The thumbnails let the user revisit any idea at any point. */
addDesign(
  4,
  "One at a time",
  "Keep or pass on each idea, then revisit the shortlist before moving on.",
  (u) => {
    const j = u.focus;
    const heart = `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.2 21.03C7.17 17.54 2 13.5 2 8.19A5.5 5.5 0 0 1 12 5.02a5.5 5.5 0 0 1 10 3.17c0 5.31-5.17 9.35-9.2 12.84a1.15 1.15 0 0 1-1.6 0Z"/></svg>`;
    const pass = `<svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4 4 16"/></svg>`;
    const picker = (k) =>
      `<button type="button" class="b-revisit${!u.open && k === j ? " is-peeking" : ""}" data-a="focuspick:${k}" aria-label="Revisit ${u.label(k)}${u.selected.includes(k) ? ", kept" : ""}">${u.art(k)}${u.selected.includes(k) ? "<span>" + heart + "</span>" : ""}</button>`;
    return `<div class="b-deck">
   <div class="b-heading"><div class="b-timing">${u.picker}<span>${u.range}</span></div><div class="b-steps">${u.back}${u.next}</div></div>
   <div class="b-stage">
    <div class="b-origin">${u.clean}<span>Cleaned A-roll</span></div>
    <div class="b-stack${u.open ? " is-over" : ""}">
    ${
      u.open
        ? `<div class="b-finished">${[0, 1, 2, 3].map((k) => `<button type="button" class="lab-tile b-final-tile" data-a="like:${k}" aria-label="${u.selected.includes(k) ? "Remove" : "Keep"} ${u.label(k)}" aria-pressed="${u.selected.includes(k)}">${u.art(k)}${u.source(k)}${u.mark(k)}</button>`).join("")}</div>`
        : `<div class="lab-tile b-current">${u.art(j)}${u.source(j)}</div>`
    }
    </div>
    <div class="b-decision">
      ${
        u.open
          ? `<h2>${u.selected.length ? u.selected.length + (u.selected.length === 1 ? " look kept" : " looks kept") : "Pick a favorite"}</h2><p>${u.selected.length ? "Change your picks or continue." : "Choose at least one look to continue."}</p>`
          : `<span class="b-kicker">Keep this look?</span><div class="b-current-name"><h2>${u.label(j)}</h2>${u.chat(j)}</div>
       <div class="b-vote"><button type="button" class="b-pass" data-a="pass:${j}">${pass}Pass</button><button type="button" class="b-keep" data-a="keep:${j}">${heart}Keep</button></div>`
      }
      ${u.open ? '<button type="button" class="b-restart" data-a="focuspick:0">Review again</button>' : `<div class="b-reel">${[0, 1, 2, 3].map(picker).join("")}</div>`}
      ${u.sfx}
    </div>
   </div>
 </div>`;
  },
  `
.lab4 .b-deck{--bh:clamp(355px,min(100svh - 259px,51vw),558px);--bw:calc(var(--bh)*.5625);--bgap:clamp(48px,6vw,99px);--bx:clamp(248px,21vw,310px);width:min(100%,calc(1.55 * var(--bw) + var(--bx) + 2 * var(--bgap)));margin:auto;text-align:left}
.lab4 .b-heading,.lab4 .b-steps,.lab4 .b-timing,.lab4 .b-current-name,.lab4 .b-vote{display:flex;align-items:center}
.lab4 .b-heading{justify-content:space-between;padding-bottom:clamp(17px,2.6vh,28px);border-bottom:1px solid var(--line);margin-bottom:clamp(31px,5vh,57px)}
.lab4 .b-steps{gap:24px}
.lab4 .b-steps .primary{min-width:114px}
.lab4 .b-timing{gap:17px;font-size:22px;font-weight:600;letter-spacing:-.02em}
.lab4 .b-timing .section-picker{gap:8px}
.lab4 .b-timing .section-count{font-size:14px}
.lab4 .b-timing>span{font-weight:500;letter-spacing:.005em;font-size:15px;font-variant-numeric:tabular-nums;color:var(--muted)}
.lab4 .b-stage{display:grid;grid-template-columns:calc(.55 * var(--bw)) var(--bw) minmax(0,1fr);gap:var(--bgap);align-items:center}
.lab4 .b-origin{display:grid;gap:12px;text-align:center;color:var(--muted);font-size:14px;font-weight:500}
.lab4 .b-origin .clean-video{aspect-ratio:9/16;height:auto;width:100%}
.lab4 .b-origin time{font-size:11px}
.lab4 .b-origin .clean-video .play{top:auto;left:7px;bottom:7px;transform:none;width:29px;height:29px}
.lab4 .b-restart{margin:21px 0 26px;color:var(--mint);font-size:15px;font-weight:600}
.lab4 .b-restart:hover{text-decoration:underline}
.lab4 .b-origin .asset-badge{display:none}
.lab4 .b-stack{position:relative;isolation:isolate;aspect-ratio:9/16}
.lab4 .b-stack:not(.is-over):before,.lab4 .b-stack:not(.is-over):after{position:absolute;content:"";border-radius:17px;inset:3px 0;background:#363330;border:1px solid #ffffff18;z-index:-1;transform:translateX(7px) rotate(3.5deg);box-shadow:0 4px 15px #0c0b0924}
.lab4 .b-stack:not(.is-over):before{transform:translateX(15px) rotate(7deg);background:#2d2b28;z-index:-2}
.lab4 .b-current>.scene{width:100%;height:auto;aspect-ratio:9/16;border-radius:17px;box-shadow:0 15px 30px -12px #140f0c7d}
.lab4 .b-current-name{justify-content:space-between;gap:8px}
.lab4 .b-decision h2{font-size:clamp(30px,2.55vw,39px);line-height:1.08;letter-spacing:-.035em}
.lab4 .b-decision p{font-size:15px;margin-top:12px}
.lab4 .b-kicker{display:block;margin-bottom:9px;color:var(--muted);font-weight:500;font-size:16px}
.lab4 .b-vote{gap:10px;margin-top:25px}
.lab4 .b-vote button{height:47px;flex:1;font-size:16px;border-radius:30px}
.lab4 .b-pass{background:#ffffff08;border:1px solid var(--rim)}
.lab4 .b-pass:hover{background:#ffffff15}
.lab4 .b-keep{background:var(--mint);color:#102e22}
.lab4 .b-keep:hover{background:#76efc4;color:#102e22}
.lab4 .b-reel{margin:clamp(23px,4.2vh,42px) 0 23px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.lab4 .b-revisit{position:relative;display:block;width:100%;box-shadow:0 0 0 1px #ffffff12;border-radius:8px}
.lab4 .b-revisit>.scene{border-radius:8px}
.lab4 .b-revisit:not(.is-peeking):not(:hover){opacity:.72}
.lab4 .b-revisit.is-peeking{outline:2px solid #efeee9;outline-offset:2px}
.lab4 .b-revisit>span{position:absolute;background:var(--mint);color:#102e22;right:-4px;top:-5px;border-radius:50%;width:20px;height:20px;display:grid;place-items:center;box-shadow:0 2px 4px #0003}
.lab4 .b-revisit>span svg{width:12px;height:12px}
.lab4 .b-decision .soundline{padding-top:19px;border-top:1px solid var(--line)}
.lab4 .b-finished{display:grid;width:100%;grid-template-columns:1fr 1fr;gap:12px;padding-top:3px}
.lab4 .b-final-tile{display:block;width:100%;border-radius:12px;position:relative}
.lab4 .b-final-tile[aria-pressed=true]{box-shadow:0 0 0 2px var(--mint)}
.lab4 .b-final-tile .tick{position:absolute;right:6px;top:6px}
.lab4 .b-final-tile .tick:not(.on){background:#0007;border-color:white}
.lab4 .b-final-tile .lab-source{font-size:11px}
`,
);
