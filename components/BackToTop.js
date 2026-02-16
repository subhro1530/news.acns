"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-600/25 transition-all cursor-pointer group"
          aria-label="Back to top"
        >
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="#fff"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
            className="group-hover:-translate-y-0.5 transition-transform"
          >
            <path d="M18 15l-6-6-6 6" />
          </svg>
          {/* Glow ring */}
          <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-30 blur-md transition-opacity" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
