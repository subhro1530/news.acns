"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";

export default function TrendingSection() {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const res = await axios.get("/api/news", {
          params: { category: "technology", page: 1 },
        });
        setTrending((res.data.articles || []).slice(0, 4));
      } catch {
        setTrending([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrending();
  }, []);

  if (loading) {
    return (
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card rounded-2xl h-56 shimmer bg-surface" />
          ))}
        </div>
      </section>
    );
  }

  if (!trending.length) return null;

  return (
    <section className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500/15 to-red-500/10 border border-orange-500/15 flex items-center justify-center">
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-white">
            Trending Now
          </h2>
        </div>
        <div className="flex-1 h-px bg-gradient-to-r from-orange-500/15 to-transparent ml-3" />
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {trending.map((article, i) => {
          const img = article.image || article.urlToImage;
          return (
            <motion.a
              key={i}
              href={article.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[4/3] sm:aspect-[16/10] relative overflow-hidden">
                {img ? (
                  <img
                    src={img}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-surface to-surface-2" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#06060c]/80 via-transparent to-transparent" />

                {/* Rank number */}
                <div className="absolute top-2.5 left-2.5 w-7 h-7 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center">
                  <span className="text-[11px] font-extrabold text-white">
                    {i + 1}
                  </span>
                </div>
              </div>
              <div className="p-3.5 sm:p-4">
                <h3 className="text-[11px] sm:text-[13px] font-bold text-zinc-200 leading-snug line-clamp-2 group-hover:text-white transition-colors">
                  {article.title}
                </h3>
                <p className="text-[9px] sm:text-[10px] text-zinc-500 mt-2 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-zinc-600" />
                  {article.source?.name || ""}
                </p>
              </div>
            </motion.a>
          );
        })}
      </div>

      <div className="section-divider mt-8 sm:mt-12" />
    </section>
  );
}
