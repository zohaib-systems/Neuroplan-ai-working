import { z } from "zod";
import { env } from "./config";
import { generateJson } from "./ai";

type TopicForFlashcards = {
  title: string;
  description: string;
};

type FlashcardGenError = Error & { status?: number };

const FlashcardSchema = z.object({
  front: z.string().min(1, "Flashcard front cannot be empty"),
  back: z.string().min(1, "Flashcard back cannot be empty"),
});

const FlashcardsResponseSchema = z.array(FlashcardSchema).min(3).max(5);

export type GeneratedFlashcard = z.infer<typeof FlashcardSchema>;

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error === "object" && error !== null) {
    const maybeStatus = (error as { status?: unknown; statusCode?: unknown }).status;
    if (typeof maybeStatus === "number") return maybeStatus;
    const maybeStatusCode = (error as { statusCode?: unknown }).statusCode;
    if (typeof maybeStatusCode === "number") return maybeStatusCode;
  }
  return undefined;
}

function parseJsonResponse(text: string): unknown {
  const trimmed = text.trim();
  if (trimmed.startsWith("```") && trimmed.endsWith("```")) {
    const withoutFence = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    return JSON.parse(withoutFence);
  }
  return JSON.parse(trimmed);
}

export async function generateFlashcardsForTopic(topic: TopicForFlashcards): Promise<GeneratedFlashcard[]> {
  if (!env.GROQ_API_KEY) {
    const missingKeyError = new Error(
      "Missing GROQ_API_KEY. Add it to your .env file and restart the dev server."
    ) as FlashcardGenError;
    missingKeyError.status = 500;
    throw missingKeyError;
  }

  const prompt = `You are an expert tutor and instructional designer.
Generate 3 to 5 high-quality flashcards for the topic below.

Topic title: ${topic.title}
Topic description: ${topic.description}

Rules:
1. Return ONLY valid JSON.
2. The JSON must be an array with 3 to 5 objects.
3. Each object must have string fields: "front" and "back".
4. "front" should be a clear question or recall prompt.
5. "back" should be concise, correct, and useful for active recall.
6. Avoid duplicate or near-duplicate flashcards.`;

  try {
    const responseText = await generateJson(prompt);
    const rawJson = parseJsonResponse(responseText);
    return FlashcardsResponseSchema.parse(rawJson);
  } catch (error: unknown) {
    console.error("Flashcard generation failed:", error);

    const status = getErrorStatus(error);
    if (status === 429) {
      const quotaError = new Error(
        "Groq API quota exceeded. Check billing or rate limits, then try again."
      ) as FlashcardGenError;
      quotaError.status = 429;
      throw quotaError;
    }

    if (status === 404) {
      const modelError = new Error(
        `Groq model '${env.GROQ_MODEL}' is unavailable. Set GROQ_MODEL in .env to a supported model.`
      ) as FlashcardGenError;
      modelError.status = 400;
      throw modelError;
    }

    const parseError = new Error(
      "The AI output did not match the required flashcard format. Please try again."
    ) as FlashcardGenError;
    parseError.status = 500;
    throw parseError;
  }
}

