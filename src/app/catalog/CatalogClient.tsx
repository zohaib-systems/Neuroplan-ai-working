"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  BookOpen,
  Layers,
  FileText,
  CheckCircle,
  Loader2,
  ArrowRight,
  GraduationCap,
} from "lucide-react";

interface CatalogTopic {
  id: string;
  title: string;
  description: string;
  difficulty: number;
  position: number;
}

interface CatalogChapter {
  id: string;
  title: string;
  description: string;
  position: number;
  topics: CatalogTopic[];
}

interface CatalogCourse {
  id: string;
  title: string;
  subject: string;
  description: string;
  difficulty: number;
  chapters: CatalogChapter[];
}

const SUBJECT_COLORS: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  Biology: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", dot: "bg-emerald-500" },
  "Computer Science": { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", dot: "bg-blue-500" },
  Economics: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", dot: "bg-amber-500" },
  Psychology: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200", dot: "bg-purple-500" },
};

const DEFAULT_COLOR = { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200", dot: "bg-slate-500" };

function DifficultyBadge({ level }: { level: number }) {
  const labels = ["", "Beginner", "Easy", "Intermediate", "Advanced", "Expert"];
  const colors = [
    "",
    "text-emerald-600 bg-emerald-50",
    "text-blue-600 bg-blue-50",
    "text-amber-600 bg-amber-50",
    "text-orange-600 bg-orange-50",
    "text-rose-600 bg-rose-50",
  ];
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[level] || colors[3]}`}>
      {labels[level] || "Intermediate"}
    </span>
  );
}

function CourseCard({ course, onEnroll }: { course: CatalogCourse; onEnroll: (id: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [openChapters, setOpenChapters] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [enrolledCount, setEnrolledCount] = useState(0);

  const colors = SUBJECT_COLORS[course.subject] || DEFAULT_COLOR;
  const totalTopics = course.chapters.reduce((sum, ch) => sum + ch.topics.length, 0);

  const toggleChapter = (id: string) => {
    setOpenChapters((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleEnroll = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/catalog/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id }),
      });
      const data = await res.json();
      setEnrolled(true);
      setEnrolledCount(data.added ?? 0);
      onEnroll(course.id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${colors.bg} ${colors.text} ${colors.border}`}>
                {course.subject}
              </span>
              <DifficultyBadge level={course.difficulty} />
            </div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight">{course.title}</h2>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">{course.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
          <span className="flex items-center gap-1">
            <Layers size={13} className="text-slate-400" />
            {course.chapters.length} chapters
          </span>
          <span className="flex items-center gap-1">
            <FileText size={13} className="text-slate-400" />
            {totalTopics} topics
          </span>
        </div>

        <div className="flex items-center gap-3">
          {enrolled ? (
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600">
              <CheckCircle size={16} />
              {enrolledCount > 0 ? `${enrolledCount} topics added to dashboard` : "Already in your dashboard"}
            </div>
          ) : (
            <button
              onClick={handleEnroll}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <GraduationCap size={14} />}
              Start Learning
              {!loading && <ArrowRight size={13} />}
            </button>
          )}

          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-50 border border-slate-200 transition-colors"
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            {expanded ? "Hide" : "Preview"}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100">
          {course.chapters.map((chapter) => {
            const isOpen = openChapters.has(chapter.id);
            return (
              <div key={chapter.id} className="border-b border-slate-50 last:border-0">
                <button
                  onClick={() => toggleChapter(chapter.id)}
                  className="w-full flex items-center justify-between px-6 py-3 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2 h-2 rounded-full ${colors.dot}`} />
                    <span className="text-sm font-semibold text-slate-800">{chapter.title}</span>
                    <span className="text-xs text-slate-400">{chapter.topics.length} topics</span>
                  </div>
                  {isOpen ? (
                    <ChevronDown size={14} className="text-slate-400 shrink-0" />
                  ) : (
                    <ChevronRight size={14} className="text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-3">
                    <p className="text-xs text-slate-500 mb-2 pl-4">{chapter.description}</p>
                    <div className="space-y-1.5">
                      {chapter.topics.map((topic, i) => (
                        <div key={topic.id} className="flex items-start gap-3 pl-4 py-1.5">
                          <span className="flex-shrink-0 w-5 h-5 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                            {i + 1}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800">{topic.title}</p>
                            <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">{topic.description}</p>
                          </div>
                          <DifficultyBadge level={topic.difficulty} />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const SUBJECTS = ["All", "Biology", "Computer Science", "Economics", "Psychology"];

export default function CatalogClient({ courses }: { courses: CatalogCourse[] }) {
  const [activeSubject, setActiveSubject] = useState("All");
  const [enrolledIds, setEnrolledIds] = useState<Set<string>>(new Set());
  const router = useRouter();

  const filtered = activeSubject === "All" ? courses : courses.filter((c) => c.subject === activeSubject);

  const handleEnroll = (id: string) => {
    setEnrolledIds((prev) => new Set([...prev, id]));
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-8 flex-wrap">
        {SUBJECTS.map((s) => {
          const count = s === "All" ? courses.length : courses.filter((c) => c.subject === s).length;
          return (
            <button
              key={s}
              onClick={() => setActiveSubject(s)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeSubject === s
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-200"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {s}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeSubject === s ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {enrolledIds.size > 0 && (
        <div className="mb-6 flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <CheckCircle size={20} className="text-emerald-600" />
            <div>
              <p className="text-sm font-bold text-emerald-900">Topics added to your Dashboard!</p>
              <p className="text-xs text-emerald-600">Your first topic is unlocked and ready to study.</p>
            </div>
          </div>
          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-colors"
          >
            Go to Dashboard
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      <div className="grid xl:grid-cols-2 gap-6">
        {filtered.map((course) => (
          <CourseCard key={course.id} course={course} onEnroll={handleEnroll} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <BookOpen size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No courses in this subject yet</p>
        </div>
      )}
    </div>
  );
}
