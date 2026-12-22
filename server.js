import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");

const PROXY_ROUTES = [
  {
    prefix: "/railway-api",
    target: "https://railspaapi.shohoz.com",
    origin: "https://eticket.railway.gov.bd",
    referer: "https://eticket.railway.gov.bd/",
  },
  {
    prefix: "/github-raw",
    target: "https://raw.githubusercontent.com",
  },
];

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const readRequestBody = (req) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });

const sendFile = (res, filePath) => {
  const extension = path.extname(filePath);
  const contentType = MIME_TYPES[extension] || "application/octet-stream";
  res.writeHead(200, { "Content-Type": contentType });
  fs.createReadStream(filePath).pipe(res);
};

const proxyRequest = async (req, res, route) => {
  const incomingUrl = new URL(req.url || "/", `http://${req.headers.host}`);
  const targetUrl = `${route.target}${incomingUrl.pathname.slice(route.prefix.length)}${incomingUrl.search}`;
  const body = req.method === "GET" || req.method === "HEAD"
    ? undefined
    : await readRequestBody(req);

  const headers = {};
  const authorization = req.headers.authorization;
  const deviceId = req.headers["x-device-id"];
  const deviceKey = req.headers["x-device-key"];
  const contentType = req.headers["content-type"];
  const userAgent = req.headers["user-agent"];

  if (authorization) headers.authorization = authorization;
  if (deviceId) headers["x-device-id"] = deviceId;
  if (deviceKey) headers["x-device-key"] = deviceKey;
  if (contentType) headers["content-type"] = contentType;
  if (userAgent) headers["user-agent"] = userAgent;
  headers.accept = req.headers.accept || "application/json";
  if (route.origin) headers.origin = route.origin;
  if (route.referer) headers.referer = route.referer;

  const upstream = await fetch(targetUrl, {
    method: req.method,
    headers,
    body,
  });

  const responseBody = Buffer.from(await upstream.arrayBuffer());
  res.writeHead(upstream.status, {
    "Content-Type":
      upstream.headers.get("content-type") || "application/json; charset=utf-8",
  });
  res.end(responseBody);
};

const serveStatic = (req, res) => {
  const requestPath = decodeURIComponent(
    new URL(req.url || "/", "http://localhost").pathname
  );
  const safePath = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(DIST_DIR, safePath);
  const indexPath = path.join(DIST_DIR, "index.html");

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    sendFile(res, filePath);
    return;
  }

  sendFile(res, indexPath);
};

const server = http.createServer(async (req, res) => {
  try {
    const pathname = new URL(req.url || "/", "http://localhost").pathname;

    if (pathname === "/health") {
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(
        req.method === "HEAD" ? undefined : JSON.stringify({ status: "ok" })
      );
      return;
    }

    const proxyRoute = PROXY_ROUTES.find((route) =>
      pathname.startsWith(route.prefix)
    );

    if (proxyRoute) {
      await proxyRequest(req, res, proxyRoute);
      return;
    }

    serveStatic(req, res);
  } catch {
    res.writeHead(502, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Proxy error");
  }
});

server.listen(PORT, () => {
  console.log(`Railway Matrix BD listening on ${PORT}`);
});
