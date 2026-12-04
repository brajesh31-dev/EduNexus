const http = require("node:http");
const fs = require("node:fs");
const { join } = require("node:path");

const files = new Map([
  ["/", ["index.html", "text/html; charset=utf-8"]],
  ["/app.js", ["app.js", "text/javascript; charset=utf-8"]],
  ["/style.css", ["style.css", "text/css; charset=utf-8"]],
  ["/mark.svg", ["mark.svg", "image/svg+xml"]],
  ["/banner.svg", ["banner.svg", "image/svg+xml"]],
  ["/roster.png", ["roster.png", "image/png"]],
  ["/social.png", ["social.png", "image/png"]]
]);

http.createServer((request, response) => {
  const entry = files.get(request.url);
  if (!entry) {
    response.writeHead(404).end();
    return;
  }
  const stream = fs.createReadStream(join(__dirname, "..", "site", entry[0]));
  stream.on("error", () => response.writeHead(404).end());
  stream.on("open", () => {
    response.writeHead(200, { "Content-Type": entry[1] });
    stream.pipe(response);
  });
}).listen(8173, "127.0.0.1");
