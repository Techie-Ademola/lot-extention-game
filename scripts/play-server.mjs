#!/usr/bin/env node
/**
 * Serves webview/ on 127.0.0.1 and opens the game in the default browser.
 * Use: npm run play
 */

import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { spawn } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(path.join(__dirname, "..", "webview"));
const resolvedRoot = path.resolve(root);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
};

function openBrowser(url) {
  const platform = process.platform;
  if (platform === "darwin") {
    spawn("open", [url], { stdio: "ignore", detached: true }).unref();
  } else if (platform === "win32") {
    spawn("cmd", ["/c", "start", "", url], { stdio: "ignore", detached: true }).unref();
  } else {
    spawn("xdg-open", [url], { stdio: "ignore", detached: true }).unref();
  }
}

function safeJoin(requestPath) {
  const raw =
    requestPath === "/" || requestPath === ""
      ? "play.html"
      : requestPath.replace(/^\/+/, "");
  if (raw.includes("..") || path.isAbsolute(raw)) {
    return null;
  }
  const full = path.resolve(resolvedRoot, raw);
  if (!full.startsWith(resolvedRoot + path.sep) && full !== resolvedRoot) {
    return null;
  }
  return full;
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405);
    res.end();
    return;
  }

  let pathname;
  try {
    pathname = new URL(req.url || "/", "http://127.0.0.1").pathname;
  } catch {
    res.writeHead(400);
    res.end();
    return;
  }

  const filePath = safeJoin(pathname);
  if (!filePath) {
    res.writeHead(403);
    res.end();
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(err.code === "ENOENT" ? 404 : 500);
      res.end();
      return;
    }
    const ext = path.extname(filePath);
    res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
    res.writeHead(200);
    if (req.method === "HEAD") {
      res.end();
    } else {
      res.end(data);
    }
  });
});

server.listen(0, "127.0.0.1", () => {
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  const url = `http://127.0.0.1:${port}/play.html`;
  console.log("");
  console.log("  lot-games — open in your browser:");
  console.log(`  ${url}`);
  console.log("");
  console.log("  Press Ctrl+C to stop the server.");
  console.log("");
  openBrowser(url);
});

process.on("SIGINT", () => {
  server.close();
  process.exit(0);
});
