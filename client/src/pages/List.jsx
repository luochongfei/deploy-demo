import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function List() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/items")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        setItems(data.items);
        setTotal(data.total);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="list-page">
      <div className="list-header">
        <div>
          <p className="eyebrow">Checklist</p>
          <h1>部署检查项</h1>
          <p className="lede compact">
            数据来自后端 <code>/api/items</code>
            {total > 0 && <>，共 {total} 条</>}。
          </p>
        </div>
        <Link to="/" className="btn ghost">
          ← 返回首页
        </Link>
      </div>

      {loading && <p className="muted">加载中…</p>}
      {error && <p className="error-text">加载失败：{error}</p>}

      {!loading && !error && (
        <ul className="item-grid">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="item-card"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="item-meta">
                <span className="tag">{item.tag}</span>
                <span className={`badge ${item.status}`}>
                  {item.status === "ready" ? "就绪" : "注意"}
                </span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
