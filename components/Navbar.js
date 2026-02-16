"use client";

import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    cat: null,
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1",
  },
  {
    label: "Technology",
    href: "/?cat=technology",
    cat: "technology",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Cyber",
    href: "/?cat=cybersecurity",
    cat: "cybersecurity",
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  },
  {
    label: "AI",
    href: "/?cat=artificial+intelligence",
    cat: "artificial intelligence",
    icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  },
  {
    label: "Business",
    href: "/?cat=business",
    cat: "business",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  },
  {
    label: "World",
    href: "/?cat=world",
    cat: "world",
    icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    label: "Science",
    href: "/?cat=science",
    cat: "science",
    icon: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
  },
];

const CAT_COLORS = {
  technology: "#60a5fa",
  cybersecurity: "#f87171",
  "artificial intelligence": "#a78bfa",
  business: "#34d399",
  world: "#fbbf24",
  science: "#22d3ee",
};

function NavContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCat = pathname === "/" ? searchParams.get("cat") : null;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [prevPath, setPrevPath] = useState(pathname + searchParams.toString());

  const fullPath = pathname + searchParams.toString();
  if (fullPath !== prevPath) {
    setPrevPath(fullPath);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (cat) => {
    if (pathname !== "/") return false;
    if (cat === null) return !activeCat && !searchParams.get("q");
    return activeCat === cat;
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const getActiveColor = (cat) => CAT_COLORS[cat] || "#a78bfa";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-xl shadow-black/30" : "bg-transparent"
        }`}
      >
        {/* Top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex items-center h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 shrink-0 mr-8 group"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 flex items-center justify-center font-black text-xs text-white shadow-lg shadow-violet-500/20 group-hover:shadow-violet-500/40 transition-shadow">
                  A
                </div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 opacity-0 group-hover:opacity-20 blur-md transition-opacity" />
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="text-[14px] font-extrabold text-white tracking-wide">
                  ACNS
                </span>
                <span className="text-[8px] font-semibold text-violet-400/50 uppercase tracking-[0.25em]">
                  News
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1 flex-1 min-w-0">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.cat);
                const color = item.cat ? getActiveColor(item.cat) : "#a78bfa";
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 whitespace-nowrap ${
                      active
                        ? "text-white"
                        : "text-zinc-500 hover:text-zinc-200"
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-1.5">
                      {item.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg"
                        style={{
                          background: `linear-gradient(135deg, ${color}15, ${color}08)`,
                          border: `1px solid ${color}25`,
                          boxShadow: `0 0 16px ${color}10`,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                    {active && (
                      <motion.div
                        layoutId="nav-dot"
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full"
                        style={{ background: color }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop search + live indicator */}
            <div className="hidden md:flex items-center gap-3 ml-3 shrink-0">
              {/* Live indicator */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/8 border border-red-500/15">
                <span className="glow-dot" style={{ width: 5, height: 5 }} />
                <span className="text-[10px] font-bold text-red-400/80 uppercase tracking-wider">
                  Live
                </span>
              </div>

              <div className="w-px h-5 bg-white/8" />

              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 240, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                        if (e.key === "Escape") {
                          setSearchOpen(false);
                          setSearchQuery("");
                        }
                      }}
                      placeholder="Search news..."
                      className="w-full px-3.5 py-2 rounded-lg text-[13px] text-white placeholder:text-zinc-600 bg-white/5 border border-white/8 focus:border-violet-500/40 transition-colors"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <button
                onClick={() => {
                  if (searchOpen && searchQuery.trim()) {
                    handleSearch();
                  } else {
                    setSearchOpen(!searchOpen);
                    if (searchOpen) setSearchQuery("");
                  }
                }}
                className="p-2 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Search"
              >
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden ml-auto flex items-center gap-2">
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-red-500/8 border border-red-500/15">
                <span className="glow-dot" style={{ width: 4, height: 4 }} />
                <span className="text-[8px] font-bold text-red-400/80 uppercase tracking-wider">
                  Live
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Menu"
              >
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  {mobileOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/6 to-transparent" />
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-[280px] glass-strong"
            >
              <div className="pt-20 px-5">
                {/* Mobile search */}
                <div className="mb-6 relative">
                  <svg
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search news..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && e.target.value.trim()) {
                        window.location.href = `/?q=${encodeURIComponent(e.target.value.trim())}`;
                      }
                    }}
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder:text-zinc-600 bg-white/5 border border-white/8"
                  />
                </div>

                {/* Mobile nav links */}
                <nav className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item, i) => {
                    const active = isActive(item.cat);
                    const color = item.cat
                      ? getActiveColor(item.cat)
                      : "#a78bfa";
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            active
                              ? "text-white"
                              : "text-zinc-400 hover:text-white hover:bg-white/3"
                          }`}
                          style={
                            active
                              ? {
                                  background: `linear-gradient(135deg, ${color}12, ${color}06)`,
                                  border: `1px solid ${color}20`,
                                }
                              : {}
                          }
                        >
                          <svg
                            width="16"
                            height="16"
                            fill="none"
                            stroke={active ? color : "currentColor"}
                            strokeWidth="1.5"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d={item.icon}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {item.label}
                          {active && (
                            <div
                              className="ml-auto w-1.5 h-1.5 rounded-full"
                              style={{ background: color }}
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="fixed top-0 left-0 right-0 z-50 h-16 glass-strong">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
        </header>
      }
    >
      <NavContent />
    </Suspense>
  );
}
