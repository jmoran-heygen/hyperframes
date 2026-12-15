window.fixture = (() => {
  // Fictional desktop fixture. Each line is a four-second clip. The silent video is for timing only.
  const script = [
    "Is a whiteboard still useful when you have AI?",
    "I start with a blank canvas and one question.",
    "I keep the whole project on my local network.",
    "I can still work on it from my phone.",
    "The agents share a canvas and compare their notes.",
    "Try putting your next project on a single board.",
  ];
  const base = [],
    words = [],
    cleanWords = [],
    gaps = [],
    effectiveCuts = [];
  const trim = [1, 2, 3, 4];
  let extra = 0;
  script.forEach((line, i) => {
    const parts = line.split(" ");
    const start = i * 4;
    const step = 4 / (parts.length + 1);
    const make = (text, n, t0) => ({
      text,
      from: t0 + n * step,
      to: t0 + (n + 1) * step,
      k: Math.floor(n / 4),
      retry: false,
    });
    const group = [];
    base.push(start + extra);
    if (trim.includes(i)) {
      group.push(
        { text: parts[0], from: start + extra, to: start + extra + 0.4, k: -1, retry: true },
        {
          text: parts[1] + "…",
          from: start + extra + 0.4,
          to: start + extra + 1,
          k: -1,
          retry: true,
        },
      );
      effectiveCuts.push([start + extra, start + extra + 1]);
      extra++;
      gaps.push([parts.at(-1), step, start + extra + 4 - step]);
    }
    cleanWords.push(parts.map((word, n) => make(word, n, start)));
    words.push([...group, ...parts.map((word, n) => make(word, n, start + extra))]);
  });
  base.push(script.length * 4 + extra);
  const images = script.map((_, i) => "assets/card" + i + ".jpg");
  const camera = "assets/camera.jpg",
    clip = "assets/clean.mp4";
  const C = {
    name: "Studio example",
    first: "Alex",
    avatar: camera,
    handle: "studio.example",
    title: "My shared whiteboard",
    a: false,
    books: false,
    clips: 1,
    n: gaps.length,
    avg: 0.2,
    source: "TikTok",
    cards: images,
    refs: script.map((title, i) => ({
      title,
      img: images[i],
      src: "Creative DNA",
      demo: clip,
      matched: clip,
      at: i * 4,
      gap: 0.35,
      avg: 0.2,
      n: 1,
    })),
    base,
    words,
    trim,
    gaps,
    effectiveCuts,
    cleanWords,
    retakeCount: trim.length,
    publishedScript: script.map((s, i) => [i * 4, s]),
    still: script.map(() => camera),
    video: "assets/raw.mp4",
    duration: base.at(-1),
    published: "assets/cut.mp4",
    publishedDuration: 24,
    cleanBase: Array.from({ length: 7 }, (_, i) => i * 4),
    cleanVideo: clip,
    cleanDuration: 24,
    alts: [
      ["Planning board", "0:00", "Set the scene with a view of the workspace."],
      ["Local setup", "0:04", "Show the board in use."],
      ["Diagram", "0:08", "Show how the tools connect."],
    ].map(([name, time, why], i) => [name, time, why, "assets/cut.mp4", images[i + 1]]),
  };
  const media = { "hf.svg": "assets/hf.svg", "framey.svg": "assets/framey.svg" };
  for (const path of [C.video, C.cleanVideo, C.published, ...C.cards, camera]) media[path] = path;
  [3, 5, 19, 60, 24, 31, 1, 36, 42, 14, 12].forEach(
    (key, n) => (media["tk" + key + ".jpg"] = images[n % 6]),
  );
  for (const file of ["click-soft", "whoosh-slide", "chime-soft", "whoosh-morph"])
    media[file + ".mp3"] = "assets/" + file + ".mp3";

  C.scout = [
    {
      source: "tldraw",
      title: "Shared canvas",
      url: "https://www.tldraw.com/",
      why: "Two agents connect to the same drawing.",
      tags: "canvas agents tldraw",
      file: "assets/tld.mp4",
      still: "assets/tld.jpg",
    },
    {
      source: "tldraw",
      title: "Sync diagram",
      url: "https://www.tldraw.com/",
      why: "The diagram compares cloud and local sync.",
      tags: "local cloud sync",
      file: "assets/cloud.mp4",
      still: "assets/cloud.jpg",
    },
  ];
  for (const o of C.scout) {
    media[o.file] = o.file;
    media[o.still] = o.still;
  }
  C.webDefaults = [null, null, 0, 1, 0, 1];
  C.panels = { 0: { name: "Board recording", file: C.scout[1].file, still: C.scout[1].still } };
  return { C, media };
})();
