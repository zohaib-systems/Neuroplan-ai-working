import Link from "next/link";
import { Lock, CheckCircle, ChevronRight, Play, RotateCcw } from "lucide-react";
import { TopicPhase } from "@prisma/client";

type TopicCardTopic = {
  id: string;
  title: string;
  difficulty: number;
  isUnlocked: boolean;
  currentPhase: TopicPhase;
  masteryScore: number;
};

const DIFFICULTY_STYLES: Record<number, { chip: string; label: string }> = {
  1: { chip: "bg-emerald-100 text-emerald-700", label: "Easy" },
  2: { chip: "bg-blue-100 text-blue-700", label: "Moderate" },
  3: { chip: "bg-amber-100 text-amber-700", label: "Standard" },
  4: { chip: "bg-orange-100 text-orange-700", label: "Hard" },
  5: { chip: "bg-rose-100 text-rose-700", label: "Expert" },
};

const PHASE_CONFIG: Record<TopicPhase, { chip: string; label: string; bar: string; pct: number }> = {
  PRETEST: { chip: "bg-sky-50 text-sky-600 border border-sky-100", label: "Pre-Test", bar: "bg-sky-500", pct: 20 },
  STUDY: { chip: "bg-indigo-50 text-indigo-600 border border-indigo-100", label: "Study", bar: "bg-indigo-500", pct: 40 },
  RECALL: { chip: "bg-purple-50 text-purple-600 border border-purple-100", label: "Recall", bar: "bg-purple-500", pct: 60 },
  QUIZ: { chip: "bg-amber-50 text-amber-700 border border-amber-100", label: "Quiz", bar: "bg-amber-500", pct: 80 },
  COMPLETE: { chip: "bg-emerald-50 text-emerald-700 border border-emerald-100", label: "Complete", bar: "bg-emerald-500", pct: 100 },
};

export default function TopicCard({ topic }: { topic: TopicCardTopic }) {
  const { id, title, difficulty, isUnlocked, currentPhase, masteryScore } = topic;
  const diff = DIFFICULTY_STYLES[difficulty] ?? DIFFICULTY_STYLES[3];
  const phase = PHASE_CONFIG[currentPhase];
  const progressPct = isUnlocked ? phase.pct : 0;
  const isComplete = currentPhase === TopicPhase.COMPLETE && isUnlocked;

  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm flex flex-col gap-3 overflow-hidden transition-all hover:shadow-md ${
        !isUnlocked
          ? "opacity-55 border-slate-100"
          : isComplete
          ? "border-emerald-100"
          : "border-slate-100 hover:-translate-y-0.5"
      }`}
    >
      <div className={`h-1 w-full ${isUnlocked ? phase.bar : "bg-slate-200"}`} />

      <div className="px-4 pb-4 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2 mt-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${diff.chip}`}>
              {diff.label}
            </span>
            <span
              className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                isUnlocked ? phase.chip : "bg-slate-100 text-slate-400 border border-slate-200"
              }`}
            >
              {isUnlocked ? phase.label : "Locked"}
            </span>
          </div>
          {!isUnlocked && <Lock size={14} className="text-slate-300 shrink-0 mt-0.5" />}
          {isComplete && <CheckCircle size={15} className="text-emerald-500 shrink-0 mt-0.5" />}
        </div>

        <h3 className="font-bold text-slate-900 text-sm leading-snug">{title}</h3>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-slate-400">
            <span>Phase progress</span>
            <span className="font-semibold text-slate-600">{progressPct}%</span>
          </div>
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${isUnlocked ? phase.bar : "bg-slate-200"}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {isComplete && (
          <p className="text-xs text-slate-500">
            Mastery: <span className="font-bold text-emerald-600">{Math.round(masteryScore)}%</span>
          </p>
        )}

        <div className="pt-0.5">
          {isUnlocked ? (
            <Link
              href={`/study/${id}`}
              className={`flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl text-sm font-semibold transition-all ${
                isComplete
                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-100"
                  : currentPhase === TopicPhase.PRETEST
                  ? "bg-gradient-to-r from-teal-500 to-sky-500 text-white hover:from-teal-600 hover:to-sky-600 shadow-sm"
                  : "bg-gradient-to-r from-sky-600 to-indigo-600 text-white hover:from-sky-700 hover:to-indigo-700 shadow-sm"
              }`}
            >
              {isComplete ? (
                <>
                  <RotateCcw size={13} /> Review
                </>
              ) : currentPhase === TopicPhase.PRETEST ? (
                <>
                  <Play size={13} /> Start
                </>
              ) : (
                <>
                  <ChevronRight size={13} /> Continue
                </>
              )}
            </Link>
          ) : (
            <button
              disabled
              className="flex items-center justify-center gap-1.5 w-full py-2.5 px-3 rounded-xl text-sm font-semibold bg-slate-50 text-slate-400 border border-slate-100 cursor-not-allowed"
            >
              <Lock size={13} />
              Locked
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
