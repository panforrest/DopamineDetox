"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Eye, Shield } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">
      {/* Animated background glows */}
      <div className="pointer-events-none absolute inset-0">
        {/* Toxic red glow — left side */}
        <motion.div
          className="absolute -left-32 top-1/4 h-[500px] w-[500px] rounded-full bg-toxic-red/15 blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Dopamine purple glow — center */}
        <motion.div
          className="absolute left-1/2 top-1/3 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-dopamine-purple/10 blur-[100px]"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        {/* Clean green glow — right side */}
        <motion.div
          className="absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full bg-clean-green/10 blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-2 rounded-full border border-dopamine-purple/30 bg-dopamine-purple/10 px-4 py-1.5 text-sm text-dopamine-purple"
        >
          <Eye className="h-3.5 w-3.5" />
          Grayscale Hackathon 2026 — Attention Track
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
        >
          See the{" "}
          <span className="bg-gradient-to-r from-toxic-red via-toxic-orange to-toxic-yellow bg-clip-text text-transparent">
            Manipulation
          </span>
          <br />
          Choose{" "}
          <span className="bg-gradient-to-r from-clean-blue to-clean-green bg-clip-text text-transparent">
            Clarity
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-10 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
        >
          Your social media feed is a slot machine engineered to hijack your
          dopamine system. DopamineDetox uses AI to reveal every manipulation
          technique in real-time — then shows you what your feed looks like
          without the tricks.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Link
            href="/analyze"
            className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-dopamine-purple to-clean-blue px-8 py-3.5 text-base font-semibold text-white transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
          >
            Analyze a Feed
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center justify-center gap-2 rounded-full border border-card-border px-8 py-3.5 text-base font-semibold text-foreground transition-all hover:border-muted hover:bg-card"
          >
            How It Works
          </a>
        </motion.div>
      </div>

      {/* Split-screen preview teaser */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7 }}
        className="relative z-10 mt-20 w-full max-w-5xl"
      >
        <div className="overflow-hidden rounded-2xl border border-card-border bg-card/50 backdrop-blur-sm">
          <div className="grid grid-cols-2">
            {/* Raw feed side */}
            <div className="border-r border-card-border p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-toxic-red" />
                <span className="text-xs font-semibold uppercase tracking-widest text-toxic-red">
                  Raw Feed
                </span>
              </div>
              <div className="space-y-3">
                {[
                  { tag: "FOMO", color: "toxic-orange" },
                  { tag: "Social Proof", color: "toxic-yellow" },
                  { tag: "Outrage Bait", color: "toxic-red" },
                ].map((item, i) => (
                  <motion.div
                    key={item.tag}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 + i * 0.15 }}
                    className="flex items-center gap-3 rounded-lg bg-background/50 p-3"
                  >
                    <div className="h-8 w-8 rounded-full bg-card-border" />
                    <div className="flex-1">
                      <div className="mb-1 h-2.5 w-3/4 rounded bg-card-border" />
                      <div className="h-2 w-1/2 rounded bg-card-border/50" />
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase bg-${item.color}/20 text-${item.color}`}
                    >
                      {item.tag}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Detoxed feed side */}
            <div className="p-6">
              <div className="mb-4 flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-clean-green" />
                <span className="text-xs font-semibold uppercase tracking-widest text-clean-green">
                  Detoxed Feed
                </span>
              </div>
              <div className="space-y-3">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 + i * 0.15 }}
                    className="flex items-center gap-3 rounded-lg bg-clean-green/5 border border-clean-green/10 p-3"
                  >
                    <div className="h-8 w-8 rounded-full bg-clean-green/20" />
                    <div className="flex-1">
                      <div className="mb-1 h-2.5 w-3/4 rounded bg-clean-green/15" />
                      <div className="h-2 w-1/2 rounded bg-clean-green/10" />
                    </div>
                    <span className="rounded-full bg-clean-green/20 px-2 py-0.5 text-[10px] font-bold uppercase text-clean-green">
                      Clean
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Fade at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </motion.div>
    </section>
  );
}
