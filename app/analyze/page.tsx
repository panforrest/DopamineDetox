"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FeedCard } from "@/components/FeedCard";
import { DetoxedCard } from "@/components/DetoxedCard";
import { ScoreDashboard } from "@/components/ScoreDashboard";
import { MOCK_FEED } from "@/lib/mock-feed";
import { AnalyzedPost, FeedPost } from "@/lib/types";
import {
  ScanSearch,
  Loader2,
  RotateCcw,
  Columns2,
  List,
} from "lucide-react";

export default function AnalyzePage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [posts, setPosts] = useState<(FeedPost | AnalyzedPost)[]>(MOCK_FEED);
  const [analyzed, setAnalyzed] = useState(false);
  const [splitView, setSplitView] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    setAnalyzing(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          posts: MOCK_FEED.map((p) => ({
            id: p.id,
            content: p.content,
            author: p.author,
          })),
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || "Analysis failed");
      }

      const data = await response.json();

      const analyzedPosts: AnalyzedPost[] = MOCK_FEED.map((post) => {
        const analysis = data.posts.find(
          (a: { id: string }) => a.id === post.id
        );
        return {
          ...post,
          manipulationTags: analysis?.manipulationTags ?? [],
          dopamineScore: analysis?.dopamineScore ?? 0,
          detoxedContent: analysis?.detoxedContent ?? post.content,
          analysisComplete: true,
        };
      });

      setPosts(analyzedPosts);
      setAnalyzed(true);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to analyze feed. Check your API key and try again."
      );
    } finally {
      setAnalyzing(false);
    }
  }, []);

  function handleReset() {
    setPosts(MOCK_FEED);
    setAnalyzed(false);
    setError(null);
  }

  const analyzedPosts = posts.filter(
    (p): p is AnalyzedPost => "analysisComplete" in p && p.analysisComplete
  );

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20 pb-12">
        <motion.div
          layout
          className={`mx-auto px-6 ${analyzed && splitView ? "max-w-7xl" : "max-w-3xl"}`}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Page header */}
          <div className="mb-8 text-center">
            <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Feed Analyzer
            </h1>
            <AnimatePresence mode="wait">
              <motion.p
                key={analyzed ? "done" : analyzing ? "scanning" : "idle"}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="mx-auto max-w-2xl text-muted"
              >
                {analyzed
                  ? "Analysis complete. The left shows your manipulated feed. The right shows the same content \u2014 detoxed."
                  : analyzing
                    ? "AI is scanning each post for manipulation techniques..."
                    : "A simulated social media feed. Hit \"Analyze\" to let AI reveal the manipulation techniques hiding in every post."}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Action buttons */}
          <div className="mb-8 flex items-center justify-center gap-3">
            {analyzed ? (
              <>
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onClick={handleReset}
                  className="group flex items-center gap-2.5 rounded-full border border-card-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-muted"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 }}
                  onClick={() => setSplitView(!splitView)}
                  className="group flex items-center gap-2.5 rounded-full border border-dopamine-purple/30 bg-dopamine-purple/10 px-6 py-3 text-sm font-semibold text-dopamine-purple transition-all hover:bg-dopamine-purple/20"
                >
                  {splitView ? (
                    <>
                      <List className="h-4 w-4" />
                      Single View
                    </>
                  ) : (
                    <>
                      <Columns2 className="h-4 w-4" />
                      Split View
                    </>
                  )}
                </motion.button>
              </>
            ) : (
              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="group flex items-center gap-2.5 rounded-full bg-gradient-to-r from-dopamine-purple to-clean-blue px-8 py-3.5 text-sm font-semibold text-white transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] disabled:opacity-50"
              >
                {analyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    AI is analyzing your feed...
                  </>
                ) : (
                  <>
                    <ScanSearch className="h-4 w-4" />
                    Analyze This Feed
                  </>
                )}
              </button>
            )}
          </div>

          {/* Progress bar during analysis */}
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
                <p className="mt-2 text-center text-xs text-muted">
                  Processing posts in batches...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error message */}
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

          {/* Score Dashboard */}
          <AnimatePresence>
            {analyzed && analyzedPosts.length > 0 && (
              <ScoreDashboard posts={analyzedPosts} />
            )}
          </AnimatePresence>

          {/* Feed content */}
          <AnimatePresence mode="wait">
            {analyzed && splitView ? (
              /* ===== SPLIT-SCREEN VIEW ===== */
              <motion.div
                key="split"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Column headers */}
                <div className="mb-4 grid grid-cols-2 gap-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-2 rounded-xl border border-toxic-red/20 bg-toxic-red/5 px-4 py-2.5"
                  >
                    <div className="h-2.5 w-2.5 rounded-full bg-toxic-red animate-pulse" />
                    <span className="text-sm font-semibold text-toxic-red">
                      Raw Feed — Manipulation Exposed
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center gap-2 rounded-xl border border-clean-green/20 bg-clean-green/5 px-4 py-2.5"
                  >
                    <div className="h-2.5 w-2.5 rounded-full bg-clean-green" />
                    <span className="text-sm font-semibold text-clean-green">
                      Detoxed Feed — Clean Content
                    </span>
                  </motion.div>
                </div>

                {/* Split cards */}
                <div className="space-y-4">
                  {analyzedPosts.map((post, i) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
                      className="grid grid-cols-2 gap-6"
                    >
                      <FeedCard post={post} index={0} />
                      <DetoxedCard post={post} index={0} />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* ===== SINGLE VIEW ===== */
              <motion.div
                key="single"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                {posts.map((post, i) => (
                  <FeedCard
                    key={post.id}
                    post={post}
                    index={i}
                    scanning={analyzing}
                    totalPosts={posts.length}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}
