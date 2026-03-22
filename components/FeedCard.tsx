"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Repeat2,
  BadgeCheck,
  Twitter,
  Instagram,
  Play,
  AlertTriangle,
  Info,
} from "lucide-react";
import { AnalyzedPost, FeedPost, MANIPULATION_COLORS } from "@/lib/types";
import { AnalyzingOverlay } from "@/components/AnalyzingOverlay";
import { useState } from "react";

const platformIcons = {
  twitter: Twitter,
  instagram: Instagram,
  tiktok: Play,
};

const platformColors = {
  twitter: "text-[#1DA1F2]",
  instagram: "text-[#E4405F]",
  tiktok: "text-foreground",
};

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  "toxic-red": { bg: "bg-toxic-red/15", text: "text-toxic-red", border: "border-toxic-red/30" },
  "toxic-orange": { bg: "bg-toxic-orange/15", text: "text-toxic-orange", border: "border-toxic-orange/30" },
  "toxic-yellow": { bg: "bg-toxic-yellow/15", text: "text-toxic-yellow", border: "border-toxic-yellow/30" },
  "dopamine-purple": { bg: "bg-dopamine-purple/15", text: "text-dopamine-purple", border: "border-dopamine-purple/30" },
};

function getScoreColor(score: number) {
  if (score >= 70) return "text-toxic-red";
  if (score >= 40) return "text-toxic-orange";
  return "text-toxic-yellow";
}

function getScoreBg(score: number) {
  if (score >= 70) return "bg-toxic-red/10 border-toxic-red/20";
  if (score >= 40) return "bg-toxic-orange/10 border-toxic-orange/20";
  return "bg-toxic-yellow/10 border-toxic-yellow/20";
}

interface FeedCardProps {
  post: FeedPost | AnalyzedPost;
  index: number;
  scanning?: boolean;
  totalPosts?: number;
}

function isAnalyzed(post: FeedPost | AnalyzedPost): post is AnalyzedPost {
  return "analysisComplete" in post && post.analysisComplete;
}

export function FeedCard({ post, index, scanning = false, totalPosts = 8 }: FeedCardProps) {
  const PlatformIcon = platformIcons[post.platform];
  const analyzed = isAnalyzed(post);
  const [expandedTag, setExpandedTag] = useState<string | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`relative overflow-hidden rounded-xl border p-5 transition-colors ${
        analyzed
          ? "border-toxic-red/20 bg-card"
          : "border-card-border bg-card hover:border-card-border/80"
      }`}
    >
      {/* Scanning overlay */}
      <AnimatePresence>
        {scanning && <AnalyzingOverlay index={index} total={totalPosts} />}
      </AnimatePresence>
      {/* Header */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-dopamine-purple/30 to-clean-blue/30 text-sm font-bold">
            {post.avatar}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold">{post.author}</span>
              {post.verified && (
                <BadgeCheck className="h-3.5 w-3.5 text-clean-blue" />
              )}
            </div>
            <span className="text-xs text-muted">{post.handle}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Dopamine Score Badge */}
          <AnimatePresence>
            {analyzed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${getScoreBg(post.dopamineScore)}`}
              >
                <AlertTriangle className={`h-3 w-3 ${getScoreColor(post.dopamineScore)}`} />
                <span className={`text-xs font-bold ${getScoreColor(post.dopamineScore)}`}>
                  {post.dopamineScore}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
          <span className="text-xs text-muted">{post.timeAgo}</span>
          <PlatformIcon
            className={`h-4 w-4 ${platformColors[post.platform]}`}
          />
        </div>
      </div>

      {/* Content */}
      <p className="mb-3 text-sm leading-relaxed">{post.content}</p>

      {/* Manipulation Tags */}
      <AnimatePresence>
        {analyzed && post.manipulationTags.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.4 }}
            className="mb-3"
          >
            <div className="flex flex-wrap gap-1.5">
              {post.manipulationTags.map((tag) => {
                const color = MANIPULATION_COLORS[tag.type];
                const classes = colorClasses[color] || colorClasses["toxic-red"];
                const isExpanded = expandedTag === tag.type;

                return (
                  <button
                    key={tag.type}
                    onClick={() =>
                      setExpandedTag(isExpanded ? null : tag.type)
                    }
                    className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide transition-all ${classes.bg} ${classes.text} ${classes.border} hover:brightness-125`}
                  >
                    {tag.label}
                    <span className="opacity-60">
                      {Math.round(tag.confidence * 100)}%
                    </span>
                    <Info className="h-2.5 w-2.5 opacity-50" />
                  </button>
                );
              })}
            </div>

            {/* Expanded explanation */}
            <AnimatePresence>
              {expandedTag && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 rounded-lg bg-background/50 px-3 py-2 text-xs leading-relaxed text-muted"
                >
                  {post.manipulationTags.find((t) => t.type === expandedTag)
                    ?.explanation}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Engagement metrics */}
      <div className="flex items-center gap-5 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5" />
          {post.likes}
        </span>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="h-3.5 w-3.5" />
          {post.comments}
        </span>
        <span className="flex items-center gap-1.5">
          <Repeat2 className="h-3.5 w-3.5" />
          {post.shares}
        </span>
      </div>
    </motion.div>
  );
}
