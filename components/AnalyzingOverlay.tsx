"use client";

import { motion } from "framer-motion";
import { ScanSearch } from "lucide-react";

interface AnalyzingOverlayProps {
  index: number;
  total: number;
}

export function AnalyzingOverlay({ index, total }: AnalyzingOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/60 backdrop-blur-sm"
    >
      {/* Scanning line */}
      <motion.div
        className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-dopamine-purple to-transparent"
        initial={{ top: "0%" }}
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      />

      {/* Corner brackets */}
      <div className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-dopamine-purple/50 rounded-tl" />
      <div className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-dopamine-purple/50 rounded-tr" />
      <div className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-dopamine-purple/50 rounded-bl" />
      <div className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-dopamine-purple/50 rounded-br" />

      {/* Center label */}
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: [0.9, 1, 0.9] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="flex items-center gap-2 rounded-full bg-dopamine-purple/20 border border-dopamine-purple/30 px-4 py-2"
      >
        <ScanSearch className="h-4 w-4 text-dopamine-purple animate-pulse" />
        <span className="text-xs font-semibold text-dopamine-purple">
          Scanning {index + 1}/{total}
        </span>
      </motion.div>
    </motion.div>
  );
}
