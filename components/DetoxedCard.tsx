"use client";

import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Repeat2,
  BadgeCheck,
  Shield,
  Twitter,
  Instagram,
  Play,
} from "lucide-react";
import { AnalyzedPost } from "@/lib/types";

const platformIcons = {
  twitter: Twitter,
  instagram: Instagram,
  tiktok: Play,
};

interface DetoxedCardProps {
  post: AnalyzedPost;
  index: number;
}

export function DetoxedCard({ post, index }: DetoxedCardProps) {
  const PlatformIcon = platformIcons[post.platform];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-xl border border-clean-green/20 bg-card p-5"
    >
      {/* Header */}
      <div className="mb-3 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-clean-green/30 to-clean-blue/30 text-sm font-bold">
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
          <div className="flex items-center gap-1.5 rounded-full border border-clean-green/20 bg-clean-green/10 px-2.5 py-1">
            <Shield className="h-3 w-3 text-clean-green" />
            <span className="text-xs font-bold text-clean-green">Clean</span>
          </div>
          <PlatformIcon className="h-4 w-4 text-muted" />
        </div>
      </div>

      {/* Detoxed content */}
      <p className="mb-4 text-sm leading-relaxed text-foreground/90">
        {post.detoxedContent}
      </p>

      {/* Engagement metrics hidden / muted */}
      <div className="flex items-center gap-5 text-xs text-muted/50">
        <span className="flex items-center gap-1.5">
          <Heart className="h-3.5 w-3.5" />
          <span className="line-through">{post.likes}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <MessageCircle className="h-3.5 w-3.5" />
          <span className="line-through">{post.comments}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <Repeat2 className="h-3.5 w-3.5" />
          <span className="line-through">{post.shares}</span>
        </span>
        <span className="ml-auto text-[10px] italic text-clean-green/60">
          metrics hidden to reduce dopamine triggers
        </span>
      </div>
    </motion.div>
  );
}
