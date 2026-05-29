"use client";

import { useState } from "react";
import { Zap, CheckCircle, AlertCircle, Loader2, ChevronRight } from "lucide-react";

type RecallResult = {
  score: number;
  feedback: string;
  strengths: string[];
  gaps: string[];
};

type Props = {
  topicId: string;
  topicTitle: string;
  onComplete: () => void;
};

export default function RecallPanel({ topicId, topicTitle, onComplete }: Props) {
  const [text, setText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecallResult | null>(null);

  async function handleSubmit() {
    if (text.trim().length < 20) {
      setError("Please write at least a sentence or two before submitting.");
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/topics/${topicId}/recall`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ summaryText: text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to assess recall");
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to assess recall");
    } finally {
      setSubmitting(false);
    }
  }

  const scoreColor =
    !result
      ? ""
      : result.score >= 70
      ? "from-emerald-500 to-teal-600"
      : result.score >= 40
      ? "from-amber-500 to-orange-500"
      : "from-rose-500 to-red-600";

  const scoreLabel =
    !result
      ? ""
      : result.score >= 70
      ? "Strong Recall"
      : result.score >= 40
      ? "Developing"
      : "Needs Review";

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-orange-100 rounded-xl shrink-0">
            <Zap size={19} className="text-orange-600" />
          </div>
          <div>
            <p className="font-bold text-orange-900 text-sm">The Generation Effect</p>
            <p className="text-orange-700 text-sm mt-1 leading-relaxed">
              The effort to retrieve information is the learning. The harder it feels, the deeper it sticks.
            </p>
          </div>
        </div>
      </div>

      {!result ? (
        <div className="space-y-4">
          <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
            <label className="block font-bold text-slate-900 text-sm mb-1">
              Write everything you remember about <span className="text-sky-600">{topicTitle}</span>
            </label>
            <p className="text-slate-400 text-xs mb-3">
              Do not look at your notes. The AI scores substance, not style.
            </p>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={10}
              placeholder="Start writing everything you recall about this topic..."
              className="w-full border border-slate-200 rounded-xl p-4 text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-300 resize-none leading-relaxed transition-all"
            />
            <div className="flex justify-between mt-2">
              <p className="text-xs text-slate-300">{text.length} characters</p>
              {text.length >= 20 && <p className="text-xs text-emerald-500 font-medium">Ready to submit ✓</p>}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
              ⚠️ {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={submitting || text.trim().length < 20}
            className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl font-bold text-sm hover:from-purple-700 hover:to-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> AI is assessing your recall...
              </>
            ) : (
              "Submit for AI Assessment"
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className={`bg-gradient-to-br ${scoreColor} rounded-2xl p-5 text-white shadow-lg`}>
            <div className="flex items-center justify-between mb-1">
              <p className="text-4xl font-extrabold">
                {result.score}
                <span className="text-white/60 text-xl font-normal">/100</span>
              </p>
              <span className="text-xs font-bold bg-white/20 px-3 py-1.5 rounded-full">{scoreLabel}</span>
            </div>
            <p className="text-white/85 text-sm leading-relaxed mt-2">{result.feedback}</p>
          </div>

          {result.strengths.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <CheckCircle size={15} className="text-emerald-600" />
                <p className="font-bold text-emerald-800 text-sm">Recalled Well</p>
              </div>
              <ul className="space-y-1.5">
                {result.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-emerald-700 flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.gaps.length > 0 && (
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2.5">
                <AlertCircle size={15} className="text-amber-600" />
                <p className="font-bold text-amber-800 text-sm">Focus on These Next</p>
              </div>
              <ul className="space-y-1.5">
                {result.gaps.map((g, i) => (
                  <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            onClick={onComplete}
            className="w-full py-3 px-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-sm flex items-center justify-center gap-2"
          >
            Continue to Final Quiz <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
