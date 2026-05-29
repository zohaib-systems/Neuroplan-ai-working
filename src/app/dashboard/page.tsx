import { getDashboardData, DashboardTopic } from "@/lib/dashboardData";
import TopicCard from "@/components/TopicCard";
import Link from "next/link";
import {
  TrendingUp,
  TrendingDown,
  CalendarClock,
  Flame,
  BookOpen,
  Trophy,
  Target,
  Brain,
  Calendar,
  Zap,
  MapPin,
  Shuffle,
  Moon,
  ArrowRight,
  Sparkles,
  Bell,
  ChevronRight,
} from "lucide-react";

const TIPS = [
  {
    icon: Brain,
    color: "text-teal-600",
    bg: "bg-teal-50",
    border: "border-teal-200",
    accent: "bg-teal-600",
    title: "The Testing Effect",
    summary: "Being tested before you study primes memory encoding. Struggle is the signal that learning is happening.",
  },
  {
    icon: Calendar,
    color: "text-sky-600",
    bg: "bg-sky-50",
    border: "border-sky-200",
    accent: "bg-sky-600",
    title: "Spaced Repetition",
    summary: "Reviewing at the right interval resets the forgetting curve. Your schedule tells you when to return.",
  },
  {
    icon: Zap,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    accent: "bg-amber-500",
    title: "Active Recall",
    summary: "Retrieval strengthens memory more than re-reading. Write what you remember without peeking.",
  },
  {
    icon: MapPin,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    accent: "bg-emerald-600",
    title: "Memory Palace",
    summary: "Place concepts in a vivid spatial route. Your brain evolved to remember locations.",
  },
  {
    icon: Shuffle,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    accent: "bg-indigo-600",
    title: "Interleaving",
    summary: "Mixing topics feels harder but builds flexible, transferable knowledge.",
  },
  {
    icon: Moon,
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
    accent: "bg-slate-600",
    title: "Diffuse Mode & Rest",
    summary: "Memory consolidation happens during rest. Take short breaks and protect sleep.",
  },
];

export const dynamic = "force-dynamic";

function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default async function DashboardPage() {
  const { topics, stats, schedule, strengths, weaknesses } = await getDashboardData();
  const { total, mastered, progressPercent, streak } = stats;
  const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
  const TipIcon = tip.icon;
  const greeting = getGreeting();

  if (total === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/30 to-indigo-50/20">
        <div className="relative overflow-hidden bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-8 py-10">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative">
            <p className="text-blue-100 text-sm font-medium mb-1">{greeting} 👋</p>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Your Dashboard</h1>
            <p className="text-blue-200 text-sm mt-1">Upload a syllabus to start your learning journey</p>
          </div>
        </div>

        <div className="p-8">
          <div className="max-w-lg mx-auto mt-8 bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-10 text-center">
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-xl font-bold text-slate-800 mb-2">No topics yet</h2>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">
                Upload your syllabus to get started. NeuroPlan AI will break it into
                atomic learning units and build your personalized study plan.
              </p>
              <Link
                href="/syllabus"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-600 to-blue-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:from-sky-700 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                <BookOpen size={16} />
                Upload your first syllabus
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/20 to-indigo-50/10">
      <div className="relative overflow-hidden bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 px-8 py-9">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 60%, white 1px, transparent 1px), radial-gradient(circle at 75% 30%, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="relative flex items-end justify-between flex-wrap gap-4">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-0.5">{greeting} 👋</p>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Your Dashboard</h1>
            <p className="text-blue-200 text-sm mt-1">Keep the momentum going - your brain thanks you.</p>
          </div>
          {progressPercent > 0 && (
            <div className="bg-white/15 backdrop-blur-sm rounded-2xl px-5 py-3 text-right border border-white/20">
              <p className="text-white/70 text-xs font-medium mb-1">Overall Progress</p>
              <p className="text-white text-2xl font-extrabold">{progressPercent}%</p>
              <div className="mt-1.5 h-1.5 bg-white/20 rounded-full overflow-hidden w-24 ml-auto">
                <div className="h-full bg-white rounded-full" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 space-y-8">
        {schedule.today.length > 0 && (
          <div className="bg-gradient-to-r from-rose-500 to-orange-500 rounded-2xl p-5 shadow-lg -mt-6 mb-2 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 10% 50%, white 1px, transparent 1px), radial-gradient(circle at 90% 20%, white 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
            <div className="relative flex items-start gap-4">
              <div className="bg-white/20 rounded-xl p-2.5 shrink-0">
                <Bell size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-white font-extrabold text-base">
                    {schedule.today.length === 1
                      ? "1 topic needs review today"
                      : `${schedule.today.length} topics need review today`}
                  </p>
                  <span className="bg-white/25 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    Due now
                  </span>
                </div>
                <p className="text-rose-100 text-xs mb-3 leading-relaxed">
                  Your spaced repetition schedule says now is the optimal moment to review.
                </p>
                <div className="flex flex-wrap gap-2">
                  {schedule.today.slice(0, 4).map((t) => (
                    <Link key={t.id} href={`/study/${t.id}`}>
                      <span className="inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 transition-colors text-white text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer">
                        {t.title.length > 22 ? t.title.slice(0, 22) + "..." : t.title}
                        <ChevronRight size={11} />
                      </span>
                    </Link>
                  ))}
                  {schedule.today.length > 4 && (
                    <span className="text-rose-100 text-xs self-center font-medium">
                      +{schedule.today.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 ${schedule.today.length === 0 ? "-mt-6" : ""}`}>
          <StatCard
            icon={<BookOpen size={18} className="text-sky-600" />}
            label="Total Topics"
            value={total}
            bg="bg-sky-600"
            lightBg="bg-sky-50"
          />
          <StatCard
            icon={<Trophy size={18} className="text-emerald-600" />}
            label="Mastered"
            value={mastered}
            bg="bg-emerald-600"
            lightBg="bg-emerald-50"
          />
          <StatCard
            icon={<Flame size={18} className="text-orange-500" />}
            label="Day Streak"
            value={`${streak}d`}
            bg="bg-orange-500"
            lightBg="bg-orange-50"
          />
          <StatCard
            icon={<Target size={18} className="text-indigo-600" />}
            label="Completion"
            value={`${progressPercent}%`}
            bg="bg-indigo-600"
            lightBg="bg-indigo-50"
            extra={
              <div className="mt-2.5 h-1.5 bg-indigo-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${progressPercent}%` }} />
              </div>
            }
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-slate-400" />
              <h2 className="font-bold text-slate-700 text-base">All Topics</h2>
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full font-medium">{total}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {topics.map((topic) => (
                <TopicCard key={topic.id} topic={topic} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2 bg-gradient-to-r from-slate-50 to-white">
                <CalendarClock size={16} className="text-sky-500" />
                <h2 className="font-bold text-slate-800 text-sm">Review Schedule</h2>
              </div>
              <div className="divide-y divide-slate-50">
                <ScheduleSection label="Due Today" topics={schedule.today} accent="text-rose-600" dotColor="bg-rose-400" emptyText="Nothing due today" />
                <ScheduleSection label="Next 7 Days" topics={schedule.week} accent="text-amber-600" dotColor="bg-amber-400" emptyText="All clear for the week" />
                <ScheduleSection label="Days 8-30" topics={schedule.month} accent="text-sky-600" dotColor="bg-sky-400" emptyText="Nothing scheduled yet" />
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white">
                <h2 className="font-bold text-slate-800 text-sm">Strengths and Weaknesses</h2>
                <p className="text-xs text-slate-400 mt-0.5">Based on your SM-2 performance</p>
              </div>
              <div className="divide-y divide-slate-50">
                <InsightSection
                  label="Strengths"
                  topics={strengths}
                  icon={<TrendingUp size={13} className="text-emerald-500" />}
                  chipStyle="bg-emerald-50 text-emerald-700 border border-emerald-100"
                  emptyText="Keep studying to build strengths"
                />
                <InsightSection
                  label="Needs Work"
                  topics={weaknesses}
                  icon={<TrendingDown size={13} className="text-rose-500" />}
                  chipStyle="bg-rose-50 text-rose-700 border border-rose-100"
                  emptyText="No weak areas detected"
                />
              </div>
            </div>

            <div className={`rounded-2xl border ${tip.border} ${tip.bg} p-4 shadow-sm`}>
              <div className="flex items-center gap-1.5 mb-3">
                <Sparkles size={13} className={tip.color} />
                <p className={`text-xs font-bold uppercase tracking-wide ${tip.color}`}>Today's Tip</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/70 shadow-sm shrink-0">
                  <TipIcon size={16} className={tip.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold ${tip.color} mb-1`}>{tip.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{tip.summary}</p>
                  <Link
                    href="/techniques"
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${tip.color} mt-2.5 hover:opacity-70 transition-opacity`}
                  >
                    Learn the science <ArrowRight size={11} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  bg,
  lightBg,
  extra,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  bg: string;
  lightBg: string;
  extra?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-20 h-20 ${lightBg} rounded-full -translate-y-8 translate-x-8 opacity-60`} />
      <div className={`w-9 h-9 ${lightBg} rounded-xl flex items-center justify-center mb-3 relative`}>
        {icon}
      </div>
      <p className="text-2xl font-extrabold text-slate-900 relative">{value}</p>
      <p className="text-xs text-slate-500 mt-0.5 relative">{label}</p>
      {extra}
    </div>
  );
}

function ScheduleSection({
  label,
  topics,
  accent,
  dotColor,
  emptyText,
}: {
  label: string;
  topics: DashboardTopic[];
  accent: string;
  dotColor: string;
  emptyText: string;
}) {
  return (
    <div className="px-5 py-3.5">
      <div className="flex items-center gap-1.5 mb-2.5">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor} shrink-0`} />
        <p className={`text-xs font-bold uppercase tracking-wide ${accent}`}>{label}</p>
      </div>
      {topics.length === 0 ? (
        <p className="text-xs text-slate-400 italic">{emptyText}</p>
      ) : (
        <ul className="space-y-2">
          {topics.slice(0, 5).map((t) => (
            <li key={t.id} className="flex items-center justify-between gap-2">
              <Link href={`/study/${t.id}`} className="text-xs text-slate-700 hover:text-sky-600 truncate font-medium">
                {t.title}
              </Link>
              <span className="text-xs text-slate-400 shrink-0 bg-slate-50 px-1.5 py-0.5 rounded-md">
                {formatDate(t.nextReviewDate)}
              </span>
            </li>
          ))}
          {topics.length > 5 && <li className="text-xs text-slate-400">+{topics.length - 5} more</li>}
        </ul>
      )}
    </div>
  );
}

function InsightSection({
  label,
  topics,
  icon,
  chipStyle,
  emptyText,
}: {
  label: string;
  topics: DashboardTopic[];
  icon: React.ReactNode;
  chipStyle: string;
  emptyText: string;
}) {
  return (
    <div className="px-5 py-3.5">
      <div className="flex items-center gap-1.5 mb-2.5">
        {icon}
        <p className="text-xs font-bold text-slate-600">{label}</p>
      </div>
      {topics.length === 0 ? (
        <p className="text-xs text-slate-400 italic">{emptyText}</p>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {topics.slice(0, 6).map((t) => (
            <Link key={t.id} href={`/study/${t.id}`}>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold cursor-pointer hover:opacity-80 transition-opacity ${chipStyle}`}>
                {t.title.length > 20 ? t.title.slice(0, 20) + "..." : t.title}
              </span>
            </Link>
          ))}
          {topics.length > 6 && <span className="text-xs text-slate-400 self-center">+{topics.length - 6}</span>}
        </div>
      )}
    </div>
  );
}
