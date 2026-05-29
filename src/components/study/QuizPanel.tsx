"use client";

import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Loader2, RefreshCw, Trophy } from "lucide-react";
import type { GeneratedQuestion } from "@/app/api/topics/[topicId]/questions/route";

type ReviewDates = { review1: string; review2: string; review3: string };

type Props = {
  topicId: string;
  topicTitle: string;
  onReturnToStudy: () => void;
  onComplete: (reviewDates: ReviewDates, nextTopicId: string | null) => void;
};

export default function QuizPanel({ topicId, topicTitle, onReturnToStudy, onComplete }: Props) {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [advancing, setAdvancing] = useState(false);
  const [advanceError, setAdvanceError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch(`/api/topics/${topicId}/questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "quiz" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load questions");
        setQuestions(data.questions);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load quiz questions");
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, [topicId]);

  const allAnswered = questions.length > 0 && questions.every((_, i) => selectedAnswers[i] !== undefined);

  function computeScore() {
    const correct = questions.filter((q, i) => selectedAnswers[i] === q.correctIndex).length;
    const pct = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    return { correctCount: correct, scorePercent: pct };
  }

  const { correctCount, scorePercent } = submitted ? computeScore() : { correctCount: 0, scorePercent: 0 };
  const passed = submitted && scorePercent >= 60;

  async function handleSubmit() {
    const score = computeScore().scorePercent;
    setSubmitted(true);
    if (score >= 60) {
      setAdvancing(true);
      setAdvanceError(null);
      try {
        const res = await fetch(`/api/topics/${topicId}/advance`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ toPhase: "COMPLETE", quizScore: score }),
        });
        const data = await res.json();
        if (res.ok) {
          onComplete(data.reviewDates, data.nextTopicId ?? null);
        } else {
          setAdvanceError(data.error ?? "Failed to save progress. Please try again.");
        }
      } catch {
        setAdvanceError("Network error. Please check your connection and try again.");
      } finally {
        setAdvancing(false);
      }
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
        <Loader2 size={24} className="animate-spin text-amber-400" />
        <span className="text-sm">Generating quiz questions...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
        ⚠️ {error}
      </div>
    );
  }

  if (advancing || (submitted && passed && !advanceError)) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
        <Loader2 size={24} className="animate-spin text-sky-400" />
        <span className="text-sm">Finalizing your results...</span>
      </div>
    );
  }

  if (advanceError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
        <p className="text-sm font-bold text-red-800">Could not save your progress</p>
        <p className="text-sm text-red-700 mt-1">{advanceError}</p>
        <button onClick={handleSubmit} className="mt-4 px-5 py-2.5 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-colors">
          Try Again
        </button>
      </div>
    );
  }

  if (submitted && !passed) {
    return (
      <div className="space-y-5">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-2xl p-6 text-center">
          <div className="text-4xl mb-3">📚</div>
          <h3 className="text-lg font-extrabold text-amber-800">Not quite yet</h3>
          <p className="text-amber-700 text-sm mt-1 font-medium">
            {correctCount}/{questions.length} correct ({scorePercent}%) - need 60% to pass
          </p>
          <p className="text-amber-600 text-sm mt-2 leading-relaxed">
            Reviewing builds stronger pathways. Head back and try again.
          </p>
        </div>

        <div className="space-y-3">
          {questions.map((q, qi) => {
            const chosen = selectedAnswers[qi];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={qi} className={`rounded-2xl border p-4 ${isCorrect ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100"}`}>
                <div className="flex items-start gap-2 mb-2">
                  {isCorrect ? (
                    <CheckCircle size={15} className="text-emerald-600 mt-0.5 shrink-0" />
                  ) : (
                    <XCircle size={15} className="text-red-500 mt-0.5 shrink-0" />
                  )}
                  <p className="text-sm font-semibold text-slate-800">{q.question}</p>
                </div>
                <p className="text-xs text-slate-600 ml-5 leading-relaxed">
                  {!isCorrect && (
                    <span>
                      <span className="font-bold text-red-700">Correct: </span>
                      {q.options[q.correctIndex]} -
                    </span>
                  )}
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </div>

        <button
          onClick={onReturnToStudy}
          className="w-full py-3 px-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-bold text-sm hover:from-sky-700 hover:to-indigo-700 transition-all shadow-sm flex items-center justify-center gap-2"
        >
          <RefreshCw size={15} /> Return to Study Material
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-4 flex items-center gap-3">
        <div className="p-2 bg-orange-100 rounded-xl shrink-0">
          <Trophy size={17} className="text-orange-600" />
        </div>
        <p className="text-sm text-orange-800">
          Answer all {questions.length} questions. Score <span className="font-bold">60%+</span> to complete {" "}
          <span className="font-bold">{topicTitle}</span>.
        </p>
      </div>

      {questions.map((q, qi) => {
        const chosen = selectedAnswers[qi];
        return (
          <div key={qi} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-3">
            <p className="font-semibold text-slate-900 text-sm leading-relaxed">
              <span className="text-orange-500 font-bold mr-2">Q{qi + 1}.</span>
              {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => (
                <button
                  key={oi}
                  onClick={() => setSelectedAnswers((p) => ({ ...p, [qi]: oi }))}
                  className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all cursor-pointer ${
                    chosen === oi
                      ? "border-orange-400 bg-orange-50 text-orange-900 font-medium"
                      : "border-slate-100 bg-slate-50 text-slate-800 hover:border-orange-300 hover:bg-orange-50/50"
                  }`}
                >
                  <span className="font-bold text-xs mr-2 opacity-50">{["A", "B", "C", "D"][oi]}.</span>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );
      })}

      <button
        onClick={handleSubmit}
        disabled={!allAnswered}
        className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-sm hover:from-orange-600 hover:to-amber-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
      >
        Submit Quiz
      </button>
    </div>
  );
}
