import Link from "next/link";
import { db } from "@/lib/db";
import { GraduationCap, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StudyIndexPage() {
  const topics = await db.topic.findMany({ orderBy: { position: "asc" } });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/20 to-indigo-50/10">
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-8 py-9">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 55%, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
        <div className="relative flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30">
            <GraduationCap size={26} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Study Session</h1>
            <p className="text-blue-100 text-sm mt-0.5">Pick a topic to begin your four-phase loop</p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-4xl mx-auto">
        {topics.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center shadow-sm">
            <p className="text-slate-600 text-sm">No topics yet. Upload a syllabus to get started.</p>
            <Link
              href="/syllabus"
              className="inline-flex items-center gap-2 mt-6 bg-gradient-to-r from-sky-600 to-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:from-sky-700 hover:to-blue-700 transition-all"
            >
              Upload Syllabus <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {topics.map((topic) => (
              <Link
                key={topic.id}
                href={`/study/${topic.id}`}
                className={`flex items-center justify-between bg-white border border-slate-100 rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-all ${
                  topic.isUnlocked ? "" : "opacity-60"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{topic.title}</p>
                  <p className="text-xs text-slate-500">{topic.isUnlocked ? "Ready" : "Locked"}</p>
                </div>
                <ArrowRight size={16} className="text-slate-400" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
