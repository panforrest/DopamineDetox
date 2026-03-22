import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";
import { NextResponse } from "next/server";

const manipulationTypeEnum = z.enum([
  "fomo",
  "social_proof",
  "outrage_bait",
  "vanity_metrics",
  "urgency",
  "emotional_manipulation",
  "engagement_bait",
  "fear_appeal",
]);

const batchSchema = z.object({
  posts: z.array(
    z.object({
      id: z.string(),
      manipulationTags: z.array(
        z.object({
          type: manipulationTypeEnum,
          label: z.string(),
          confidence: z.number().min(0).max(1),
          explanation: z.string(),
        })
      ),
      dopamineScore: z.number().min(0).max(100),
      detoxedContent: z.string(),
    })
  ),
});

const SYSTEM_PROMPT = `You are an expert in behavioral psychology and social media manipulation. For each post, identify manipulation techniques (fomo, social_proof, outrage_bait, vanity_metrics, urgency, emotional_manipulation, engagement_bait, fear_appeal), give a dopamine hijack score 0-100, and rewrite the content neutrally without any manipulation.`;

const MODEL_FALLBACKS = [
  "gemini-2.0-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
];

async function analyzeBatch(
  posts: { id: string; content: string; author: string }[]
): Promise<z.infer<typeof batchSchema>> {
  const postsText = posts
    .map((p) => `[${p.id}] @${p.author}: "${p.content}"`)
    .join("\n");

  for (const modelName of MODEL_FALLBACKS) {
    try {
      const { object } = await generateObject({
        model: google(modelName),
        schema: batchSchema,
        system: SYSTEM_PROMPT,
        prompt: `Analyze these posts:\n\n${postsText}`,
      });
      return object;
    } catch (err: unknown) {
      const isRateLimit =
        err instanceof Error &&
        (err.message.includes("429") ||
          err.message.includes("RESOURCE_EXHAUSTED") ||
          err.message.includes("quota"));

      if (isRateLimit) {
        console.log(`Rate limited on ${modelName}, trying next model...`);
        continue;
      }
      throw err;
    }
  }
  throw new Error(
    "All models rate limited. Please wait a minute and try again."
  );
}

export async function POST(request: Request) {
  try {
    const { posts } = await request.json();

    if (!posts || !Array.isArray(posts)) {
      return NextResponse.json(
        { error: "Posts array is required" },
        { status: 400 }
      );
    }

    const BATCH_SIZE = 4;
    const allResults: z.infer<typeof batchSchema>["posts"] = [];

    for (let i = 0; i < posts.length; i += BATCH_SIZE) {
      const batch = posts.slice(i, i + BATCH_SIZE);
      const result = await analyzeBatch(batch);
      allResults.push(...result.posts);

      if (i + BATCH_SIZE < posts.length) {
        await new Promise((r) => setTimeout(r, 2000));
      }
    }

    return NextResponse.json({ posts: allResults });
  } catch (error) {
    console.error("Analysis error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to analyze posts";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
