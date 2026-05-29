import { db } from "@/lib/db";
import { TopicPhase } from "@prisma/client";

export async function getOverviewStats() {
  const topics = await db.topic.findMany();
  const totalTopics = topics.length;
  const mastered = topics.filter((t) => t.currentPhase === TopicPhase.COMPLETE).length;
  const learning = topics.filter((t) => t.currentPhase !== TopicPhase.COMPLETE).length;
  const struggling = topics.filter((t) => t.easinessFactor < 1.8).length;

  const avgEF = totalTopics > 0
    ? Number((topics.reduce((sum, t) => sum + t.easinessFactor, 0) / totalTopics).toFixed(2))
    : 0;

  const retentionScore = totalTopics > 0
    ? Math.round((mastered / totalTopics) * 100)
    : 0;

  const dueTodayTopics = topics.filter((t) => t.currentPhase === TopicPhase.COMPLETE).filter((t) => {
    const today = new Date();
    const d = new Date(t.nextReviewDate);
    d.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return d <= today;
  }).length;

  return {
    totalTopics,
    averageEasinessFactor: avgEF,
    retentionScore,
    dueTodayTopics,
    categories: { mastered, learning, struggling },
  };
}
