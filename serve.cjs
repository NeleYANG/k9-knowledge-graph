const http = require('http');
const fs = require('fs');
const path = require('path');
const ROOT = '/Users/yanglei/WorkBuddy/2026-08-19-17-42-10/english-knowledge-graph';
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
};
const port = Number(process.env.PORT || 3211);
http.createServer((req, res) => {
  let p = req.url.split('?')[0];
  if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!fs.existsSync(f) || !fs.statSync(f).isFile()) {
    res.writeHead(404);
    return res.end('not found');
  }
  res.writeHead(200, {
    'Content-Type': MIME[path.extname(f)] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('listening ' + port));
