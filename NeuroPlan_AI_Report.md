# NeuroPlan AI — Comprehensive Product & Investment Report

---

## Executive Summary

NeuroPlan AI is a next-generation AI-powered learning platform that transforms how students and professionals retain knowledge. By combining Google Gemini's generative AI with clinically proven cognitive neuroscience techniques — specifically the SuperMemo-2 (SM-2) spaced repetition algorithm — NeuroPlan AI converts static course syllabi and study materials into dynamic, personalised 4-phase learning journeys.

The platform addresses a fundamental problem in modern education: information overload without retention. Students spend enormous time consuming content but retain very little. NeuroPlan AI automates the science of learning, turning passive study into active, measurable mastery.

---

## 1. The Problem

### Information Without Retention
- The average student forgets **70% of new information within 24 hours** (Ebbinghaus Forgetting Curve).
- Traditional learning tools (PDFs, lecture notes, YouTube) deliver content but provide no mechanism for long-term retention.
- Students face massive syllabi with no structured approach to prioritisation or review scheduling.
- Flashcard apps (e.g. Anki) are effective but require hours of manual card creation and provide no content generation or AI assistance.

### Market Gap
Existing tools are either:
- **Passive** (note-taking apps, document readers) — no active recall enforcement
- **Manual** (Anki, Quizlet) — require significant user effort to set up
- **Generalist** (ChatGPT) — no structured learning loop or progress tracking

NeuroPlan AI fills the gap: **AI-generated content + neuroscience-backed retention mechanics + zero manual setup**.

---

## 2. Product Overview

NeuroPlan AI is a web application built on Next.js 16 with a PostgreSQL database. Users interact through a clean, modern interface across five primary areas.

### Core Application Pages

| Route | Purpose |
|---|---|
| `/` | Landing page — value proposition and onboarding |
| `/dashboard` | Personal learning hub — mastery scores, streaks, due reviews |
| `/syllabus` | AI Syllabus Architect — upload and extract topics |
| `/catalog` | Pre-built expert courses — Biology, CS, Economics, Psychology |
| `/study/[topicId]` | The 4-phase study session interface |
| `/techniques` | Neuroscience explainer — the science behind the platform |

---

## 3. Core Features

### 3.1 AI Syllabus Architect
Users upload a course PDF or paste a text syllabus. Google Gemini parses it into **Atomic Learning Units (ALUs)** — individual topics each with a title, description, and difficulty rating (1–5 scale). The AI identifies prerequisite relationships and optimal sequencing.

**Output:** A structured list of topics the user can review, remove, or reorder before confirming. Topics are then saved to the database and the SM-2 scheduler begins managing their review cadence.

### 3.2 The 4-Phase Study Loop
Every topic follows a scientifically structured 4-phase learning cycle:

**Phase 1: Pre-Test (Prior Knowledge Activation)**
AI generates questions about the topic before the user has studied it. This activates existing schema and primes the brain for new information — a technique known as the "Testing Effect" in cognitive science.

**Phase 2: Study (Memory Palace + Notes)**
The platform presents AI-generated study notes structured as key concepts. A built-in Memory Palace (Method of Loci) guide helps the user spatially encode abstract concepts using vivid mental imagery anchored to familiar locations.

**Phase 3: Active Recall**
The user writes a free-form summary of everything they remember about the topic. Google Gemini evaluates the response against the topic content, identifying **strengths** (concepts correctly recalled) and **gaps** (missed or misunderstood concepts). This is the most neuroscientifically powerful phase — active retrieval strengthens memory consolidation dramatically more than passive re-reading.

**Phase 4: Final Quiz**
AI-generated multiple-choice or short-answer questions test mastery. A score of **60% or higher** is required to unlock the next topic in the sequence, ensuring foundational concepts are understood before progression.

### 3.3 Intelligent Spaced Repetition (SM-2 Algorithm)
Once a topic is completed, the SM-2 algorithm calculates when the user should next review it based on their performance:

- **Performance Score 3–5 (pass):** The review interval expands exponentially (Day 1 → Day 6 → Day 14 → ...). The Easiness Factor (EF) is adjusted upward for strong performance.
- **Performance Score 0–2 (fail):** Repetitions reset to 0 and the interval returns to Day 1.
- **Easiness Factor (EF):** A per-topic coefficient (default 2.5) that modulates interval growth based on consistent performance quality.

The dashboard surfaces **due reviews** each day, ensuring the user engages with topics at precisely the moment before forgetting — defeating the Forgetting Curve algorithmically.

### 3.4 Pre-Built Course Catalog
Four expert-curated courses are immediately available for enrolment without any syllabus upload:

| Course | Subject | Topics |
|---|---|---|
| Introduction to Biology | Biology | Cell Biology, Genetics, Evolution, Ecology, Physiology |
| Data Structures & Algorithms | Computer Science | Arrays, Trees, Graphs, Sorting, Dynamic Programming |
| Macroeconomics | Economics | Supply & Demand, Monetary Policy, GDP, Inflation |
| Cognitive Psychology | Psychology | Memory, Perception, Learning, Decision-Making |

Enrolling a course instantly creates all topics in the user's dashboard. The first topic is unlocked immediately; subsequent topics unlock as prerequisites are mastered.

### 3.5 Mastery Dashboard
The dashboard gives users a real-time snapshot of their learning progress:
- **Total Topics** — all active study units
- **Mastery Score** — aggregate performance across completed quizzes
- **Study Streak** — consecutive days of activity
- **Due Today** — topics the SM-2 algorithm has scheduled for review
- **Topics by Difficulty** — visual breakdown of easy / standard / hard material

---

## 4. Technology Architecture

### Stack Overview
| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, TypeScript) |
| Database | PostgreSQL via Prisma ORM |
| AI | Google Gemini (`@google/generative-ai`, `@google/genai`) |
| Styling | Tailwind CSS v4, Lucide React icons |
| Validation | Zod schema validation |
| Document Parsing | `pdf-parse` for syllabus PDF processing |
| Hosting | Replit Autoscale deployment |

### AI Pipeline
1. **Syllabus Parsing** — Gemini receives raw text/PDF content and returns structured JSON (topic title, description, difficulty, prerequisites) validated via Zod schema.
2. **Study Note Generation** — Given a topic, Gemini generates structured markdown notes with key concepts, definitions, and examples.
3. **Flashcard Generation** — Gemini produces front/back flashcard pairs from topic descriptions.
4. **Recall Assessment** — Gemini scores a user's free-text recall attempt against the topic content, returning a structured assessment with strengths, gaps, and a 0–5 quality score.
5. **Quiz Generation** — Gemini generates topic-appropriate questions calibrated to the difficulty rating.

### Database Schema
- **Topic** — Core study unit with SM-2 fields (`easinessFactor`, `interval`, `repetitions`, `nextReviewDate`, `mastery`, `unlocked`)
- **Flashcard** — Generated cards linked to topics
- **ReviewLog** — Historical record of each study session outcome
- **QuizAttempt** — Scored quiz results per topic
- **RecallAttempt** — Stored recall texts with AI feedback
- **CatalogCourse / CatalogChapter / CatalogTopic** — Pre-built course structure

---

## 5. Learning Science Foundation

NeuroPlan AI is not built on pedagogical opinions — it is built on peer-reviewed cognitive science.

### The Forgetting Curve (Ebbinghaus, 1885)
Without review, humans forget approximately 70% of new information within 24 hours. Spaced repetition — reviewing material at increasing intervals — is the only scientifically proven method to flatten this curve toward permanent retention.

### Active Recall (Roediger & Karpicke, 2006)
The "Testing Effect" demonstrates that attempting to retrieve information from memory (rather than re-reading) produces dramatically stronger long-term retention. NeuroPlan's Phase 3 Recall is designed entirely around this finding.

### The Method of Loci (Memory Palace)
A technique used by memory champions since ancient Greece. By associating abstract information with vivid spatial locations in an imagined environment, users leverage the brain's superior spatial and narrative memory systems.

### Interleaving & Desirable Difficulty
The platform's multi-phase structure and mandatory quiz thresholds introduce "desirable difficulty" — the phenomenon where studying is harder but more effective when content is varied and self-testing is required.

---

## 6. Competitive Landscape

| Platform | AI Generation | Spaced Repetition | Active Recall | Auto-Scheduling | Syllabus Import |
|---|---|---|---|---|---|
| **NeuroPlan AI** | Yes (Gemini) | Yes (SM-2) | Yes (AI-graded) | Yes | Yes (PDF + text) |
| Anki | No | Yes | Manual | Manual | No |
| Quizlet | Limited | No | No | No | Limited |
| Notion AI | Yes | No | No | No | No |
| Khanmigo | Yes | No | No | No | No |

NeuroPlan AI is the only platform that combines all five capabilities in a single product.

---

## 7. Business Model & Market Opportunity

### Target Market
**Primary:** University and college students (estimated 235 million globally)
**Secondary:** Professional learners, certification candidates, corporate training programmes

### Global EdTech Market
- Global EdTech market: **$254 billion (2024)**, projected to reach **$605 billion by 2027**
- AI in education segment: **$20 billion (2024)**, CAGR of 38%
- Online learning market: **$166 billion** with strong post-pandemic adoption

### Revenue Model (Proposed)
| Tier | Price | Features |
|---|---|---|
| Free | $0 | 3 active topics, 1 AI parse/month, catalog access |
| Pro | $12/month | Unlimited topics, unlimited AI parsing, all features |
| Institutional | Custom | Multi-seat, LMS integration, analytics dashboard |

### Unit Economics (Projected)
- Target CAC: < $15 (organic/SEO-led growth)
- Target LTV (Pro): $144/year average retention
- LTV:CAC ratio target: > 8x

---

## 8. Traction & Roadmap

### Current Status
- Fully functional MVP deployed on Replit Autoscale
- PostgreSQL database with complete schema
- 4 pre-built courses live in production
- AI integration active (Gemini)
- SM-2 algorithm implemented and tested

### 90-Day Roadmap
1. **User authentication** — Multi-user accounts with isolated dashboards
2. **Mobile responsive refinement** — Optimised study flow on mobile
3. **Analytics dashboard** — Per-topic retention curves, performance heatmaps
4. **Collaborative learning** — Shared syllabi, group study sessions

### 12-Month Roadmap
1. **Institutional API** — Bulk syllabus import, instructor dashboards
2. **Native mobile apps** — iOS and Android with offline study mode
3. **Marketplace** — User-contributed and expert-authored course catalog
4. **Integrations** — Canvas, Blackboard, Google Classroom LMS connectors

---

## 9. Investor Pitch Summary

### The Opportunity
The global student population is $255B+ TAM with minimal penetration by AI-native, retention-focused tools. Existing players are either AI-less (Anki) or retention-less (ChatGPT, Notion). NeuroPlan AI uniquely combines both.

### The Moat
- **Data flywheel:** Every recall attempt and quiz score produces training signal that can improve AI assessment accuracy over time.
- **Habit formation:** Daily SM-2 review schedules create strong daily active use — the holy grail of EdTech retention.
- **Content network effects:** As the catalog grows (user-contributed + expert-authored), the platform becomes more valuable for each new user.

### The Ask
Seeking **$500K–$1.5M pre-seed** to fund:
- Engineering team (2 FTEs)
- Go-to-market and content marketing
- Mobile app development
- LMS partnership integrations

### Why Now
- Generative AI costs have dropped 95% in 18 months — making per-request AI assessment economically viable at scale
- Post-pandemic digital-learning adoption is permanent
- University AI tool adoption is accelerating — early-mover advantage is compressible

---

## 10. Risk Factors

| Risk | Mitigation |
|---|---|
| Large platform competition (Google, OpenAI) | Deep SM-2 integration and study-loop UX are hard to replicate quickly in general-purpose tools |
| AI cost at scale | Gemini API is cost-efficient; caching and batching reduce per-user cost |
| Student churn after exams | Professional and certification market reduces seasonality |
| Academic integrity concerns | Platform is an active learning tool, not an answer generator |

---

*Report prepared: May 2026*
*NeuroPlan AI — Built on neuroscience. Powered by AI.*
