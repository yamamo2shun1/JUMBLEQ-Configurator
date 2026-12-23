import { spawn } from "node:child_process";
import { readdir, readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { basePath } from "../site.mjs";

const root = `out${basePath}`;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
};

// Serve only files from the export, without a fallback for missing assets.
const files = new Map();
for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  files.set("/" + relative("out", path).replaceAll(sep, "/"), path);
}

export const server = createServer(async (req, res) => {
  const [pathname] = req.url.split("?", 1);
  if (pathname === basePath || pathname === "/") {
    const location = `${basePath}/${req.url.slice(pathname.length)}`;
    return res.writeHead(308, { Location: location }).end();
  }
  const file = files.get(pathname.endsWith("/") ? pathname + "index.html" : pathname);
  if (!file) return res.writeHead(404).end();
  try {
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(500).end();
  }
});

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000);
  const openBrowser = process.platform === "win32" && process.argv.includes("--open");
  server.once("error", (error) => {
    if (!openBrowser || error.code !== "EADDRINUSE") throw error;
    server.listen(0, "127.0.0.1");
  });
  server.once("listening", () => {
    const url = `http://127.0.0.1:${server.address().port}${basePath}/`;
    console.log(`Preview at ${url}`);
    if (openBrowser) {
      spawn("explorer.exe", [url], { windowsHide: true, stdio: "ignore" })
        .on("error", () => console.warn(`Open ${url} in your browser.`));
    }
  });
  server.listen(port, "127.0.0.1");
}
