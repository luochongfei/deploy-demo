# Deploy Demo

Express + Vite/React 轻量演示，用于 Railway、Fly.io、Render 等平台做部署连通性验证。

## 功能

- 首页：探测 `/api/health`，展示后端状态
- 列表页：从 `/api/items` 拉取检查项
- 生产环境：Express 同源托管前端静态资源

## 本地开发

```bash
npm install
npm run dev
```

- 前端：http://localhost:5173（Vite，API 已代理到后端）
- 后端：http://localhost:3000

## 本地生产模式

```bash
npm run build
npm start
```

访问 http://localhost:3000

## 部署

平台需能读取 `PORT`；服务监听 `0.0.0.0`。构建阶段需安装 devDependencies（Vite）。

### Railway

1. 新建项目并连接仓库
2. 使用仓库内 `railway.toml`（`npm install --include=dev && npm run build`）
3. Start：`npm start`

### Fly.io

```bash
fly launch
fly deploy
```

已提供 `Dockerfile` 与 `fly.toml`。

### 通用 Docker

```bash
docker build -t deploy-demo .
docker run -p 3000:3000 deploy-demo
```

## API

| 路径 | 说明 |
|------|------|
| `GET /api/health` | 健康检查 |
| `GET /api/items` | 列表数据 |
| `GET /api/items/:id` | 单条数据 |
