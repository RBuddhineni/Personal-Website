import { Link, useLocation } from "react-router-dom";
import { PAGES, pageIndex } from "../routes";

// Small fixed prev/next control mirroring the ← / → keyboard shortcuts.
export default function PageArrows() {
  const { pathname } = useLocation();
  const i = pageIndex(pathname);
  const prev = PAGES[(i - 1 + PAGES.length) % PAGES.length];
  const next = PAGES[(i + 1) % PAGES.length];

  return (
    <div className="page-arrows" aria-label="Page navigation">
      <Link to={prev.path} className="page-arrow" title={`${prev.label} (←)`}>
        <kbd>←</kbd> <span>{prev.label}</span>
      </Link>
      <span className="page-arrows-divider" />
      <Link to={next.path} className="page-arrow" title={`${next.label} (→)`}>
        <span>{next.label}</span> <kbd>→</kbd>
      </Link>
    </div>
  );
}
