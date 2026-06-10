# BizyAirPlus 官方网站

这是 [BizyAirPlus](https://github.com/siliconflow/BizyAirPlus) 的官方宣传与引导页面。BizyAirPlus 允许用户在 ComfyUI 中一键将工作流提交到云端执行，无需本地高端 GPU。

## 项目结构

本项目是一个轻量级的静态网站，通过 Node.js (`Express`) 提供本地服务。

- `index.html`: 网站入口与主页面，包含产品介绍、功能展示和快速开始指南。
- `style.css`: 网站的样式文件，支持浅色/深色主题切换以及各种现代交互效果和动画。
- `script.js`: 前端交互逻辑（例如复制命令、主题切换、社区弹窗等）。
- `server.js`: 使用 Express 编写的简易 Node.js 服务器，用于在本地托管和预览页面。
- `public/`: 静态资源目录，包含网站使用的图片、Logo 和图标等资产。

## 本地运行

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动服务：
   ```bash
   npm start
   # 或者直接运行
   node server.js
   ```

3. 访问网站：
   在浏览器中打开 [http://localhost:3000](http://localhost:3000) 进行预览。

## Docker 部署

本项目支持使用 Docker 进行容器化部署。

1. **构建镜像**：
   在项目根目录下运行以下命令构建 Docker 镜像：
   ```bash
   docker build -t bizyairplus-site .
   ```

2. **运行容器**：
   使用构建好的镜像启动容器，将容器内的 3000 端口映射到宿主机上的所需端口（例如 3000）：
   ```bash
   docker run -d -p 3000:3000 --name bizyairplus-site-container bizyairplus-site
   ```

3. **访问网站**：
   在浏览器中打开 [http://localhost:3000](http://localhost:3000) 进行访问。使用完后，可以通过 `docker stop bizyairplus-site-container` 停止服务。

## 部署构建
docker buildx build --platform linux/amd64 -t bizyairplus-site --load .
docker tag bizyairplus-site:latest hub.6scloud.com/d1s6t1r3jrms73f3ltpg/bizyairplussite:v1.0.3
docker push hub.6scloud.com/d1s6t1r3jrms73f3ltpg/bizyairplussite:v1.0.3