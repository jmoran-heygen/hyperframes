import { createCipheriv, randomBytes } from "node:crypto";
import { readFile, writeFile, rename, realpath } from "node:fs/promises";
import { dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const [input, keyPath] = process.argv.slice(2);
if (!input || !keyPath)
  throw new Error("Usage: node pack.mjs standalone.html /private/location/session.key");
const root = await realpath(fileURLToPath(new URL("../../../", import.meta.url)));
if (!relative(root, await realpath(dirname(keyPath))).startsWith(".." + sep)) {
  throw new Error("Choose a key location outside the repository.");
}
const page = await readFile(input);
if (!page.includes('data-a="sample"') || !page.includes("const media="))
  throw new Error("Expected a self-contained HyperFrames prototype.");
const key = randomBytes(32);
const iv = randomBytes(12);
const seal = createCipheriv("aes-256-gcm", key, iv);
const bytes = Buffer.concat([iv, seal.update(gzipSync(page)), seal.final(), seal.getAuthTag()]);
const target = new URL("site/session.hfa", import.meta.url);
const temp = new URL("site/session.hfa.local", import.meta.url);
// Never overwrite the key for an earlier session.
await writeFile(keyPath, key.toString("base64url") + "\n", { flag: "wx", mode: 0o600 });
await writeFile(temp, bytes, { mode: 0o644 });
await rename(temp, target);
await import("./build-info.mjs");
console.log("Packaged one alpha session. Keep the new key separate from the site.");
