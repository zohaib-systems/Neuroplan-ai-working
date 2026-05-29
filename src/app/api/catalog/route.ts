import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const courses = await db.catalogCourse.findMany({
      include: {
        chapters: {
          orderBy: { position: "asc" },
          include: {
            topics: {
              orderBy: { position: "asc" },
            },
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(courses);
  } catch (error) {
    console.error("Catalog fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch catalog" }, { status: 500 });
  }
}
