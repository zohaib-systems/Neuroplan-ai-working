export const env = {
  GROQ_API_KEY: process.env.GROQ_API_KEY || "",
  GROQ_MODEL: process.env.GROQ_MODEL || "llama2-70b-4096",
  DB_URL: process.env.DATABASE_URL || "",
};

if (!env.GROQ_API_KEY) {
  console.warn("Warning: GROQ_API_KEY is missing in .env");
}


