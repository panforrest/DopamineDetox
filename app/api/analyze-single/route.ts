import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { z } from "zod";
import { NextResponse } from "next/server";

const singlePostSchema = z.object({
  manipulationTags: z.array(
    z.object({
      type: z.enum([
        "fomo",
        "social_proof",
        "outrage_bait",
        "vanity_metrics",
        "urgency",
        "emotional_manipulation",
        "engagement_bait",
        "fear_appeal",
      ]),
      label: z.string(),
      confidence: z.number().min(0).max(1),
      explanation: z.string(),
    })
  ),
  dopamineScore: z.number().min(0).max(100),
  detoxedContent: z.string(),
  summary: z
    .string()
    .describe(
      "A 1-2 sentence overall summary of how this post manipulates the reader"
    ),
});

const SYSTEM_PROMPT = `You are an expert in behavioral psychology and social media manipulation. Analyze the given social media post and identify ALL manipulation techniques. Be thorough and specific in your explanations. If the post has no manipulation, say so and give a low score.`;

const MODEL_FALLBACKS = [
  "gemini-2.0-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
];

export async function POST(request: Request) {
  try {
    const { content } = await request.json();

    if (!content || typeof content !== "string" || content.trim().length === 0) {
      return NextResponse.json(
        { error: "Post content is required" },
        { status: 400 }
      );
    }

    for (const modelName of MODEL_FALLBACKS) {
      try {
        const { object } = await generateObject({
          model: google(modelName),
          schema: singlePostSchema,
          system: SYSTEM_PROMPT,
          prompt: `Analyze this social media post:\n\n"${content.trim()}"`,
        });
        return NextResponse.json(object);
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

    return NextResponse.json(
      { error: "All models rate limited. Please wait a minute and try again." },
      { status: 429 }
    );
  } catch (error) {
    console.error("Single analysis error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to analyze post";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
