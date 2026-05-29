import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";
import { TopicPhase } from "@prisma/client";

const SaveSyllabusBodySchema = z.object({
  topics: z
    .array(
      z.object({
        title: z.string().min(2).max(100),
        description: z.string().min(10).max(500),
        difficulty: z.number().int().min(1).max(5),
      })
    )
    .min(1),
});

export async function POST(req: Request) {
  try {
    const rawBody = await req.json();
    const parseResult = SaveSyllabusBodySchema.safeParse(rawBody);
    
    if (!parseResult.success) {
      const firstError = parseResult.error.issues[0];
      const message = firstError?.message ?? "Invalid request body";
      return NextResponse.json({ error: message }, { status: 400 });
    }

    const { topics } = parseResult.data;
    const existingCount = await db.topic.count();

    const savedTopics = await db.$transaction(
      topics.map((t, index) =>
        db.topic.create({
          data: {
            title: t.title,
            description: t.description,
            difficulty: t.difficulty,
            easinessFactor: 2.5,
            nextReviewDate: new Date(),
            isUnlocked: existingCount === 0 && index === 0,
            currentPhase: TopicPhase.PRETEST,
            masteryScore: 0,
            position: existingCount + index,
          },
        })
      )
    );

    return NextResponse.json({ success: true, count: savedTopics.length });
  } catch (error) {
    console.error("Database save error:", error);
    return NextResponse.json({ error: "Failed to save to database" }, { status: 500 });
  }
}
