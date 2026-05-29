import { db } from "@/lib/db";
import { TopicPhase } from "@prisma/client";

export type DashboardTopic = {
  id: string;
  title: string;
  description: string;
  difficulty: number;
  easinessFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: Date;
  isUnlocked: boolean;
  currentPhase: TopicPhase;
  masteryScore: number;
  createdAt: Date;
};

export type DashboardData = {
  topics: DashboardTopic[];
  stats: {
    total: number;
    mastered: number;
    progressPercent: number;
    streak: number;
  };
  schedule: {
    today: DashboardTopic[];
    week: DashboardTopic[];
    month: DashboardTopic[];
  };
  strengths: DashboardTopic[];
  weaknesses: DashboardTopic[];
};

function startOfDay(date: Date): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function calculateStreak(logs: { createdAt: Date }[]): number {
  if (logs.length === 0) return 0;
  const days = new Set(logs.map((l) => startOfDay(l.createdAt).toISOString()));
  const today = startOfDay(new Date());
  const yesterday = addDays(today, -1);
  const startFrom = days.has(today.toISOString()) ? today : yesterday;
  let streak = 0;
  for (let i = 0; i <= 365; i++) {
    const d = addDays(startFrom, -i);
    if (days.has(d.toISOString())) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export async function getDashboardData(): Promise<DashboardData> {
  const [topics, reviewLogs] = await Promise.all([
    db.topic.findMany({ orderBy: { position: "asc" } }),
    db.reviewLog.findMany({
      select: { createdAt: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const today = startOfDay(new Date());
  const in7Days = addDays(today, 7);
  const in30Days = addDays(today, 30);

  const total = topics.length;
  const mastered = topics.filter((t) => t.currentPhase === TopicPhase.COMPLETE).length;
  const progressPercent = total > 0 ? Math.round((mastered / total) * 100) : 0;
  const streak = calculateStreak(reviewLogs);

  const completedTopics = topics.filter((t) => t.currentPhase === TopicPhase.COMPLETE);

  const scheduleToday = completedTopics.filter((t) => startOfDay(t.nextReviewDate) <= today);
  const scheduleWeek = completedTopics.filter((t) => {
    const d = startOfDay(t.nextReviewDate);
    return d > today && d <= in7Days;
  });
  const scheduleMonth = completedTopics.filter((t) => {
    const d = startOfDay(t.nextReviewDate);
    return d > in7Days && d <= in30Days;
  });

  const strengths = topics.filter((t) => t.easinessFactor > 2.8);
  const weaknesses = topics.filter(
    (t) => t.easinessFactor < 1.8 || (t.repetitions === 0 && t.masteryScore < 50)
  );

  return {
    topics,
    stats: { total, mastered, progressPercent, streak },
    schedule: { today: scheduleToday, week: scheduleWeek, month: scheduleMonth },
    strengths,
    weaknesses,
  };
}
