export type ManipulationType =
  | "fomo"
  | "social_proof"
  | "outrage_bait"
  | "vanity_metrics"
  | "urgency"
  | "emotional_manipulation"
  | "engagement_bait"
  | "fear_appeal";

export interface ManipulationTag {
  type: ManipulationType;
  label: string;
  confidence: number;
  explanation: string;
}

export interface FeedPost {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  platform: "twitter" | "instagram" | "tiktok";
  content: string;
  image?: string;
  likes: string;
  comments: string;
  shares: string;
  timeAgo: string;
  verified: boolean;
}

export interface AnalyzedPost extends FeedPost {
  manipulationTags: ManipulationTag[];
  dopamineScore: number;
  detoxedContent: string;
  analysisComplete: boolean;
}

export const MANIPULATION_COLORS: Record<ManipulationType, string> = {
  fomo: "toxic-orange",
  social_proof: "toxic-yellow",
  outrage_bait: "toxic-red",
  vanity_metrics: "dopamine-purple",
  urgency: "toxic-red",
  emotional_manipulation: "toxic-orange",
  engagement_bait: "toxic-yellow",
  fear_appeal: "toxic-red",
};

export const MANIPULATION_LABELS: Record<ManipulationType, string> = {
  fomo: "FOMO",
  social_proof: "Social Proof",
  outrage_bait: "Outrage Bait",
  vanity_metrics: "Vanity Metrics",
  urgency: "Urgency",
  emotional_manipulation: "Emotional Manipulation",
  engagement_bait: "Engagement Bait",
  fear_appeal: "Fear Appeal",
};
