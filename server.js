const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const DIST_DIR = __dirname;
const PUBLIC_DIR = path.join(DIST_DIR, 'public');

// 优先从 public 目录提供静态文件
app.use('/public', express.static(PUBLIC_DIR));
// 其他静态文件从根目录提供
app.use(express.static(DIST_DIR));

// 根路径返回 index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Node 服务器已启动，正在监听端口 ${PORT}`);
  console.log(`静态文件目录: ${DIST_DIR}`);
  console.log(`public 目录: ${PUBLIC_DIR}`);
});
