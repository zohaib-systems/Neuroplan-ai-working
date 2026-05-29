import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { env } from "@/lib/config";
import { generateJson } from "@/lib/ai";
import { RECALL_ASSESSMENT_PROMPT } from "@/lib/prompts";
import { z } from "zod";

const RecallResponseSchema = z.object({
  score: z.number().min(0).max(100),
  feedback: z.string().min(1),
  strengths: z.array(z.string()).min(0).max(4),
  gaps: z.array(z.string()).min(0).max(4),
});

interface Params {
  params: Promise<{ topicId: string }>;
}

export async function POST(req: Request, { params }: Params) {
  try {
    const { topicId } = await params;
    const body = await req.json();
    const summaryText = typeof body?.summaryText === "string" ? body.summaryText.trim() : "";

    if (!summaryText) {
      return NextResponse.json({ error: "summaryText is required" }, { status: 400 });
    }

    const topic = await db.topic.findUnique({ where: { id: topicId } });
    if (!topic) {
      return NextResponse.json({ error: "Topic not found" }, { status: 404 });
    }
    if (!topic.isUnlocked) {
      return NextResponse.json({ error: "Topic is locked" }, { status: 403 });
    }

    if (!env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY is not configured" }, { status: 500 });
    }

    const prompt = RECALL_ASSESSMENT_PROMPT(topic.title, topic.description, summaryText);
    const responseText = await generateJson(prompt);

    const rawJson = JSON.parse(responseText.trim());
    const validated = RecallResponseSchema.parse(rawJson);

    await db.$transaction([
      db.recallAttempt.create({
        data: {
          topicId,
          summaryText,
          aiScore: validated.score,
          aiFeedback: validated.feedback,
        },
      }),
      db.topic.update({
        where: { id: topicId },
        data: { masteryScore: validated.score },
      }),
    ]);

    return NextResponse.json({
      score: validated.score,
      feedback: validated.feedback,
      strengths: validated.strengths,
      gaps: validated.gaps,
    });
  } catch (error) {
    console.error("Recall API error:", error);
    return NextResponse.json({ error: "Failed to assess recall. Please try again." }, { status: 500 });
  }
}
