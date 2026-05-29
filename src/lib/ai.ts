import Groq from "groq-sdk";
import { env } from "./config";

let client: Groq | null = null;

function getClient(): Groq {
  if (!client) {
    client = new Groq({ apiKey: env.GROQ_API_KEY });
  }
  return client;
}

export async function generateJson(prompt: string): Promise<string> {
  const groq = getClient();
  const response = await groq.chat.completions.create({
    model: env.GROQ_MODEL,
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });
  
  const textContent = response.choices[0]?.message?.content;
  return textContent || "";
}


