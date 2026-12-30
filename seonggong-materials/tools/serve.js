// 로컬 미리보기 서버: node tools/serve.js → http://localhost:5510 (배포에는 필요 없음)
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };

http.createServer((req, res) => {
	let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
	if (file.endsWith(path.sep)) file = path.join(file, 'index.html');
	if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
	fs.readFile(file, (err, data) => {
		if (err) { res.writeHead(404).end('Not found'); return; }
		res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(data);
	});
}).listen(5510, '127.0.0.1');
