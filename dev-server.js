// Tiny local web server so the site (including the 3D hero) runs on your own computer.
// Run with start-local.bat, then open http://localhost:5173
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = 5173;
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
  const f = path.join(root, p);
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); return r.end("Not found"); }
    r.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" });
    r.end(d);
  });
}).listen(port, () => console.log("Jesaron Energy site running at http://localhost:" + port));
