// Local development only: serves the portfolio and the chat API together at
// http://localhost:3000. Vercel runs api/chat.js directly in production.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";

process.env.NODE_ENV = "development";
const { POST, OPTIONS } = await import("./api/chat.js");

const API_DIR = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(API_DIR, "..");
const PORT = Number(process.env.PORT || 3000);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".mp4": "video/mp4", ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf",
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname === "/api/chat") {
      const handler = { POST, OPTIONS }[req.method];
      if (!handler) return res.writeHead(405).end();
      const response = await handler(new Request(url, {
        method: req.method,
        headers: req.headers,
        ...(req.method === "POST" && { body: Readable.toWeb(req), duplex: "half" }),
      }));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      if (!response.body) return res.end();
      const body = Readable.fromWeb(response.body);
      res.on("close", () => body.destroy());
      body.on("error", () => res.destroy());
      return body.pipe(res);
    }

    const name = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
    const file = path.resolve(SITE, name);
    const inside = file.startsWith(SITE + path.sep) && !file.startsWith(API_DIR + path.sep);
    if (!inside || name.split(/[\\/]/).some((part) => part.startsWith("."))) return res.writeHead(404).end();
    const data = await readFile(file);
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream" }).end(data);
  } catch {
    if (!res.headersSent) res.writeHead(404);
    res.end();
  }
}).listen(PORT, "127.0.0.1", () => console.log(`Portfolio with assistant: http://localhost:${PORT}`));
