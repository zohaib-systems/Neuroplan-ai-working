import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function GET() {
  try {
    const today = startOfDay(new Date());

    const topics = await db.topic.findMany({
      where: { currentPhase: "COMPLETE" },
      select: { nextReviewDate: true },
    });

    const count = topics.filter((t) => startOfDay(t.nextReviewDate) <= today).length;
    return NextResponse.json({ count });
  } catch {
    return NextResponse.json({ count: 0 });
  }
}
