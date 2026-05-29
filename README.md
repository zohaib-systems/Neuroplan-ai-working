# NeuroPlan AI

NeuroPlan AI turns syllabi into structured learning journeys powered by AI and the SM-2 spaced repetition algorithm. The app includes a multi-phase study flow, an AI syllabus parser, a course catalog, and a retention-focused dashboard.

## Requirements

- Node.js 20+
- PostgreSQL database
- Gemini API key

## Setup

1) Install dependencies:

```bash
npm install
```

2) Create a `.env` file (use `.env.example` as a template):

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
GEMINI_API_KEY="your-gemini-api-key"
GEMINI_MODEL="gemini-2.5-flash"
```

3) Generate the Prisma client and push the schema:

```bash
npm run db:generate
npm run db:push
```

4) Seed the course catalog (optional but recommended):

```bash
npm run db:seed
```

5) Start the dev server:

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Deployment Notes

- Ensure the production environment includes `DATABASE_URL`, `GEMINI_API_KEY`, and `GEMINI_MODEL`.
- Run `npm run db:generate` during build and ensure migrations are applied.
