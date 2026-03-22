"use client";

import { motion } from "framer-motion";

export function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="rounded-xl border border-card-border bg-card p-5"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-full bg-card-border" />
            <div className="flex-1">
              <div className="mb-1.5 h-3 w-28 animate-pulse rounded bg-card-border" />
              <div className="h-2.5 w-20 animate-pulse rounded bg-card-border/60" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full animate-pulse rounded bg-card-border/50" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-card-border/50" />
            <div className="h-3 w-3/4 animate-pulse rounded bg-card-border/50" />
          </div>
          <div className="mt-4 flex gap-5">
            <div className="h-3 w-12 animate-pulse rounded bg-card-border/40" />
            <div className="h-3 w-12 animate-pulse rounded bg-card-border/40" />
            <div className="h-3 w-12 animate-pulse rounded bg-card-border/40" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
