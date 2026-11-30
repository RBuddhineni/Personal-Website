// Page order drives the ← / → arrow-key navigation.
export const PAGES = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/experience", label: "My Experience" },
];

export const RESUME_URL = "/Raghav_Buddhineni_Resume.pdf";

export const pageIndex = (pathname) => {
  const i = PAGES.findIndex((p) => p.path === pathname);
  return i === -1 ? 0 : i;
};

// True when a key event comes from somewhere the user is typing.
export const isTyping = (e) => {
  const t = e.target;
  return (
    e.metaKey || e.ctrlKey || e.altKey ||
    (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable))
  );
};

// Once someone has visited another page, returning Home skips the scroll intro
// and lands on the banner instead.
export const visit = { leftHome: false };
