// Two approaches to planning a single section: approve an idea or refine it with Framey.
addDesign(
  5,
  "Start with the pick",
  "Keep one suggestion or open three alternatives for this section.",
  (u) => {
    const more = u.open;
    const active = more ? u.focus : (u.selected[0] ?? u.focus);
    const rest = [0, 1, 2, 3].filter((j) => j !== active);
    const liked = (j) => u.selected.includes(j);
    const reason =
      opt(u.i, active)[3] === "sequence"
        ? [
            "The outlined question puts your take on whiteboards front and center.",
            "Keep your reaction above the board so viewers can follow both.",
            "Show the actual setup while you explain where the board runs.",
            "Let viewers follow your cursor from one side of the board to the other.",
            "Show how the agents connect to one shared board.",
            "End on your face so your final point lands directly.",
          ][u.i]
        : {
            talk: "Keep the focus on you and bring out the key phrase in captions.",
            feed: "A quick cutaway gives viewers a different angle while your voice continues.",
            panel: "Keep both you and the board visible as you explain.",
            poster: "Make the relationship clear in a single diagram.",
          }[opt(u.i, active)[3]];
    const pick = (j) =>
      `<button type="button" class="lab-tile cx-pick${liked(j) ? " chosen" : ""}" data-a="like:${j}" aria-label="${esc(u.label(j))}" aria-pressed="${liked(j)}">${u.art(j)}${u.mark(j)}${u.source(j)}</button>`;
    return `<div class="cx-sheet">
    <div class="cx-proofs">
      <div><div class="cx-cap">Cleaned A-roll</div>${u.clean}</div>
      <div><div class="cx-cap">${active === 0 ? "Suggested edit" : esc(u.label(active))}${u.chat(active)}</div>${pick(active)}</div>
    </div>
    <div class="cx-panel">
      <div class="cx-meta">${u.picker}<span>${u.range}</span></div>
      <div class="cx-main">
        ${
          more
            ? `<h2>Select all you like</h2>
          <div class="cx-more">${rest.map((j) => `<div>${pick(j)}<div class="cx-caption">${esc(u.label(j))}${u.chat(j)}</div></div>`).join("")}</div>
          <button class="cx-collapse" aria-expanded="true" data-a="unfold">${I("ArrowLeft", 14)} Hide alternatives ${u.selected.length > 1 ? "· " + u.selected.length + " selected" : ""}</button>`
            : `<div class="cx-eyebrow">${u.face}${active === 0 ? "Framey’s pick" : "Your pick"}</div>
          <h2>${esc(u.label(active))}</h2>
          <p>${reason}</p>
          <button class="cx-compare" data-a="unfold" aria-expanded="false">
            <span aria-hidden="true">${rest.map((j) => u.art(j)).join("")}</span>
            ${u.selected.length > 1 ? u.selected.length + " selected · Compare" : "See 3 alternatives"}${I("CaretRightB", 14)}
          </button>`
        }
      </div>
      <div class="cx-sound">${u.sfx}</div>
      <div class="cx-nav">${u.back}${u.selected.length ? u.next.replace("Next", "Keep &amp; next") : u.next}</div>
    </div>
  </div>`;
  },
  `
.lab5 .clean-video .play{top:auto;left:13px;bottom:13px;transform:none}
.lab5 .clean-video time{bottom:15px;right:13px}
.lab5 .cx-sheet{--portrait:clamp(209px,min(21.7vw,calc((100svh - 224px)*.5625)),302px);display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(33px,4vw,70px);width:min(100%,calc(2 * var(--portrait) + 470px));align-items:center;margin:auto;text-align:left}
.lab5 .cx-proofs{display:grid;grid-template-columns:repeat(2,var(--portrait));gap:clamp(14px,1.6vw,26px);align-items:start}
.lab5 .cx-cap{height:33px;display:flex;align-items:center;justify-content:space-between;margin-bottom:9px;font-weight:500;color:var(--muted)}
.lab5 .cx-proofs>div:last-child .cx-cap{color:var(--ink);font-weight:600}
.lab5 .cx-pick{border-radius:13px;display:block;width:100%;position:relative}
.lab5 .cx-pick.chosen{box-shadow:0 0 0 2px var(--mint)}
.lab5 .cx-pick:not(.chosen):hover{box-shadow:0 0 0 2px var(--rim)}
.lab5 .cx-pick>.tick{position:absolute;top:11px;right:11px;width:24px;height:24px;z-index:2}
.lab5 .cx-pick>.tick:not(.on){border:1.5px solid #fff;background:#24221c60}
.lab5 .cx-panel{display:flex;flex-direction:column;justify-content:center;align-items:stretch;min-width:0}
.lab5 .cx-meta,.lab5 .cx-eyebrow,.lab5 .cx-nav,.lab5 .cx-caption,.lab5 .cx-compare{display:flex;align-items:center}
.lab5 .cx-meta{gap:18px;color:var(--muted);font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
.lab5 .cx-meta .section-picker{color:var(--ink);font-size:16px}
.lab5 .cx-meta .section-count{margin-right:7px}
.lab5 .cx-meta>span{border-left:1px solid var(--rim);padding-left:18px}
.lab5 .cx-main{margin-block:clamp(19px,4.2vh,46px) clamp(19px,3.8vh,41px)}
.lab5 .cx-eyebrow{gap:8px;font-size:15px;font-weight:600;color:var(--mint);margin-bottom:12px}
.lab5 .cx-eyebrow img{width:22px}
.lab5 h2{font-size:clamp(38px,3.7vw,56px);text-wrap:balance;overflow-wrap:anywhere}
.lab5 .cx-main:has(.cx-more) h2{font-size:clamp(29px,2.5vw,39px)}
.lab5 p{font-size:clamp(16px,1.32vw,19px);max-width:34ch;line-height:1.42;margin-top:11px;text-wrap:pretty}
.lab5 .cx-compare{margin:clamp(22px,3.7vh,36px) 0 0;gap:12px;font-size:15px}
.lab5 .cx-compare>span{display:flex;align-items:center;padding-right:3px;padding-left:1px}
.lab5 .cx-compare .scene{width:26px;flex:none;border-radius:5px;box-shadow:0 0 0 2px var(--bg);transition:transform .15s ease}
.lab5 .cx-compare .scene:first-child{transform:rotate(-9deg)}
.lab5 .cx-compare .scene:nth-child(2){margin-inline:-7px;z-index:1;transform:translateY(-4px)}
.lab5 .cx-compare .scene:last-child{transform:rotate(9deg)}
.lab5 .cx-compare:hover .scene:first-child{transform:translateX(-4px) rotate(-12deg)}
.lab5 .cx-compare:hover .scene:last-child{transform:translateX(4px) rotate(12deg)}
.lab5 .cx-compare>svg{color:var(--muted)}
.lab5 .cx-collapse{font-size:14px;margin-top:15px;color:var(--muted);font-weight:500}
.lab5 .cx-collapse:hover,.lab5 .cx-compare:hover{color:var(--mint)}
.lab5 .cx-more{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin-top:18px}
.lab5 .cx-more .cx-pick>.tick{width:20px;height:20px;top:7px;right:7px}
.lab5 .cx-caption{justify-content:space-between;gap:4px;margin-top:7px;font-size:13px;font-weight:600;line-height:1.1}
.lab5 .cx-caption .lab-chat{width:24px;height:24px;flex:none}
.lab5 .cx-caption .lab-chat svg{width:16px}
.lab5 .cx-sound{padding:17px 0 0;border-top:1px solid var(--line);min-height:44px}
.lab5 .cx-nav{margin-top:clamp(20px,4.6vh,50px);justify-content:space-between;gap:12px}
@media(max-height:780px){
  .lab5 .cx-main{margin-block:18px}
  .lab5 .cx-nav{margin-top:20px}
  .lab5 .cx-more{margin-top:12px;max-width:357px}
  .lab5 .cx-sound{padding-top:11px;min-height:38px}
}
`,
);

addDesign(
  6,
  "Guided chat",
  "Pick a direction and ask Framey to change any detail in the same conversation.",
  (u) => {
    const questions = [
      "What should viewers see first?",
      "How should we show the whiteboard?",
      "How should we show your setup?",
      "Where should we focus in the demo?",
      "How should we connect the agents?",
      "How do you want to close?",
    ];
    const suggestion = [
      "Outline text",
      "Split screen",
      "Live demo",
      "Board walkthrough",
      "Agent diagram",
      "Close-up",
    ];
    const guidance = [
      "I’d lead with the outlined question.",
      "I’d put the board below your camera.",
      "I’d show the setup in action.",
      "I’d follow your cursor across the board.",
      "I’d map the agents on one board.",
      "I’d finish on a close-up.",
    ];
    return `<div class="cv-layout">
    <div class="cv-original">
      <div class="cv-label">Cleaned A-roll<span>${u.range}</span></div>${u.clean}
      <div class="cv-audio">${u.sfx}</div>
    </div>
    <div class="cv-thread">
      <div class="cv-meta">${u.picker}</div>
      <div class="cv-message">
        <div class="cv-who">${u.face}Framey</div>
        <h2>${questions[u.i]}</h2>
        <p>${u.label(0) === suggestion[u.i] ? guidance[u.i] + " " : ""}Pick as many as you like.</p>
        <div class="cv-choices">${[0, 1, 2, 3]
          .map(
            (j) => `<div class="cv-answer">
          <button type="button" class="lab-tile cv-media" data-a="like:${j}" aria-pressed="${u.selected.includes(j)}" aria-label="${esc(u.label(j))}">${u.art(j)}${u.mark(j)}${u.source(j)}</button>
          <div class="cv-caps"><button type="button" data-a="focuspick:${j}" class="cv-reply" title="Ask about ${esc(u.label(j))}">${esc(u.label(j))}</button>${u.chat(j)}</div>
        </div>`,
          )
          .join("")}</div>
      </div>
      <form id="lab-compose" class="cv-compose">
        <details class="cv-context">
          <summary title="Choose the option to refine">${esc(u.label(u.focus))}${I("CaretDownB", 11)}</summary>
          <div class="cv-targets">${[0, 1, 2, 3].map((j) => `<button type="button" data-a="focuspick:${j}">${u.art(j)}${esc(u.label(j))}${u.focus === j ? I("CheckB", 15) : ""}</button>`).join("")}</div>
        </details>
        <input autocomplete="off" type="text" aria-label="Ask Framey about ${esc(u.label(u.focus))}" placeholder="Ask Framey for a change…" maxlength="320" required>
        <button type="submit" class="cv-send" aria-label="Send to Framey">${I("ArrowUpB", 18)}</button>
      </form>
      <div class="cv-actions">${u.back}<div>${u.selected.length > 1 ? `<span>${u.selected.length} selected</span>` : ""}${u.next}</div></div>
    </div>
  </div>`;
  },
  `
.lab6 .clean-video .play{top:auto;left:13px;bottom:13px;transform:none}
.lab6 .clean-video time{bottom:15px;right:13px}
.lab6 .cv-layout{--raw:clamp(222px,min(24.5vw,calc((100svh - 255px)*.5625)),318px);--thread:clamp(516px,min(52vw,calc((100svh - 479px)*2.18 + 38px)),666px);display:grid;grid-template-columns:var(--raw) var(--thread);align-items:center;justify-content:center;gap:clamp(45px,6.8vw,102px);margin:auto;text-align:left}
.lab6 .cv-original,.lab6 .cv-thread{min-width:0}
.lab6 .cv-label,.lab6 .cv-meta,.lab6 .cv-who,.lab6 .cv-audio,.lab6 .cv-caps,.lab6 .cv-actions,.lab6 .cv-actions>div,.lab6 .cv-compose,.lab6 .cv-context summary{display:flex;align-items:center}
.lab6 .cv-label{justify-content:space-between;gap:12px;padding-bottom:13px;color:var(--ink);font-size:16px;font-weight:600}
.lab6 .cv-label>span{font-size:13px;color:var(--muted);font-weight:500;font-variant-numeric:tabular-nums}
.lab6 .cv-audio{margin-top:15px;min-height:30px}
.lab6 .cv-meta{font-weight:500;margin-bottom:clamp(10px,1.8vh,20px)}
.lab6 .cv-meta .section-count{margin-right:6px}
.lab6 .cv-message{padding:clamp(17px,2.8vh,26px) clamp(18px,2vw,27px) 15px;background:var(--panel);border-radius:6px 25px 25px;border:1px solid #ffffff12}
.lab6 .cv-who{font-size:14px;font-weight:650;gap:8px;color:var(--mint);margin-bottom:12px}
.lab6 .cv-who img{width:24px}
.lab6 h2{font-size:clamp(26px,2.35vw,36px);text-wrap:balance}
.lab6 p{font-size:16px;margin:6px 0 clamp(14px,2.15vh,21px);line-height:1.4}
.lab6 .cv-choices{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.lab6 .cv-media{display:block;width:100%;border-radius:13px}
.lab6 .cv-media>.tick{position:absolute;top:8px;right:8px;z-index:2}
.lab6 .cv-media>.tick:not(.on){border:1.5px solid #fff;background:#24231f59}
.lab6 .cv-media:hover{box-shadow:0 0 0 2px var(--rim)}
.lab6 .cv-media[aria-pressed=true]{box-shadow:0 0 0 2px var(--mint)}
.lab6 .cv-caps{justify-content:space-between;gap:4px;margin-top:9px}
.lab6 .cv-reply{text-align:left;font-size:14px;line-height:1.12}
.lab6 .cv-reply:hover{color:var(--mint)}
.lab6 .cv-caps .lab-chat{width:25px;height:25px;flex:none}
.lab6 .cv-caps .lab-chat svg{width:16px}
.lab6 .cv-compose{position:relative;gap:12px;margin-top:clamp(15px,2.6vh,29px);padding:8px 9px 8px 13px;border:1px solid var(--rim);background:#ffffff06;border-radius:32px;box-shadow:0 3px 10px #0001}
.lab6 .cv-compose:focus-within{border-color:#5a8c7e}
.lab6 .cv-context{position:relative;flex-shrink:0}
.lab6 .cv-context summary{font-weight:600;gap:9px;cursor:pointer;list-style:none;font-size:14px;background:var(--hi);border-radius:24px;height:32px;padding:0 13px;color:var(--ink)}
.lab6 .cv-context summary::-webkit-details-marker{display:none}
.lab6 .cv-context summary:hover{background:#494640}
.lab6 .cv-context summary svg{color:var(--muted)}
.lab6 .cv-targets{display:grid;position:absolute;z-index:9;bottom:calc(100% + 10px);left:-10px;padding:6px;border-radius:14px;background:var(--hi);border:1px solid var(--line);box-shadow:0 16px 50px #0006}
.lab6 .cv-targets button{white-space:nowrap;justify-content:flex-start;gap:11px;border-radius:8px;padding:5px 12px 5px 6px;text-align:left;font-weight:500;font-size:14px;min-width:192px}
.lab6 .cv-targets button:hover{background:#ffffff13}
.lab6 .cv-targets button>.scene{width:22px;flex:none;border-radius:3px}
.lab6 .cv-targets button>svg{margin-left:auto;color:var(--mint)}
.lab6 .cv-compose input{width:100%;min-width:0;font-size:16px;padding:5px 0}
.lab6 .cv-compose input::placeholder{color:#b1aea7}
.lab6 .cv-send{width:35px;height:35px;flex:none;border-radius:50%;color:#23211f;background:var(--ink)}
.lab6 .cv-send:hover,.lab6 .cv-compose:has(input:valid) .cv-send{background:var(--mint);color:#181816}
.lab6 .cv-actions{margin-top:clamp(20px,3.2vh,36px);justify-content:space-between}
.lab6 .cv-actions>div{gap:17px}
.lab6 .cv-actions span{color:var(--muted);font-size:14px}
.lab6 .cv-actions .primary{min-width:116px}
@media(max-height:780px){
 .lab6 .cv-caps .lab-chat{height:23px;width:23px}
 .lab6 .cv-reply{font-size:13px}
 .lab6 .cv-who{margin-bottom:8px}
 .lab6 .cv-actions{margin-top:15px}
 .lab6 .cv-compose{margin-top:15px}
 .lab6 h2{font-size:27px}
}
`,
);
