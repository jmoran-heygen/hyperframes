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

const server = createServer((req, res) => {
  const isPage = req.url === "/" || req.url === "/index.html";
  if (
    (!isPage && req.url !== "/session.hfa") ||
    req.method !== "GET" ||
    req.headers.host !== "127.0.0.1:" + server.address().port
  ) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, {
    "Content-Type": isPage ? "text/html; charset=utf-8" : "application/octet-stream",
    "Cache-Control": "no-store",
    "Referrer-Policy": "no-referrer",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(isPage ? index : data);
});
server.listen(0, "127.0.0.1", () => {
  console.log("http://127.0.0.1:" + server.address().port + "/#" + token);
});
