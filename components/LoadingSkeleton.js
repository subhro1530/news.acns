"use client";

import { motion } from "framer-motion";

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="card"
        >
          <div className="aspect-[16/9] shimmer bg-surface" />
          <div className="p-5 space-y-3">
            <div className="flex justify-between">
              <div className="h-5 w-20 rounded-md shimmer bg-surface" />
              <div className="h-5 w-10 rounded-md shimmer bg-surface" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full rounded-md shimmer bg-surface" />
              <div className="h-4 w-4/5 rounded-md shimmer bg-surface" />
            </div>
            <div className="space-y-1.5">
              <div className="h-3 w-full rounded-md shimmer bg-surface" />
              <div className="h-3 w-2/3 rounded-md shimmer bg-surface" />
            </div>
            <div className="flex justify-between pt-3.5 border-t border-white/5">
              <div className="h-4 w-20 rounded-md shimmer bg-surface" />
              <div className="h-4 w-24 rounded-lg shimmer bg-surface" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
