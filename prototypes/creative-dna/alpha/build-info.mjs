import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";

const { version } = JSON.parse(await readFile(new URL("package.json", import.meta.url), "utf8"));
const data = await readFile(new URL("site/session.hfa", import.meta.url));
if (data.length < 1000)
  throw new Error("Retrieve the complete encrypted session from Git LFS first.");
const info = {
  name: "HyperFrames",
  version,
  new_video_url: "https://jmoran-heygen.github.io/hyperframes/alpha/?new=1#{invite}",
  bytes: data.length,
  sha256: createHash("sha256").update(data).digest("hex"),
};
await writeFile(new URL("site/latest.json", import.meta.url), JSON.stringify(info, null, 2) + "\n");
