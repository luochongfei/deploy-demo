import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/health")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setHealth)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <section className="hero">
      <p className="eyebrow">Platform smoke test</p>
      <h1>
        部署通了吗？
        <em> 一眼看清。</em>
      </h1>
      <p className="lede">
        这是一个轻量前后端演示：Express 提供 API，Vite + React 渲染页面。
        适合丢到 Railway、Fly.io、Render 等平台做连通性验证。
      </p>

      <div className="cta-row">
        <Link to="/list" className="btn primary">
          查看检查列表
        </Link>
        <a
          className="btn ghost"
          href="/api/health"
          target="_blank"
          rel="noreferrer"
        >
          打开 /api/health
        </a>
      </div>

      <div className="status-panel">
        <div className="status-label">后端状态</div>
        {error && (
          <div className="status-body error">
            无法连接 API：{error}
          </div>
        )}
        {!error && !health && (
          <div className="status-body muted">正在探测 /api/health…</div>
        )}
        {health && (
          <div className="status-body ok">
            <span className="dot" />
            <span>
              {health.service} · {health.env} ·{" "}
              {new Date(health.timestamp).toLocaleString("zh-CN")}
            </span>
          </div>
        )}
      </div>

      <ul className="feature-list">
        <li>
          <strong>同源部署</strong>
          <span>生产环境由 Express 托管前端静态资源</span>
        </li>
        <li>
          <strong>环境适配</strong>
          <span>自动读取平台注入的 PORT，监听 0.0.0.0</span>
        </li>
        <li>
          <strong>最小依赖</strong>
          <span>无数据库、无鉴权，几分钟即可上线</span>
        </li>
      </ul>
    </section>
  );
}
