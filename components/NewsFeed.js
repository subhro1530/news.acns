"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import NewsCard from "./NewsCard";
import AdBanner from "./AdBanner";
import LoadingSkeleton from "./LoadingSkeleton";

const CATEGORY_LABELS = {
  technology: "Technology",
  cybersecurity: "Cybersecurity",
  "artificial intelligence": "Artificial Intelligence",
  business: "Business",
  world: "World",
  science: "Science",
};

const CATEGORY_ICONS = {
  technology:
    "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  cybersecurity:
    "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  "artificial intelligence":
    "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  business: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  world:
    "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  science:
    "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
};

export default function NewsFeed({ category = null, search = "" }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  const fetchArticles = useCallback(
    async (pageNum, append = false) => {
      if (pageNum === 1) setLoading(true);
      else setLoadingMore(true);
      try {
        const params = { page: pageNum };
        if (category) params.category = category;
        if (search) params.q = search;
        const res = await axios.get("/api/news", { params });
        const fetched = res.data.articles || [];
        setArticles((prev) => (append ? [...prev, ...fetched] : fetched));
        setHasMore(fetched.length >= 10);
      } catch {
        if (!append) setArticles([]);
        setHasMore(false);
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [category, search],
  );

  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchArticles(1);
  }, [fetchArticles]);

  // Infinite scroll
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !loading && !loadingMore) {
          const next = page + 1;
          setPage(next);
          fetchArticles(next, true);
        }
      },
      { rootMargin: "400px" },
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [page, hasMore, loading, loadingMore, fetchArticles]);

  const heading = category
    ? (CATEGORY_LABELS[category] || category) + " News"
    : search
      ? `Results for "${search}"`
      : "Latest News";

  const subtext =
    !category && !search
      ? "Stay updated with breaking stories from around the world"
      : null;

  const catIcon = category ? CATEGORY_ICONS[category] : null;

  const renderGrid = () => {
    const els = [];
    articles.forEach((article, i) => {
      els.push(<NewsCard key={`a-${i}`} article={article} index={i % 12} />);
      // Insert in-feed ad every 6 articles
      if ((i + 1) % 6 === 0) {
        els.push(
          <div key={`ad-${i}`} className="col-span-full">
            <AdBanner slot={`infeed-${Math.floor(i / 6)}`} format="fluid" />
          </div>,
        );
      }
    });
    return els;
  };

  return (
    <section id="news-feed" className="py-8">
      {/* Section Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          {catIcon ? (
            <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  d={catIcon}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ) : search ? (
            <div className="w-8 h-8 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          ) : (
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500/15 to-indigo-500/10 border border-violet-500/15 flex items-center justify-center">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="#a78bfa"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {heading}
            </h2>
            {subtext && (
              <p className="text-sm text-zinc-500 mt-0.5">{subtext}</p>
            )}
          </div>
        </div>
        <div className="section-divider mt-4" />
      </div>

      {/* Main content with sidebar */}
      <div className="flex gap-6">
        {/* Articles grid */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {loading ? (
              <LoadingSkeleton count={6} key="loading" />
            ) : articles.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border border-violet-500/15 flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    fill="none"
                    stroke="rgba(139,92,246,0.4)"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <p className="text-zinc-300 text-sm font-semibold mb-1">
                  No articles found
                </p>
                <p className="text-zinc-600 text-xs">
                  Try a different category or check back later
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={(category || "") + search}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {renderGrid()}
              </motion.div>
            )}
          </AnimatePresence>

          {loadingMore && (
            <div className="flex justify-center py-10">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
                <span className="text-xs text-zinc-500 font-medium">
                  Loading more stories...
                </span>
              </div>
            </div>
          )}

          <div ref={sentinelRef} className="h-4" />
        </div>

        {/* Sidebar ad - hidden on mobile */}
        <aside className="hidden xl:block w-[300px] shrink-0">
          <div className="sticky top-20 space-y-6">
            <AdBanner
              slot="sidebar-top"
              format="auto"
              className="ad-container-sidebar"
            />
            <AdBanner
              slot="sidebar-bottom"
              format="auto"
              className="ad-container-sidebar"
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
