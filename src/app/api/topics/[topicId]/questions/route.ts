import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { env } from "@/lib/config";
import { generateJson } from "@/lib/ai";
import { QUESTION_GENERATION_PROMPT } from "@/lib/prompts";
import { z } from "zod";

const QuestionSchema = z.object({
  question: z.string().min(1),
  options: z.array(z.string().min(1)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().min(1),
});

export type GeneratedQuestion = z.infer<typeof QuestionSchema>;

function makeQuestionsSchema(type: "pretest" | "quiz") {
  if (type === "quiz") {
    return z.object({ questions: z.array(QuestionSchema).length(5) });
  }
  return z.object({ questions: z.array(QuestionSchema).min(3).max(5) });
}

const MAX_RETRIES = 2;

interface Params {
  params: Promise<{ topicId: string }>;
}

export async function POST(req: Request, { params }: Params) {
  try {
    const { topicId } = await params;
    const body = await req.json();
    const typeValidation = z.enum(["pretest", "quiz"]).safeParse(body?.type);
    if (!typeValidation.success) {
      return NextResponse.json({ error: "type must be \"pretest\" or \"quiz\"" }, { status: 400 });
    }
    const type = typeValidation.data;
    const count = type === "quiz" ? 5 : Math.floor(Math.random() * 3) + 3;
    const schema = makeQuestionsSchema(type);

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

    const prompt = QUESTION_GENERATION_PROMPT(topic.title, topic.description, count);
    let lastError: unknown;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        const responseText = await generateJson(prompt);
        const rawJson = JSON.parse(responseText.trim());
        const validated = schema.parse(rawJson);
        return NextResponse.json({ questions: validated.questions });
      } catch (e) {
        lastError = e;
        if (attempt < MAX_RETRIES) {
          console.warn(`Questions attempt ${attempt + 1} failed, retrying...`, e);
        }
      }
    }

    console.error("Questions API error after retries:", lastError);
    return NextResponse.json({ error: "Failed to generate questions. Please try again." }, { status: 500 });
  } catch (error) {
    console.error("Questions API error:", error);
    return NextResponse.json({ error: "Failed to generate questions. Please try again." }, { status: 500 });
  }
}
