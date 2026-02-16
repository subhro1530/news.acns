"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const CATEGORY_COLORS = {
  technology: {
    bg: "rgba(59,130,246,0.12)",
    text: "#60a5fa",
    glow: "59,130,246",
  },
  cybersecurity: {
    bg: "rgba(239,68,68,0.12)",
    text: "#f87171",
    glow: "239,68,68",
  },
  "artificial intelligence": {
    bg: "rgba(139,92,246,0.12)",
    text: "#a78bfa",
    glow: "139,92,246",
  },
  business: {
    bg: "rgba(16,185,129,0.12)",
    text: "#34d399",
    glow: "16,185,129",
  },
  world: { bg: "rgba(245,158,11,0.12)", text: "#fbbf24", glow: "245,158,11" },
  science: { bg: "rgba(6,182,212,0.12)", text: "#22d3ee", glow: "6,182,212" },
  general: {
    bg: "rgba(107,114,128,0.12)",
    text: "#9ca3af",
    glow: "107,114,128",
  },
};

function getCatColor(cat) {
  return (
    CATEGORY_COLORS[(cat || "general").toLowerCase()] || CATEGORY_COLORS.general
  );
}

export default function NewsCard({ article, index = 0 }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const title = article?.title || "Untitled";
  const description = article?.description || article?.content || "";
  const image = !imgError ? article?.image || article?.urlToImage : null;
  const source = article?.source?.name || article?.sourceName || "Unknown";
  const category = article?.category || "General";
  const url = article?.url || "#";
  const publishedAt = article?.publishedAt;
  const catColor = getCatColor(category);

  const timeAgo = useCallback(() => {
    if (!publishedAt) return "";
    const ms = Date.now() - new Date(publishedAt).getTime();
    const m = Math.floor(ms / 60000);
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h`;
    return `${Math.floor(h / 24)}d`;
  }, [publishedAt]);

  const handleSummarize = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (summary || loading) return;
    setLoading(true);
    try {
      const res = await axios.post("/api/summarize", {
        title,
        content: description,
        url,
      });
      setSummary(res.data.summary);
    } catch {
      setSummary("Could not generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.25),
        ease: "easeOut",
      }}
      className="card group flex flex-col"
    >
      {/* Image */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-[16/9] overflow-hidden"
      >
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.06]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-surface to-surface-2">
            <svg
              width="36"
              height="36"
              fill="none"
              stroke="rgba(139,92,246,0.12)"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M3 16l5-5 3 3 4-4 6 6" />
            </svg>
          </div>
        )}

        {/* Image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06060c]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Time badge on image */}
        {timeAgo() && (
          <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-white/80">
            {timeAgo()}
          </div>
        )}

        {/* Category color accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60"
          style={{
            background: `linear-gradient(90deg, ${catColor.text}, transparent)`,
          }}
        />
      </a>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Meta row */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="badge"
            style={{ background: catColor.bg, color: catColor.text }}
          >
            {category}
          </span>
          <div className="flex-1" />
          <span className="text-[10px] text-zinc-600 flex items-center gap-1">
            <div className="w-3.5 h-3.5 rounded-full bg-white/5 flex items-center justify-center">
              <svg width="8" height="8" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
              </svg>
            </div>
            {source}
          </span>
        </div>

        {/* Title */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-2.5"
        >
          <h3 className="text-[15px] font-bold text-zinc-100 leading-snug line-clamp-2 group-hover:text-white transition-colors">
            {title}
          </h3>
        </a>

        {/* Description */}
        <p className="text-[12px] text-zinc-500 leading-relaxed line-clamp-2 mb-4 flex-1">
          {description}
        </p>

        {/* AI Summary */}
        {summary && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mb-4 p-3.5 rounded-xl bg-gradient-to-br from-violet-500/8 to-indigo-500/5 border border-violet-500/15"
          >
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="w-4 h-4 rounded-md bg-violet-500/15 flex items-center justify-center">
                <svg
                  width="10"
                  height="10"
                  fill="none"
                  stroke="#a78bfa"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-violet-400 uppercase tracking-wider">
                AI Summary
              </span>
            </div>
            <p className="text-[12px] text-zinc-300 leading-relaxed">
              {summary}
            </p>
          </motion.div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3.5 border-t border-white/5">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-zinc-500 hover:text-white transition-colors flex items-center gap-1"
          >
            Read article
            <svg
              width="10"
              height="10"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <button
            onClick={handleSummarize}
            disabled={!!summary || loading}
            className={`text-[11px] font-semibold px-3 py-1.5 rounded-lg transition-all ${
              summary
                ? "text-emerald-400/70 bg-emerald-500/8"
                : loading
                  ? "text-violet-400/50 bg-violet-500/5"
                  : "text-violet-400 hover:bg-violet-500/12 hover:text-violet-300 cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-1.5">
                <svg
                  className="animate-spin w-3 h-3"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeDasharray="30 60"
                  />
                </svg>
                Summarizing...
              </span>
            ) : summary ? (
              <span className="flex items-center gap-1">
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
                Done
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Summarize
              </span>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
