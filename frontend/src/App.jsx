import { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import InteractiveBackground from "./components/InteractiveBackground";
import SiteNav from "./components/SiteNav";
import PageArrows from "./components/PageArrows";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import { PAGES, pageIndex, isTyping, visit } from "./routes";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  if (!isHome) visit.leftHome = true;

  // ← / → switch between pages from anywhere on the site.
  useEffect(() => {
    const onKey = (e) => {
      if (isTyping(e)) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const i = pageIndex(location.pathname);
      const next = e.key === "ArrowRight"
        ? (i + 1) % PAGES.length
        : (i - 1 + PAGES.length) % PAGES.length;
      e.preventDefault();
      navigate(PAGES[next].path);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [location.pathname, navigate]);

  return (
    <div className="app">
      <InteractiveBackground />
      {!isHome && <SiteNav />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>

      {!isHome && <PageArrows />}

      <footer className="site-footer">
        © {new Date().getFullYear()} Raghav Buddhineni
      </footer>
    </div>
  );
}
