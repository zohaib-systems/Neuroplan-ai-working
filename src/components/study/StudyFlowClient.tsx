"use client";

import { useState } from "react";
import { TopicPhase } from "@prisma/client";
import Link from "next/link";
import { Trophy, Calendar, ArrowRight, PartyPopper } from "lucide-react";
import PhaseIndicator from "@/components/study/PhaseIndicator";
import PreTestPanel from "@/components/study/PreTestPanel";
import StudyPanel from "@/components/study/StudyPanel";
import RecallPanel from "@/components/study/RecallPanel";
import QuizPanel from "@/components/study/QuizPanel";

type DeckCard = { id: string; topicId: string; front: string; back: string };

type StudyTopic = {
  id: string;
  title: string;
  description: string;
  currentPhase: TopicPhase;
  masteryScore: number;
  flashcards: DeckCard[];
};

type ReviewDates = { review1: string; review2: string; review3: string };

type Props = {
  topic: StudyTopic;
  persistedReviewDates: ReviewDates | null;
};

function formatDate(iso: string): string {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function StudyFlowClient({ topic, persistedReviewDates }: Props) {
  const [phase, setPhase] = useState<TopicPhase>(topic.currentPhase);
  const [advancing, setAdvancing] = useState(false);
  const [phaseError, setPhaseError] = useState<string | null>(null);
  const [completionData, setCompletionData] = useState<{
    reviewDates: ReviewDates;
    nextTopicId: string | null;
  } | null>(null);

  async function goToPhase(toPhase: TopicPhase) {
    setAdvancing(true);
    setPhaseError(null);
    try {
      const res = await fetch(`/api/topics/${topic.id}/advance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toPhase }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setPhaseError(data.error ?? "Failed to save progress. Please try again.");
        return;
      }
      setPhase(toPhase);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setPhaseError("Network error. Please check your connection and try again.");
    } finally {
      setAdvancing(false);
    }
  }

  function handleQuizComplete(reviewDates: ReviewDates, nextTopicId: string | null) {
    setCompletionData({ reviewDates, nextTopicId });
    setPhase(TopicPhase.COMPLETE);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const phaseLabels: Record<TopicPhase, string> = {
    PRETEST: "Phase 1 - Pre-Test",
    STUDY: "Phase 2 - Study",
    RECALL: "Phase 3 - Active Recall",
    QUIZ: "Phase 4 - Final Quiz",
    COMPLETE: "Topic Complete",
  };

  const phaseSub: Record<TopicPhase, string> = {
    PRETEST: "Activate prior knowledge to prime your brain",
    STUDY: "Encode concepts using the Memory Palace",
    RECALL: "Retrieve everything - the struggle is the learning",
    QUIZ: "Score 60%+ to unlock the next topic",
    COMPLETE: "",
  };

  if (phase === TopicPhase.COMPLETE) {
    const displayDates = completionData?.reviewDates ?? persistedReviewDates;
    return (
      <div className="space-y-5">
        <div className="bg-white rounded-2xl border border-slate-100 px-5 py-4 shadow-sm">
          <PhaseIndicator currentPhase={phase} />
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-7 text-center text-white shadow-lg shadow-emerald-200">
          <div className="flex justify-center mb-3">
            <div className="p-3 bg-white/20 rounded-full">
              <PartyPopper size={36} className="text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-extrabold">Topic Complete!</h3>
          <p className="text-emerald-100 text-sm mt-1 font-medium">{topic.title}</p>
          <p className="text-emerald-100/80 text-xs mt-3 leading-relaxed max-w-sm mx-auto">
            Great work! Review on the dates below to keep this knowledge locked in for months.
          </p>
        </div>

        {displayDates && (
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Calendar size={16} className="text-sky-500" />
              <h4 className="font-bold text-slate-800 text-sm">Your SM-2 Review Schedule</h4>
            </div>
            <div className="flex items-stretch gap-2">
              {[
                { label: "Review 1", date: displayDates.review1, light: "bg-sky-50 border-sky-100" },
                { label: "Review 2", date: displayDates.review2, light: "bg-indigo-50 border-indigo-100" },
                { label: "Review 3", date: displayDates.review3, light: "bg-purple-50 border-purple-100" },
              ].map((item, i, arr) => (
                <div key={item.label} className="flex items-center flex-1 min-w-0">
                  <div className={`flex-1 rounded-xl border ${item.light} p-3 text-center`}>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm font-extrabold text-slate-800 mt-1">{formatDate(item.date)}</p>
                  </div>
                  {i < arr.length - 1 && (
                    <ArrowRight size={14} className="text-slate-200 mx-1.5 shrink-0" />
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3 text-center">
              Spaced repetition maximizes long-term retention.
            </p>
          </div>
        )}

        <div className="flex gap-3">
          <Link
            href="/dashboard"
            className="flex-1 py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors text-center shadow-sm"
          >
            Back to Dashboard
          </Link>
          {completionData?.nextTopicId && (
            <Link
              href={`/study/${completionData.nextTopicId}`}
              className="flex-1 py-3 px-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-semibold text-sm hover:from-sky-700 hover:to-indigo-700 transition-colors text-center shadow-sm flex items-center justify-center gap-2"
            >
              Start Next Topic <ArrowRight size={15} />
            </Link>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-100 px-5 py-4 shadow-sm">
        <PhaseIndicator currentPhase={phase} />
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">{phaseLabels[phase]}</h2>
          {phaseSub[phase] && <p className="text-xs text-slate-400 mt-0.5">{phaseSub[phase]}</p>}
        </div>
        {advancing && <span className="text-xs text-sky-400 animate-pulse font-medium">Saving...</span>}
      </div>

      {phaseError && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-700 flex items-center gap-2">
          ⚠️ {phaseError}
        </div>
      )}

      {phase === TopicPhase.PRETEST && (
        <PreTestPanel topicId={topic.id} onComplete={() => goToPhase(TopicPhase.STUDY)} />
      )}
      {phase === TopicPhase.STUDY && (
        <StudyPanel
          topicId={topic.id}
          topicDescription={topic.description}
          flashcards={topic.flashcards}
          onComplete={() => goToPhase(TopicPhase.RECALL)}
        />
      )}
      {phase === TopicPhase.RECALL && (
        <RecallPanel topicId={topic.id} topicTitle={topic.title} onComplete={() => goToPhase(TopicPhase.QUIZ)} />
      )}
      {phase === TopicPhase.QUIZ && (
        <QuizPanel
          topicId={topic.id}
          topicTitle={topic.title}
          onReturnToStudy={() => goToPhase(TopicPhase.STUDY)}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  );
}
