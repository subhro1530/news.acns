"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import AdBanner from "./AdBanner";

const CATEGORY_COLORS = {
  technology: {
    bg: "rgba(59,130,246,0.15)",
    text: "#60a5fa",
    glow: "59,130,246",
  },
  cybersecurity: {
    bg: "rgba(239,68,68,0.15)",
    text: "#f87171",
    glow: "239,68,68",
  },
  "artificial intelligence": {
    bg: "rgba(139,92,246,0.15)",
    text: "#a78bfa",
    glow: "139,92,246",
  },
  business: {
    bg: "rgba(16,185,129,0.15)",
    text: "#34d399",
    glow: "16,185,129",
  },
  world: { bg: "rgba(245,158,11,0.15)", text: "#fbbf24", glow: "245,158,11" },
  science: { bg: "rgba(6,182,212,0.15)", text: "#22d3ee", glow: "6,182,212" },
  general: {
    bg: "rgba(107,114,128,0.15)",
    text: "#9ca3af",
    glow: "107,114,128",
  },
};

function getCatColor(cat) {
  return (
    CATEGORY_COLORS[(cat || "general").toLowerCase()] || CATEGORY_COLORS.general
  );
}

function timeAgo(date) {
  if (!date) return "";
  const ms = Date.now() - new Date(date).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

export default function FeaturedSection() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get("/api/news", {
          params: { category: "general", page: 1 },
        });
        setArticles((res.data.articles || []).slice(0, 5));
      } catch {
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) {
    return (
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-5">
          <div className="lg:col-span-3 rounded-2xl shimmer bg-surface min-h-[320px] lg:min-h-[520px]" />
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl shimmer bg-surface min-h-[150px]"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (articles.length === 0) return null;

  const [main, ...rest] = articles;
  const side = rest.slice(0, 3);
  const mainImg = main.image || main.urlToImage;
  const mainColor = getCatColor(main.category);

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-8 pb-4">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-5"
      >
        <div className="flex items-center gap-2">
          <div className="glow-dot" />
          <span className="text-[11px] font-bold text-red-400/80 uppercase tracking-widest">
            Breaking
          </span>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-red-500/20 to-transparent" />
        <span className="text-[11px] text-zinc-600">Top Stories</span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-5">
        {/* Main featured article */}
        <motion.a
          href={main.url || "#"}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-3 group relative rounded-2xl overflow-hidden min-h-[320px] lg:min-h-[520px] flex flex-col justify-end"
        >
          {/* Image */}
          {mainImg && (
            <img
              src={mainImg}
              alt=""
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}

          {/* Multi-layer gradient overlay */}
          <div className="absolute inset-0 featured-gradient" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

          {/* Decorative corner accent */}
          <div
            className="absolute top-0 left-0 w-32 h-32 opacity-40"
            style={{
              background: `radial-gradient(circle at top left, rgba(${mainColor.glow}, 0.3), transparent 70%)`,
            }}
          />

          {/* Content */}
          <div className="relative z-10 p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-2.5 mb-4">
              <span
                className="badge"
                style={{ background: mainColor.bg, color: mainColor.text }}
              >
                {main.category || "General"}
              </span>
              <span className="text-[11px] text-white/40 flex items-center gap-1.5">
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                {timeAgo(main.publishedAt)}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-[1.15] mb-3 line-clamp-3 group-hover:text-violet-100 transition-colors">
              {main.title}
            </h2>

            <p className="text-sm text-white/50 line-clamp-2 mb-4 max-w-xl hidden sm:block leading-relaxed">
              {main.description}
            </p>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-medium text-white/50 flex items-center gap-1.5">
                <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                  <svg
                    width="8"
                    height="8"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </div>
                {main.source?.name}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-violet-300/60 group-hover:text-violet-300 transition-colors">
                Read more
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </div>

          {/* Glass shine effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-tr from-transparent via-white/3 to-transparent" />
        </motion.a>

        {/* Side articles */}
        <div className="lg:col-span-2 grid grid-cols-1 gap-4 lg:gap-5">
          {side.map((article, i) => {
            const img = article.image || article.urlToImage;
            const color = getCatColor(article.category);
            return (
              <motion.a
                key={i}
                href={article.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden flex flex-col justify-end min-h-[140px] lg:flex-1"
              >
                {img && (
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                )}
                <div className="absolute inset-0 featured-side-gradient" />

                {/* Decorative number */}
                <div className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-[11px] font-bold text-white/60">
                  {i + 2}
                </div>

                <div className="relative z-10 p-4 lg:p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="badge text-[9px]"
                      style={{ background: color.bg, color: color.text }}
                    >
                      {article.category || "General"}
                    </span>
                  </div>
                  <h3 className="text-[13px] sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-violet-100 transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-2 text-[10px] text-white/35 mt-2">
                    <span>{article.source?.name}</span>
                    <span className="w-0.5 h-0.5 rounded-full bg-white/30" />
                    <span>{timeAgo(article.publishedAt)}</span>
                  </div>
                </div>

                {/* Hover shine */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-tr from-transparent via-white/3 to-transparent" />
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Ad banner after featured */}
      <div className="mt-6">
        <AdBanner
          slot="after-featured-inline"
          format="auto"
          className="ad-container-leaderboard"
        />
      </div>
    </section>
  );
}
