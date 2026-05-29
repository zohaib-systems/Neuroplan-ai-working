import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { courseId } = await req.json();

    if (!courseId) {
      return NextResponse.json({ error: "courseId required" }, { status: 400 });
    }

    const course = await db.catalogCourse.findUnique({
      where: { id: courseId },
      include: {
        chapters: {
          orderBy: { position: "asc" },
          include: { topics: { orderBy: { position: "asc" } } },
        },
      },
    });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const allTopics = course.chapters.flatMap((ch) => ch.topics);

    const existingTitles = await db.topic.findMany({ select: { title: true } });
    const existingSet = new Set(existingTitles.map((t) => t.title));

    const newTopics = allTopics.filter((t) => !existingSet.has(t.title));

    if (newTopics.length === 0) {
      return NextResponse.json({ message: "All topics already in your dashboard", added: 0 });
    }

    const maxPosition = await db.topic.aggregate({ _max: { position: true } });
    const nextPosition = (maxPosition._max.position ?? -1) + 1;
    const existingCount = await db.topic.count();

    await db.topic.createMany({
      data: newTopics.map((t, i) => ({
        title: t.title,
        description: t.description,
        difficulty: t.difficulty,
        position: nextPosition + i,
        isUnlocked: existingCount === 0 && i === 0,
      })),
    });

    return NextResponse.json({ message: "Enrolled successfully", added: newTopics.length });
  } catch (error) {
    console.error("Enroll error:", error);
    return NextResponse.json({ error: "Failed to enroll" }, { status: 500 });
  }
}
