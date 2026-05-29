import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Lock, ArrowLeft, GraduationCap } from "lucide-react";
import Link from "next/link";
import StudyFlowClient from "@/components/study/StudyFlowClient";

interface Props {
  params: Promise<{ topicId: string }>;
}

export const dynamic = "force-dynamic";

const DIFF_COLORS = [
  "",
  "from-emerald-500 to-teal-500",
  "from-sky-500 to-indigo-500",
  "from-amber-500 to-orange-400",
  "from-orange-500 to-rose-500",
  "from-rose-500 to-red-500",
];
const DIFF_LABELS = ["", "Easy", "Moderate", "Standard", "Hard", "Expert"];

export default async function StudyPage({ params }: Props) {
  const { topicId } = await params;

  const topic = await db.topic.findUnique({
    where: { id: topicId },
    include: {
      flashcards: {
        orderBy: { createdAt: "asc" },
        select: { id: true, topicId: true, front: true, back: true },
      },
    },
  });

  if (!topic) return notFound();

  const gradient = DIFF_COLORS[topic.difficulty] ?? DIFF_COLORS[3];
  const diffLabel = DIFF_LABELS[topic.difficulty] ?? "Standard";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/10">
      <div className={`relative overflow-hidden bg-gradient-to-r ${gradient || "from-sky-600 to-indigo-600"} px-8 py-8`}>
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 60%, white 1px, transparent 1px)",
            backgroundSize: "35px 35px",
          }}
        />
        <div className="relative">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-white text-xs font-medium transition-colors mb-3"
          >
            <ArrowLeft size={13} /> Dashboard
          </Link>
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-white/20 rounded-xl backdrop-blur-sm border border-white/25 shrink-0">
              <GraduationCap size={22} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-extrabold text-white tracking-tight leading-tight">{topic.title}</h1>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-white/60 text-xs">Difficulty:</span>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${i < topic.difficulty ? "bg-white" : "bg-white/25"}`}
                    />
                  ))}
                </div>
                <span className="text-white/70 text-xs font-medium">{diffLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-3xl mx-auto">
        {!topic.isUnlocked ? (
          <div className="mt-4 bg-white rounded-2xl border border-slate-100 p-14 text-center shadow-sm">
            <div className="flex justify-center mb-4">
              <div className="p-4 bg-slate-100 rounded-full">
                <Lock size={32} className="text-slate-400" />
              </div>
            </div>
            <h2 className="text-lg font-bold text-slate-800">Topic Locked</h2>
            <p className="text-slate-500 text-sm mt-2 max-w-sm mx-auto leading-relaxed">
              Complete the previous topic to unlock this one. Topics unlock in sequence as you progress.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 mt-6 bg-gradient-to-r from-sky-600 to-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:from-sky-700 hover:to-blue-700 transition-all shadow-sm"
            >
              <ArrowLeft size={14} /> Back to Dashboard
            </Link>
          </div>
        ) : (
          <div className="mt-4">
            <StudyFlowClient
              topic={topic}
              persistedReviewDates={
                topic.reviewDate1 && topic.reviewDate2 && topic.reviewDate3
                  ? {
                      review1: topic.reviewDate1.toISOString().split("T")[0],
                      review2: topic.reviewDate2.toISOString().split("T")[0],
                      review3: topic.reviewDate3.toISOString().split("T")[0],
                    }
                  : null
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
