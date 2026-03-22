"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  ScanSearch,
  Loader2,
  RotateCcw,
  AlertTriangle,
  Shield,
  Info,
  Clipboard,
  Sparkles,
} from "lucide-react";
import { ManipulationType, MANIPULATION_COLORS } from "@/lib/types";

interface ManipulationTag {
  type: ManipulationType;
  label: string;
  confidence: number;
  explanation: string;
}

interface AnalysisResult {
  manipulationTags: ManipulationTag[];
  dopamineScore: number;
  detoxedContent: string;
  summary: string;
}

const colorClasses: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  "toxic-red": {
    bg: "bg-toxic-red/15",
    text: "text-toxic-red",
    border: "border-toxic-red/30",
  },
  "toxic-orange": {
    bg: "bg-toxic-orange/15",
    text: "text-toxic-orange",
    border: "border-toxic-orange/30",
  },
  "toxic-yellow": {
    bg: "bg-toxic-yellow/15",
    text: "text-toxic-yellow",
    border: "border-toxic-yellow/30",
  },
  "dopamine-purple": {
    bg: "bg-dopamine-purple/15",
    text: "text-dopamine-purple",
    border: "border-dopamine-purple/30",
  },
};

function getScoreColor(score: number) {
  if (score >= 70) return "text-toxic-red";
  if (score >= 40) return "text-toxic-orange";
  if (score >= 20) return "text-toxic-yellow";
  return "text-clean-green";
}

function getScoreLabel(score: number) {
  if (score >= 80) return "EXTREME";
  if (score >= 60) return "HIGH";
  if (score >= 40) return "MODERATE";
  if (score >= 20) return "LOW";
  return "MINIMAL";
}

const EXAMPLE_POSTS = [
  "Just made $50K in a week with this ONE trick. Most people will scroll past this. The 1% won't. Thread 🧵👇",
  "If you're not waking up at 4AM, you're already behind. Tag someone who needs to hear this. 💪🔥",
  "BREAKING: They don't want you to see this. RT before it gets deleted. 🚨",
  "This product changed my life in 3 days. Only 5 left in stock! Link in bio before it sells out 😭✨",
];

export default function PastePage() {
  const [content, setContent] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedTag, setExpandedTag] = useState<string | null>(null);

  async function handleAnalyze() {
    if (!content.trim()) return;
    setAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/analyze-single", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: content.trim() }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || "Analysis failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to analyze. Check your API key and try again."
      );
    } finally {
      setAnalyzing(false);
    }
  }

  function handleReset() {
    setContent("");
    setResult(null);
    setError(null);
    setExpandedTag(null);
  }

  function handleExample(text: string) {
    setContent(text);
    setResult(null);
    setError(null);
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <div className="mx-auto max-w-3xl px-6">
          {/* Page header */}
          <div className="mb-8 text-center">
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Paste Your Own
            </h1>
            <p className="mx-auto max-w-lg text-muted">
              Paste any social media post, tweet, or caption. AI will instantly
              reveal its manipulation techniques and show you the detoxed
              version.
            </p>
          </div>

          {/* Input area */}
          <div className="mb-6">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Paste a social media post here..."
              rows={4}
              className="w-full resize-none rounded-xl border border-card-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted/50 focus:border-dopamine-purple/50 focus:outline-none focus:ring-1 focus:ring-dopamine-purple/30"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-muted">
                {content.length > 0
                  ? `${content.length} characters`
                  : "Try an example below"}
              </span>
              {content.length > 0 && !analyzing && (
                <button
                  onClick={handleReset}
                  className="text-xs text-muted transition-colors hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Example buttons */}
          {!result && (
            <div className="mb-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                Try an example
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {EXAMPLE_POSTS.map((example, i) => (
                  <button
                    key={i}
                    onClick={() => handleExample(example)}
                    className="rounded-lg border border-card-border bg-card p-3 text-left text-xs leading-relaxed text-muted transition-all hover:border-dopamine-purple/30 hover:text-foreground"
                  >
                    <Clipboard className="mb-1 h-3 w-3 text-dopamine-purple" />
                    {example.slice(0, 80)}...
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Analyze button */}
          <div className="mb-8 flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={analyzing || content.trim().length === 0}
              className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-dopamine-purple to-clean-blue px-8 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] disabled:opacity-50"
            >
              {analyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <ScanSearch className="h-4 w-4" />
                  Analyze This Post
                </>
              )}
            </button>
          </div>

          {/* Progress bar */}
          <AnimatePresence>
            {analyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mb-8"
              >
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-card-border">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-dopamine-purple via-clean-blue to-dopamine-purple"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ width: "50%" }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 rounded-xl border border-toxic-red/30 bg-toxic-red/10 px-4 py-3 text-center text-sm text-toxic-red"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {/* Score + Summary card */}
                <div className="rounded-2xl border border-card-border bg-card overflow-hidden">
                  <div className="flex flex-col items-center px-6 py-8">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                      Dopamine Hijack Score
                    </p>
                    <motion.div
                      initial={{ scale: 0.5 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        delay: 0.1,
                      }}
                      className="mb-2"
                    >
                      <span
                        className={`text-6xl font-black tabular-nums ${getScoreColor(result.dopamineScore)}`}
                      >
                        {result.dopamineScore}
                      </span>
                      <span className="text-xl text-muted">/100</span>
                    </motion.div>
                    <span
                      className={`mb-3 rounded-full border px-3 py-0.5 text-xs font-bold uppercase tracking-widest ${getScoreColor(result.dopamineScore)} border-current/20`}
                    >
                      {getScoreLabel(result.dopamineScore)} MANIPULATION
                    </span>
                    <p className="max-w-md text-center text-sm text-muted">
                      {result.summary}
                    </p>
                  </div>
                </div>

                {/* Manipulation tags */}
                {result.manipulationTags.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-card-border bg-card p-5"
                  >
                    <div className="mb-3 flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-toxic-red" />
                      <span className="text-sm font-semibold">
                        Manipulation Techniques Detected
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.manipulationTags.map((tag) => {
                        const color = MANIPULATION_COLORS[tag.type];
                        const classes =
                          colorClasses[color] || colorClasses["toxic-red"];
                        const isExpanded = expandedTag === tag.type;

                        return (
                          <button
                            key={tag.type}
                            onClick={() =>
                              setExpandedTag(isExpanded ? null : tag.type)
                            }
                            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-all ${classes.bg} ${classes.text} ${classes.border} hover:brightness-125`}
                          >
                            {tag.label}
                            <span className="opacity-60">
                              {Math.round(tag.confidence * 100)}%
                            </span>
                            <Info className="h-3 w-3 opacity-50" />
                          </button>
                        );
                      })}
                    </div>
                    <AnimatePresence>
                      {expandedTag && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 rounded-lg bg-background/50 px-3 py-2 text-xs leading-relaxed text-muted"
                        >
                          {
                            result.manipulationTags.find(
                              (t) => t.type === expandedTag
                            )?.explanation
                          }
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}

                {/* Split comparison */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="grid gap-4 sm:grid-cols-2"
                >
                  {/* Original */}
                  <div className="rounded-2xl border border-toxic-red/20 bg-card p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-toxic-red animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-toxic-red">
                        Original Post
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed">{content}</p>
                  </div>

                  {/* Detoxed */}
                  <div className="rounded-2xl border border-clean-green/20 bg-card p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <Shield className="h-3.5 w-3.5 text-clean-green" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-clean-green">
                        Detoxed Version
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {result.detoxedContent}
                    </p>
                  </div>
                </motion.div>

                {/* Try another */}
                <div className="flex justify-center pt-4">
                  <button
                    onClick={handleReset}
                    className="group flex items-center gap-2.5 rounded-full border border-card-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-muted"
                  >
                    <Sparkles className="h-4 w-4 text-dopamine-purple" />
                    Analyze Another Post
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}
