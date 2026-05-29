import { NextResponse } from "next/server";
import { parseSyllabus } from "@/lib/parser";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const rawText = await file.text();
    const structuredData = await parseSyllabus(rawText);

    return NextResponse.json(structuredData);
  } catch (error: unknown) {
    console.error("Syllabus API error:", error);

    const status =
      typeof error === "object" &&
      error !== null &&
      typeof (error as { status?: unknown }).status === "number"
        ? ((error as { status?: number }).status ?? 500)
        : 500;

    const message =
      error instanceof Error && error.message ? error.message : "Failed to process syllabus";

    return NextResponse.json({ error: message }, { status });
  }
}
