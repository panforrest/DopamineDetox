"use client";

import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, Zap, BarChart3 } from "lucide-react";
import { AnalyzedPost, ManipulationType, MANIPULATION_LABELS } from "@/lib/types";

interface ScoreDashboardProps {
  posts: AnalyzedPost[];
}

function getGradeInfo(score: number) {
  if (score >= 80) return { grade: "EXTREME", color: "text-toxic-red", bg: "bg-toxic-red", desc: "This feed is heavily engineered to manipulate your behavior." };
  if (score >= 60) return { grade: "HIGH", color: "text-toxic-orange", bg: "bg-toxic-orange", desc: "Significant manipulation detected across most posts." };
  if (score >= 40) return { grade: "MODERATE", color: "text-toxic-yellow", bg: "bg-toxic-yellow", desc: "Several posts use manipulation to boost engagement." };
  return { grade: "LOW", color: "text-clean-green", bg: "bg-clean-green", desc: "This feed has relatively low manipulation." };
}

export function ScoreDashboard({ posts }: ScoreDashboardProps) {
  const avgScore = Math.round(
    posts.reduce((sum, p) => sum + p.dopamineScore, 0) / posts.length
  );

  const maxPost = posts.reduce((max, p) =>
    p.dopamineScore > max.dopamineScore ? p : max
  );

  const techniqueCounts: Record<string, number> = {};
  posts.forEach((p) =>
    p.manipulationTags.forEach((tag) => {
      techniqueCounts[tag.type] = (techniqueCounts[tag.type] || 0) + 1;
    })
  );

  const sortedTechniques = Object.entries(techniqueCounts)
    .sort(([, a], [, b]) => b - a);

  const topTechnique = sortedTechniques[0];
  const totalTags = posts.reduce((sum, p) => sum + p.manipulationTags.length, 0);
  const grade = getGradeInfo(avgScore);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <div className="rounded-2xl border border-card-border bg-card overflow-hidden">
        {/* Top section — big score */}
        <div className="relative flex flex-col items-center px-6 py-8 sm:py-10">
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className={`h-40 w-40 rounded-full ${grade.bg}/10 blur-[80px]`} />
          </div>

          <p className="relative mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
            Feed Toxicity Score
          </p>

          {/* Animated score number */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            className="relative mb-2"
          >
            <span className={`text-7xl font-black tabular-nums ${grade.color}`}>
              {avgScore}
            </span>
            <span className="text-2xl text-muted">/100</span>
          </motion.div>

          {/* Grade badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`mb-3 rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-widest ${grade.color} border-current/20`}
          >
            {grade.grade} MANIPULATION
          </motion.div>

          <p className="max-w-md text-center text-sm text-muted">
            {grade.desc}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-px border-t border-card-border bg-card-border sm:grid-cols-4">
          <StatCard
            icon={<BarChart3 className="h-4 w-4 text-dopamine-purple" />}
            label="Posts Analyzed"
            value={String(posts.length)}
            delay={0.1}
          />
          <StatCard
            icon={<Zap className="h-4 w-4 text-toxic-orange" />}
            label="Techniques Found"
            value={String(totalTags)}
            delay={0.2}
          />
          <StatCard
            icon={<TrendingUp className="h-4 w-4 text-toxic-red" />}
            label="Most Common"
            value={
              topTechnique
                ? MANIPULATION_LABELS[topTechnique[0] as ManipulationType] ||
                  topTechnique[0]
                : "—"
            }
            delay={0.3}
          />
          <StatCard
            icon={<AlertTriangle className="h-4 w-4 text-toxic-red" />}
            label="Highest Score"
            value={`${maxPost.dopamineScore} — @${maxPost.author}`}
            delay={0.4}
          />
        </div>

        {/* Technique breakdown bars */}
        {sortedTechniques.length > 0 && (
          <div className="border-t border-card-border px-6 py-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">
              Manipulation Techniques Breakdown
            </p>
            <div className="space-y-2.5">
              {sortedTechniques.map(([type, count], i) => {
                const pct = Math.round((count / posts.length) * 100);
                return (
                  <motion.div
                    key={type}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.05 }}
                  >
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium">
                        {MANIPULATION_LABELS[type as ManipulationType] || type}
                      </span>
                      <span className="text-muted">
                        {count}/{posts.length} posts ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-background">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          duration: 0.8,
                          delay: 0.3 + i * 0.05,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-toxic-red via-toxic-orange to-toxic-yellow"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function StatCard({
  icon,
  label,
  value,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
      className="flex flex-col items-center gap-1.5 bg-card px-4 py-4"
    >
      {icon}
      <span className="text-[11px] uppercase tracking-wide text-muted">
        {label}
      </span>
      <span className="text-sm font-bold text-center">{value}</span>
    </motion.div>
  );
}
