export const SYLLABUS_PARSER_PROMPT = `
  You are an expert Academic Architect.
  Analyze the attached syllabus and break it into Atomic Learning Units (ALUs).

  RULES:
  1. Each ALU must be a specific concept that can be studied in 15-30 minutes.
  2. Estimate a difficulty score from 1 (easy) to 5 (complex).
  3. Identify prerequisites in a logical sequence.
  4. OUTPUT ONLY VALID JSON in this format:
  {
    "subjects": [
      {
        "title": "Topic Name",
        "description": "Short summary",
        "difficulty": 3
      }
    ]
  }
`;

export const QUESTION_GENERATION_PROMPT = (title: string, description: string, count: number) => `You are an expert instructional designer creating assessment questions.

Generate exactly ${count} multiple-choice questions for the following topic.

Topic title: ${title}
Topic description: ${description}

Rules:
1. Each question must test understanding, not just recall of terms.
2. Questions should range from conceptual to application-based.
3. Each question must have exactly 4 answer options (A, B, C, D).
4. correctIndex is 0-based (0 = first option, 1 = second, 2 = third, 3 = fourth).
5. The explanation should be 1-2 sentences explaining why the correct answer is right.
6. OUTPUT ONLY valid JSON in this exact format:
{
  "questions": [
    {
      "question": "...",
      "options": ["...", "...", "...", "..."],
      "correctIndex": 0,
      "explanation": "..."
    }
  ]
}`;

export const RECALL_ASSESSMENT_PROMPT = (title: string, description: string, summaryText: string) => `You are an expert tutor assessing a student's active recall of a topic.

Topic title: ${title}
Topic description: ${description}

Student's recall attempt:
"""
${summaryText}
"""

Assess the student's recall attempt and provide:
1. A score from 0 to 100 (0 = recalled nothing relevant, 100 = comprehensive and accurate).
2. A brief overall feedback message (2-3 sentences, warm and encouraging tone).
3. A list of 1-4 specific strengths (things recalled correctly or well-explained).
4. A list of 1-4 specific gaps (important concepts missed or misunderstood).

If the recall attempt is too short or empty, give a low score with helpful guidance.

OUTPUT ONLY valid JSON in this exact format:
{
  "score": 75,
  "feedback": "...",
  "strengths": ["...", "..."],
  "gaps": ["...", "..."]
}`;

export const STUDY_NOTES_PROMPT = (title: string, description: string) => `You are an expert educator creating concise, memorable study notes.

Generate clear study notes for the following topic as bullet-point key concepts.
Focus on the most important principles, facts, and ideas a student must understand.

Topic title: ${title}
Topic description: ${description}

Rules:
1. Generate 5 to 8 key concept bullet points.
2. Each bullet point should be 1-2 sentences: specific, clear, and memorable.
3. Order them logically - foundational concepts first.
4. Avoid generic statements; be precise and educational.
5. OUTPUT ONLY valid JSON in this exact format:
{
  "notes": [
    "Key concept explained clearly and specifically.",
    "Another important principle with a helpful detail."
  ]
}`;
