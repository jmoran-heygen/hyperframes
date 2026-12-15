import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createDecipheriv } from "node:crypto";

const keyPath = process.argv[2] || new URL("./private/session.key", import.meta.url);
const token = (await readFile(keyPath, "utf8")).trim();
if (!/^[\w-]{43}$/.test(token)) throw new Error("Expected a session key.");
const index = await readFile(new URL("./site/index.html", import.meta.url));
const data = await readFile(new URL("./site/session.hfa", import.meta.url));
if (data.length < 1000) throw new Error("Retrieve the full session file from Git LFS first.");
// Verify the key and package match before offering the rehearsal link.
const check = createDecipheriv(
  "aes-256-gcm",
  Buffer.from(token, "base64url"),
  data.subarray(0, 12),
);
check.setAuthTag(data.subarray(-16));
check.update(data.subarray(12, -16));
check.final();

const files = new Map([
  ["/", ["text/html; charset=utf-8", index]],
  ["/index.html", ["text/html; charset=utf-8", index]],
  ["/?new=1", ["text/html; charset=utf-8", index]],
  [
    "/latest.json",
    ["application/json", await readFile(new URL("./site/latest.json", import.meta.url))],
  ],
  ["/sync.mjs", ["text/javascript", await readFile(new URL("./site/sync.mjs", import.meta.url))]],
  ["/session.hfa", ["application/octet-stream", data]],
]);
const server = createServer((req, res) => {
  const file = files.get(req.url);
  if (!file || req.method !== "GET" || req.headers.host !== "127.0.0.1:" + server.address().port) {
    res.writeHead(404).end();
    return;
  }
  const [type, bytes] = file;
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": bytes.length,
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(bytes);
});
server.listen(0, "127.0.0.1", () => {
  console.log("http://127.0.0.1:" + server.address().port + "/?new=1#" + token);
});
