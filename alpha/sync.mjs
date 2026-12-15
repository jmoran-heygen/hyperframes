// Only the new-video link opts into the build check and workspace preview.
export const splash = document.createElement("div");
splash.id = "alpha-sync";
const view = splash.attachShadow({ mode: "open" });
view.innerHTML = `
<style>
:host{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#211f1c;color:#faf9f6;font:16px system-ui,sans-serif;text-align:center}
button{position:absolute;top:21px;left:30px;display:flex;align-items:center;gap:8px;cursor:pointer;border:0;background:none;color:inherit;font:750 21px system-ui;letter-spacing:-.05em;padding:0}
button svg{width:32px}
small{font:500 12px system-ui;letter-spacing:0;color:#b7b4ae;margin-left:5px}
section{width: min(500px,90vw)}
h1{font-size:clamp(32px,3.3vw,44px);line-height:1.1;margin:32px 0 14px;font-weight:760;letter-spacing:-.055em}
p{font-weight:450;font-size:17px;line-height:1.45;color:#c5c1ba;margin:0;letter-spacing:-.016em}
.deck{height:212px;display:grid;place-items:center;isolation:isolate}
.deck::before{content:"";width:350px;height:135px;position:absolute;filter:blur(55px);background:#39eab119;border-radius:50%}
i{grid-area:1/1;overflow:hidden;display:grid;place-items:center;width:103px;aspect-ratio:9/16;border-radius:16px;border:1px solid #ffffff25;background:linear-gradient(150deg,#42423a,#2e302c);box-shadow:0 6px 25px #0004;transform:translate(var(--x),var(--y)) rotate(var(--a));transition:transform .68s cubic-bezier(.19,.87,.26,1)}
i:nth-child(1){--x:-130%;--y:10%;--a:-15deg}
i:nth-child(2){--x:130%;--y:10%;--a:15deg}
i:nth-child(3){--x:-68%;--y:2%;--a:-8deg}
i:nth-child(4){--x:68%;--y:2%;--a:8deg}
i:nth-child(5){--x:0%;--y:0%;--a:0deg;background:linear-gradient(150deg,#31594d,#20352f);border-color:#3ce4aa7a}
.deck:not(.ready) i{transform: translate(calc(var(--x) * .44),calc(var(--y) * .65)) rotate(calc(var(--a) * .84))}
i svg{color:#65efc1;width:45px;animation:pulse 1.5s ease-in-out infinite alternate}
img{grid-area:1/1;object-fit:cover;width:100%;height:100%;opacity:0;transition:opacity .4s}
.ready img{opacity:1}
.ready svg{display:none}
.track{margin:23px auto 0;height:4px;width:min(330px,75%);background:#ffffff18;border-radius:5px;overflow:hidden}
.track div{height:100%;background:linear-gradient(90deg,#19c693,#7cf9ce);border-radius:5px;transform:scaleX(0);transform-origin:left;transition:transform .25s ease-out}
@keyframes pulse{from{opacity:.55;transform:translateY(-2px)}to{opacity:1;transform:translateY(3px)}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
</style>
<button type="button" aria-label="HyperFrames"><svg viewBox="0 0 48 30" fill="#3ce4aa" aria-hidden="true"><path d="M23 1 3 11Q-2 15 3 19L16 28Q20 30 21 25L26 4Q27 0 23 1ZM25 29 45 19Q50 15 45 11L32 2Q28 0 27 5L22 26Q21 30 25 29Z"/></svg>HyperFrames <small>Alpha</small></button>
<section>
<div class="deck" aria-hidden="true"><i></i><i></i><i></i><i></i><i><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7"><path d="M15 33H12A10 10 0 1 1 15 14A15 15 0 1 1 34 33M24 20V40M17 33L24 40L31 33"/></svg></i></div>
<h1>Starting a new video</h1>
<p role="status">Checking for the latest build…</p>
<div class="track" aria-hidden="true"><div></div></div>
</section>`;
document.body.append(splash);
const status = view.querySelector("p");
const bar = view.querySelector(".track div");
function progress(value) {
  bar.style.transform = "scaleX(" + value + ")";
}
const skip = new Promise((resolve) => {
  view.querySelector("button").onclick = resolve;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) resolve();
});
const hold = (ms) => Promise.race([skip, new Promise((resolve) => setTimeout(resolve, ms))]);

export async function latest(options) {
  const result = await fetch("./latest.json", options);
  if (!result.ok) throw new Error("Build unavailable");
  const build = await result.json();
  if (!Number.isSafeInteger(build.bytes) || build.bytes < 1000 || build.bytes > 100_000_000)
    throw new Error("Invalid build size");
  view.querySelector("small").textContent = "v" + build.version;
  status.textContent = "Downloading HyperFrames alpha…";
  progress(0.05);
  return build;
}

export async function download(response, build) {
  const reader = response.body.getReader();
  const bytes = new Uint8Array(build.bytes);
  let offset = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes.set(value, offset);
    offset += value.length;
    progress(0.05 + (0.78 * offset) / build.bytes);
  }
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const hex = Array.from(hash, (b) => b.toString(16).padStart(2, "0")).join("");
  if (offset !== build.bytes || hex !== build.sha256) throw new Error("Build mismatch");
  progress(0.88);
  status.textContent = "Loading your Creative DNA…";
  return bytes;
}

export async function ready(handle, images) {
  const deck = view.querySelector(".deck");
  // Fan out the creator's first five reference frames once the package is open.
  const positions = [3, 1, 2, 4, 0];
  await Promise.allSettled(
    Array.from(deck.children, async (card, i) => {
      const url = images[positions[i]];
      if (!url?.startsWith("blob:")) return;
      const image = new Image();
      image.src = url;
      await image.decode();
      card.append(image);
    }),
  );
  deck.classList.add("ready");
  status.textContent = "Creative DNA synced for @" + handle;
  progress(1);
  await hold(1850);
}
