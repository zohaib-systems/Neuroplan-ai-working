"use client";

import { useState } from "react";
import { Trash2, CheckCircle, BrainCircuit, Loader2 } from "lucide-react";
import { SyllabusData } from "@/lib/validations/syllabus";

interface SyllabusReviewProps {
  data: SyllabusData;
  onSaved?: () => void;
}

const DIFF_STYLES: Record<number, string> = {
  1: "bg-emerald-50 text-emerald-700 border-emerald-100",
  2: "bg-blue-50 text-blue-700 border-blue-100",
  3: "bg-amber-50 text-amber-700 border-amber-100",
  4: "bg-orange-50 text-orange-700 border-orange-100",
  5: "bg-rose-50 text-rose-700 border-rose-100",
};
const DIFF_LABELS: Record<number, string> = {
  1: "Easy",
  2: "Moderate",
  3: "Standard",
  4: "Hard",
  5: "Expert",
};

export default function SyllabusReview({ data, onSaved }: SyllabusReviewProps) {
  const [topics, setTopics] = useState(data.subjects);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const removeTopic = (index: number) => {
    setTopics(topics.filter((_, i) => i !== index));
  };

  const saveToDb = async () => {
    setSaving(true);
    setSaveError(null);
    setSaved(false);

    try {
      const res = await fetch("/api/save-syllabus", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topics }),
      });

      if (!res.ok) {
        let message = "Failed to save syllabus topics.";
        try {
          const payload = await res.json();
          if (typeof payload?.error === "string" && payload.error.trim()) {
            message = payload.error;
          }
        } catch {}
        throw new Error(message);
      }

      setSaved(true);
      onSaved?.();
    } catch (error: unknown) {
      setSaveError(error instanceof Error ? error.message : "Failed to save syllabus topics.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrainCircuit size={18} className="text-sky-600" />
          <h2 className="font-bold text-slate-800 text-sm">
            AI-Extracted Topics
            <span className="ml-2 text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
              {topics.length}
            </span>
          </h2>
        </div>
        <button
          onClick={saveToDb}
          type="button"
          disabled={saving || topics.length === 0}
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all disabled:opacity-50 shadow-sm"
        >
          {saving ? (
            <>
              <Loader2 size={15} className="animate-spin" /> Saving...
            </>
          ) : (
            <>
              <CheckCircle size={15} /> Confirm and Save
            </>
          )}
        </button>
      </div>

      <div className="divide-y divide-slate-50">
        {topics.map((topic, idx) => {
          const diffStyle = DIFF_STYLES[topic.difficulty] ?? DIFF_STYLES[3];
          const diffLabel = DIFF_LABELS[topic.difficulty] ?? "Standard";
          return (
            <div
              key={`${topic.title}-${idx}`}
              className="px-5 py-4 hover:bg-slate-50/60 transition-colors flex justify-between items-start gap-4 group"
            >
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                    #{idx + 1}
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${diffStyle}`}>
                    {diffLabel}
                  </span>
                  <h3 className="font-semibold text-slate-900 text-sm">{topic.title}</h3>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{topic.description}</p>
              </div>
              <button
                onClick={() => removeTopic(idx)}
                type="button"
                aria-label={`Remove topic ${topic.title}`}
                className="text-slate-200 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
      </div>

      {saveError && (
        <div className="m-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex items-center gap-2">
          <span>⚠️</span> {saveError}
        </div>
      )}

      {saved && !saveError && (
        <div className="m-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700 flex items-center gap-2">
          <CheckCircle size={16} /> Syllabus saved successfully!
        </div>
      )}
    </div>
  );
}
