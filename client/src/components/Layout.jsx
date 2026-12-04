import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const { pathname } = useLocation();

  return (
    <div className="shell">
      <div className="bg-glow" aria-hidden="true" />
      <header className="topbar">
        <Link to="/" className="brand">
          Deploy<span>Demo</span>
        </Link>
        <nav className="nav">
          <Link to="/" className={pathname === "/" ? "active" : ""}>
            首页
          </Link>
          <Link to="/list" className={pathname === "/list" ? "active" : ""}>
            检查列表
          </Link>
        </nav>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>Express · Vite · React — 用于 Railway / Fly.io 等平台部署验证</p>
      </footer>
    </div>
  );
}
