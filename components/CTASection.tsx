"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-card-border bg-card p-12 text-center sm:p-16"
        >
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-toxic-red/10 blur-[80px]" />
            <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-clean-green/10 blur-[80px]" />
          </div>

          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-toxic-orange/30 bg-toxic-orange/10 px-4 py-1.5 text-sm text-toxic-orange">
              <Zap className="h-3.5 w-3.5" />
              Your feed is manipulating you right now
            </div>

            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to See the Truth?
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-muted">
              Try the analyzer on sample feeds or paste your own social media
              content. It takes seconds to see what&apos;s really going on
              behind the screen.
            </p>

            <Link
              href="/analyze"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-dopamine-purple to-clean-blue px-8 py-4 text-base font-semibold text-white transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            >
              Analyze a Feed Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
