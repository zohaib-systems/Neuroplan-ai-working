import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { TopicPhase } from "@prisma/client";
import { calculateSM2 } from "@/lib/sm2";
import { z } from "zod";

const AdvanceBodySchema = z.object({
  toPhase: z.enum(["PRETEST", "STUDY", "RECALL", "QUIZ", "COMPLETE"]),
  quizScore: z.number().min(0).max(100).optional(),
});

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

function quizScoreToSM2Quality(score: number): number {
  if (score >= 90) return 5;
  if (score >= 75) return 4;
  return 3;
}

interface Params {
  params: Promise<{ topicId: string }>;
}

export async function POST(req: Request, { params }: Params) {
  try {
    const { topicId } = await params;
    const body = await req.json();
    const parsed = AdvanceBodySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const { toPhase, quizScore } = parsed.data;

    const topic = await db.topic.findUnique({ where: { id: topicId } });
    if (!topic) {
      return NextResponse.json({ error: "Topic not found" }, { status: 404 });
    }
    if (!topic.isUnlocked) {
      return NextResponse.json({ error: "Topic is locked" }, { status: 403 });
    }

    const ALLOWED_TRANSITIONS: Record<string, string[]> = {
      PRETEST: ["STUDY"],
      STUDY: ["RECALL"],
      RECALL: ["QUIZ"],
      QUIZ: ["COMPLETE", "STUDY"],
      COMPLETE: [],
    };

    const allowedNext = ALLOWED_TRANSITIONS[topic.currentPhase] ?? [];
    if (!allowedNext.includes(toPhase)) {
      return NextResponse.json(
        { error: `Cannot advance from ${topic.currentPhase} to ${toPhase}` },
        { status: 422 }
      );
    }

    if (toPhase === "COMPLETE") {
      if (quizScore === undefined) {
        return NextResponse.json({ error: "quizScore is required for COMPLETE" }, { status: 400 });
      }
      if (quizScore < 60) {
        return NextResponse.json({ error: "Quiz score must be >= 60 to complete" }, { status: 400 });
      }

      const quality = quizScoreToSM2Quality(quizScore);
      const sm2 = calculateSM2({
        quality,
        prevInterval: topic.interval,
        prevEF: topic.easinessFactor,
        repetitions: topic.repetitions,
      });

      const sm2Second = calculateSM2({
        quality,
        prevInterval: sm2.interval,
        prevEF: sm2.easinessFactor,
        repetitions: sm2.repetitions,
      });

      const sm2Third = calculateSM2({
        quality,
        prevInterval: sm2Second.interval,
        prevEF: sm2Second.easinessFactor,
        repetitions: sm2Second.repetitions,
      });

      const today = new Date();
      const nextReviewDate = addDays(today, sm2.interval);

      const cumulative1 = sm2.interval;
      const cumulative2 = cumulative1 + sm2Second.interval;
      const cumulative3 = cumulative2 + sm2Third.interval;

      const rd1 = addDays(today, cumulative1);
      const rd2 = addDays(today, cumulative2);
      const rd3 = addDays(today, cumulative3);

      const reviewDates = {
        review1: rd1.toISOString().split("T")[0],
        review2: rd2.toISOString().split("T")[0],
        review3: rd3.toISOString().split("T")[0],
      };

      const nextTopic = await db.topic.findFirst({
        where: {
          position: { gt: topic.position },
          isUnlocked: false,
        },
        orderBy: { position: "asc" },
      });

      await db.$transaction([
        db.topic.update({
          where: { id: topicId },
          data: {
            currentPhase: TopicPhase.COMPLETE,
            masteryScore: quizScore,
            interval: sm2.interval,
            easinessFactor: sm2.easinessFactor,
            repetitions: sm2.repetitions,
            nextReviewDate,
            reviewDate1: rd1,
            reviewDate2: rd2,
            reviewDate3: rd3,
          },
        }),
        db.quizAttempt.create({
          data: { topicId, score: Math.round(quizScore), passed: true },
        }),
        db.reviewLog.create({
          data: { topicId, qualityScore: quality },
        }),
        ...(nextTopic ? [db.topic.update({ where: { id: nextTopic.id }, data: { isUnlocked: true } })] : []),
      ]);

      return NextResponse.json({
        success: true,
        nextTopicId: nextTopic?.id ?? null,
        reviewDates,
      });
    }

    const updatedTopic = await db.topic.update({
      where: { id: topicId },
      data: { currentPhase: toPhase as TopicPhase },
    });

    return NextResponse.json({ success: true, topic: updatedTopic });
  } catch (error) {
    console.error("Advance API error:", error);
    return NextResponse.json({ error: "Failed to advance phase" }, { status: 500 });
  }
}
