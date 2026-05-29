import { env } from "./config";
import { generateJson } from "./ai";
import { SYLLABUS_PARSER_PROMPT } from "./prompts";
import { SyllabusResponseSchema } from "./validations/syllabus";

type ParserError = Error & { status?: number };

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error === "object" && error !== null) {
    const maybeStatus = (error as { status?: unknown; statusCode?: unknown }).status;
    if (typeof maybeStatus === "number") return maybeStatus;
    const maybeStatusCode = (error as { statusCode?: unknown }).statusCode;
    if (typeof maybeStatusCode === "number") return maybeStatusCode;
  }
  return undefined;
}

export async function parseSyllabus(rawText: string) {
  if (!env.GROQ_API_KEY) {
    const missingKeyError = new Error(
      "Missing GROQ_API_KEY. Add it to your .env file and restart the dev server."
    ) as ParserError;
    missingKeyError.status = 500;
    throw missingKeyError;
  }

  const prompt = `${SYLLABUS_PARSER_PROMPT}\n\nSyllabus text:\n${rawText}`;

  try {
    const responseText = await generateJson(prompt);
    const rawJson = JSON.parse(responseText);
    const validatedData = SyllabusResponseSchema.parse(rawJson);
    return validatedData;
  } catch (error: unknown) {
    console.error("Parsing or validation failed:", error);

    const status = getErrorStatus(error);
    if (status === 429) {
      const quotaError = new Error(
        "Groq API quota exceeded. Check billing or rate limits, then try again."
      ) as ParserError;
      quotaError.status = 429;
      throw quotaError;
    }

    if (status === 404) {
      const modelError = new Error(
        `Groq model '${env.GROQ_MODEL}' is unavailable. Set GROQ_MODEL in .env to a supported model.`
      ) as ParserError;
      modelError.status = 400;
      throw modelError;
    }

    const parseError = new Error(
      "The AI output did not match our required format. Please try again."
    ) as ParserError;
    parseError.status = 500;
    throw parseError;
  }
}
