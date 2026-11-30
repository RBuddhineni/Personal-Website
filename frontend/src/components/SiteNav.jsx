import { Link, NavLink } from "react-router-dom";
import { PAGES, RESUME_URL } from "../routes";

export default function SiteNav() {
  return (
    <header className="site-nav">
      <Link to="/" className="site-nav-name">
        Raghav <span>Buddhineni</span>
      </Link>
      <nav className="site-nav-links">
        {PAGES.slice(1).map((p) => (
          <NavLink
            key={p.path}
            to={p.path}
            className={({ isActive }) => `tab${isActive ? " active" : ""}`}
          >
            {p.label}
          </NavLink>
        ))}
        <a className="tab" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
          Resume ↗
        </a>
      </nav>
    </header>
  );
}
