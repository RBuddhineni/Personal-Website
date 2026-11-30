import { useLayoutEffect } from "react";
import { motion } from "framer-motion";

// Shared wrapper for routed pages: fade transition + start at the top.
export default function Page({ children, className = "", onMount }) {
  useLayoutEffect(() => {
    if (onMount) onMount();
    else window.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.main
      className={`page ${className}`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.main>
  );
}
