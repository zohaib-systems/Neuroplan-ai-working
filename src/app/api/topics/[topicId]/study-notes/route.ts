import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { env } from "@/lib/config";
import { generateJson } from "@/lib/ai";
import { STUDY_NOTES_PROMPT } from "@/lib/prompts";
import { z } from "zod";

const StudyNotesResponseSchema = z.object({
  notes: z.array(z.string().min(1)).min(3).max(10),
});

interface Params {
  params: Promise<{ topicId: string }>;
}

export async function GET(_req: Request, { params }: Params) {
  try {
    const { topicId } = await params;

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

    const prompt = STUDY_NOTES_PROMPT(topic.title, topic.description);
    const responseText = await generateJson(prompt);

    const rawJson = JSON.parse(responseText.trim());
    const validated = StudyNotesResponseSchema.parse(rawJson);

    return NextResponse.json({ notes: validated.notes });
  } catch (error) {
    console.error("Study notes API error:", error);
    return NextResponse.json({ error: "Failed to generate study notes. Please try again." }, { status: 500 });
  }
}
