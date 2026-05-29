import { Check } from "lucide-react";

type Phase = "PRETEST" | "STUDY" | "RECALL" | "QUIZ" | "COMPLETE";

const ACTIVE_PHASES: { key: Phase; label: string; color: string }[] = [
  { key: "PRETEST", label: "Pre-Test", color: "from-sky-500 to-sky-600" },
  { key: "STUDY", label: "Study", color: "from-indigo-500 to-violet-600" },
  { key: "RECALL", label: "Recall", color: "from-purple-500 to-purple-600" },
  { key: "QUIZ", label: "Quiz", color: "from-amber-500 to-orange-500" },
];

const PHASE_ORDER: Record<Phase, number> = {
  PRETEST: 0,
  STUDY: 1,
  RECALL: 2,
  QUIZ: 3,
  COMPLETE: 4,
};

export default function PhaseIndicator({ currentPhase }: { currentPhase: Phase }) {
  const currentIndex = PHASE_ORDER[currentPhase];

  return (
    <div className="flex items-center w-full gap-0">
      {ACTIVE_PHASES.map((phase, idx) => {
        const isCompleted = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        return (
          <div key={phase.key} className="flex items-center flex-1 min-w-0">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shrink-0 shadow-sm ${
                  isCompleted
                    ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-emerald-200"
                    : isCurrent
                    ? `bg-gradient-to-br ${phase.color} text-white ring-4 ring-offset-1 ring-sky-200 shadow-sky-200`
                    : "bg-slate-100 text-slate-300"
                }`}
              >
                {isCompleted ? <Check size={15} strokeWidth={2.5} /> : <span>{idx + 1}</span>}
              </div>
              <span
                className={`mt-1.5 text-xs font-semibold whitespace-nowrap hidden sm:block ${
                  isCurrent
                    ? "text-sky-600"
                    : isCompleted
                    ? "text-emerald-600"
                    : "text-slate-300"
                }`}
              >
                {phase.label}
              </span>
            </div>
            {idx < ACTIVE_PHASES.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 rounded-full transition-all ${
                  idx < currentIndex ? "bg-gradient-to-r from-emerald-400 to-emerald-300" : "bg-slate-100"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
