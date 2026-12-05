const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const file = path.join(__dirname, 'index.html');
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ ok: true, app: 'Career Compass' }));
  }
  if (req.url === '/' || req.url.startsWith('/index.html')) {
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
        return res.end('Không đọc được index.html');
      }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
      res.end(data);
    });
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Không tìm thấy trang');
});
server.listen(PORT, HOST, () => console.log(`Career Compass đang chạy tại http://${HOST}:${PORT}`));
