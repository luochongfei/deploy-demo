import express from "express";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const dist = path.join(__dirname, "../client/dist");
const isProd =
  process.env.NODE_ENV === "production" || fs.existsSync(dist);

app.use(cors());
app.use(express.json());

const items = [
  {
    id: 1,
    title: "健康检查",
    description: "验证服务进程已启动，并能正常响应 HTTP 请求。",
    status: "ready",
    tag: "infra",
  },
  {
    id: 2,
    title: "静态资源",
    description: "确认前端构建产物可由 Express 正确托管。",
    status: "ready",
    tag: "frontend",
  },
  {
    id: 3,
    title: "API 接口",
    description: "前后端联调：列表页通过 /api/items 拉取数据。",
    status: "ready",
    tag: "api",
  },
  {
    id: 4,
    title: "环境变量",
    description: "平台会注入 PORT；本地默认使用 3000。",
    status: "ready",
    tag: "config",
  },
  {
    id: 5,
    title: "生产构建",
    description: "部署平台执行 npm run build，再 npm start。",
    status: "ready",
    tag: "deploy",
  },
  {
    id: 6,
    title: "冷启动",
    description: "首次访问可能稍慢，这是免费实例常见现象。",
    status: "note",
    tag: "ops",
  },
];

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "deploy-demo",
    env: isProd ? "production" : "development",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/items", (_req, res) => {
  res.json({ items, total: items.length });
});

app.get("/api/items/:id", (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) {
    return res.status(404).json({ error: "Item not found" });
  }
  res.json(item);
});

if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(dist, "index.html"));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${PORT} (${isProd ? "prod" : "dev"})`);
});
