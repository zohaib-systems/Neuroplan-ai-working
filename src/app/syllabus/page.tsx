"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, CheckCircle, Sparkles } from "lucide-react";
import SyllabusUpload from "@/components/SyllabusUpload";
import SyllabusReview from "@/components/SyllabusReview";
import { SyllabusData } from "@/lib/validations/syllabus";

export default function SyllabusPage() {
  const [parsedData, setParsedData] = useState<SyllabusData | null>(null);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const handleSaved = () => {
    setSaved(true);
    setTimeout(() => router.push("/dashboard"), 2000);
  };

  if (saved) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-emerald-50/30 to-sky-50/20">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-5 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full shadow-xl shadow-emerald-200">
              <CheckCircle size={44} className="text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-800">Syllabus saved!</h2>
          <p className="text-slate-500 text-sm">Taking you to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/20 to-indigo-50/10">
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 px-8 py-9">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30">
            <BookOpen size={26} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">My Syllabus</h1>
            <p className="text-emerald-100 text-sm mt-0.5">Upload your syllabus and let AI build your plan</p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-3xl mx-auto">
        {!parsedData ? (
          <div className="mt-2 space-y-6">
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: "🧠", label: "AI Parsing", sub: "Gemini reads your syllabus" },
                { icon: "📚", label: "Atomic Units", sub: "Topics broken into chunks" },
                { icon: "🗓️", label: "Study Plan", sub: "SM-2 schedule created" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-2xl border border-slate-100 p-4 text-center shadow-sm">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-xs font-bold text-slate-800">{item.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>
            <SyllabusUpload onComplete={(data) => setParsedData(data)} />
          </div>
        ) : (
          <div className="mt-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-sky-500" />
              <p className="text-sm font-semibold text-slate-700">
                AI extracted {parsedData.subjects.length} topics - review and confirm below
              </p>
            </div>
            <SyllabusReview data={parsedData} onSaved={handleSaved} />
          </div>
        )}
      </div>
    </div>
  );
}
