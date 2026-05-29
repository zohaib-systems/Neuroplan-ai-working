"use client";

import { useState, useEffect } from "react";
import { Brain, CheckCircle, XCircle, Loader2, ChevronRight } from "lucide-react";
import type { GeneratedQuestion } from "@/app/api/topics/[topicId]/questions/route";

type Props = {
  topicId: string;
  onComplete: () => void;
};

export default function PreTestPanel({ topicId, onComplete }: Props) {
  const [questions, setQuestions] = useState<GeneratedQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch(`/api/topics/${topicId}/questions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "pretest" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load questions");
        setQuestions(data.questions);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to load questions");
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, [topicId]);

  const allAnswered = questions.length > 0 && questions.every((_, i) => selectedAnswers[i] !== undefined);
  const correctCount = submitted ? questions.filter((q, i) => selectedAnswers[i] === q.correctIndex).length : 0;
  const scorePercent = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-sky-100 rounded-xl shrink-0">
            <Brain size={19} className="text-sky-600" />
          </div>
          <div>
            <p className="font-bold text-sky-900 text-sm">The Testing Effect</p>
            <p className="text-sky-700 text-sm mt-1 leading-relaxed">
              A quick pre-test primes your brain for deeper encoding. Struggle is a signal that learning is happening.
            </p>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
          <Loader2 size={24} className="animate-spin text-sky-400" />
          <span className="text-sm">Generating diagnostic questions...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700">
          ⚠️ {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-5">
          {submitted && (
            <div className={`rounded-2xl p-4 border ${scorePercent >= 60 ? "bg-emerald-50 border-emerald-100" : "bg-amber-50 border-amber-100"}`}>
              <div className="flex items-center justify-between">
                <p className={`font-bold text-base ${scorePercent >= 60 ? "text-emerald-800" : "text-amber-800"}`}>
                  {correctCount}/{questions.length} correct - {scorePercent}%
                </p>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${scorePercent >= 60 ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                  {scorePercent >= 60 ? "Strong base" : "Fresh territory"}
                </span>
              </div>
              <p className={`text-xs mt-1.5 ${scorePercent >= 60 ? "text-emerald-600" : "text-amber-600"}`}>
                {scorePercent >= 60
                  ? "Great start. Study will deepen your understanding."
                  : "Perfect. Your brain is ready to learn this properly."}
              </p>
            </div>
          )}

          {questions.map((q, qi) => {
            const chosen = selectedAnswers[qi];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div key={qi} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-3">
                <p className="font-semibold text-slate-900 text-sm leading-relaxed">
                  <span className="text-sky-500 font-bold mr-2">Q{qi + 1}.</span>
                  {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, oi) => {
                    let style = "border-slate-100 bg-slate-50 text-slate-800 hover:border-sky-300 hover:bg-sky-50/50";
                    if (submitted) {
                      if (oi === q.correctIndex) style = "border-emerald-300 bg-emerald-50 text-emerald-800 font-medium";
                      else if (oi === chosen && chosen !== q.correctIndex) style = "border-red-200 bg-red-50 text-red-700";
                      else style = "border-slate-100 bg-slate-50 text-slate-400";
                    } else if (chosen === oi) {
                      style = "border-sky-400 bg-sky-50 text-sky-800 font-medium";
                    }

                    return (
                      <button
                        key={oi}
                        disabled={submitted}
                        onClick={() => setSelectedAnswers((p) => ({ ...p, [qi]: oi }))}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition-all ${style} ${submitted ? "cursor-default" : "cursor-pointer"}`}
                      >
                        <span className="font-bold text-xs mr-2 opacity-60">{["A", "B", "C", "D"][oi]}.</span>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className={`flex items-start gap-2 rounded-xl p-3 text-sm ${isCorrect ? "bg-emerald-50 text-emerald-800 border border-emerald-100" : "bg-amber-50 text-amber-800 border border-amber-100"}`}>
                    {isCorrect ? <CheckCircle size={15} className="shrink-0 mt-0.5 text-emerald-600" /> : <XCircle size={15} className="shrink-0 mt-0.5 text-amber-600" />}
                    <div>
                      <span className="font-bold">{isCorrect ? "Correct. " : "Not quite. "}</span>
                      {q.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              disabled={!allAnswered}
              className="w-full py-3 px-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-bold text-sm hover:from-sky-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
            >
              Submit Answers
            </button>
          ) : (
            <button
              onClick={onComplete}
              className="w-full py-3 px-4 bg-gradient-to-r from-sky-600 to-indigo-600 text-white rounded-xl font-bold text-sm hover:from-sky-700 hover:to-indigo-700 transition-all shadow-sm flex items-center justify-center gap-2"
            >
              Continue to Study <ChevronRight size={16} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
