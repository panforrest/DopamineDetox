"use client";

import { motion } from "framer-motion";
import {
  ScanSearch,
  Columns2,
  Activity,
  Sparkles,
  Brain,
  MessageSquareWarning,
} from "lucide-react";

const features = [
  {
    icon: ScanSearch,
    title: "Feed Analyzer",
    description:
      "AI scans every post and classifies manipulation techniques — FOMO, social proof, outrage bait, vanity metrics, urgency triggers, and more.",
    color: "toxic-red",
  },
  {
    icon: Columns2,
    title: "Split-Screen View",
    description:
      "See your manipulated feed side-by-side with a detoxed version. The same content, stripped of every psychological trick.",
    color: "dopamine-purple",
  },
  {
    icon: Activity,
    title: "Dopamine Score",
    description:
      "Each post gets a 0–100 Dopamine Hijack Score showing how aggressively it's engineered to exploit your reward system.",
    color: "toxic-orange",
  },
  {
    icon: Sparkles,
    title: "Detoxed Rewrite",
    description:
      "AI rewrites manipulative posts as neutral, informational content — so you can see what the message actually is without the tricks.",
    color: "clean-green",
  },
  {
    icon: Brain,
    title: "Technique Breakdown",
    description:
      "Learn exactly which psychological techniques are used on you, with educational explanations of how each one works.",
    color: "clean-blue",
  },
  {
    icon: MessageSquareWarning,
    title: "Paste Your Own",
    description:
      "Paste any social media post or caption and get instant AI analysis of its manipulation techniques and dopamine impact.",
    color: "toxic-yellow",
  },
];

export function FeaturesSection() {
  return (
    <section id="how-it-works" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-muted">
            DopamineDetox uses AI to dissect social media posts and expose the
            psychological techniques designed to keep you scrolling.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-card-border bg-card p-6 transition-all hover:border-card-border/80 hover:bg-card/80"
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-${feature.color}/10`}
              >
                <feature.icon className={`h-5 w-5 text-${feature.color}`} />
              </div>
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
