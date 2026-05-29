import Link from "next/link";
import { Brain, Calendar, Zap, MapPin, Shuffle, Moon, FlaskConical, ArrowRight } from "lucide-react";

export const metadata = { title: "Learning Techniques - NeuroPlan AI" };

const TECHNIQUES = [
  {
    id: "testing-effect",
    icon: Brain,
    iconBg: "bg-sky-50 text-sky-600",
    borderTop: "border-sky-100",
    title: "The Testing Effect",
    science:
      "Retrieving information from memory - even before you fully know it - dramatically boosts long-term retention. A pre-test activates prior knowledge and primes the brain to encode the correct answer more deeply during study.",
    tip: "Answer honestly without looking things up first. Getting it wrong is fine - the struggle primes your brain to absorb the right answer.",
    phase: "Pre-Test phase",
  },
  {
    id: "spaced-repetition",
    icon: Calendar,
    iconBg: "bg-blue-50 text-blue-600",
    borderTop: "border-blue-100",
    title: "Spaced Repetition",
    science:
      "The Ebbinghaus Forgetting Curve shows memory decays exponentially. Reviewing at precisely the right interval resets the curve and strengthens the memory trace. NeuroPlan uses SM-2 to calculate those moments.",
    tip: "After completing a topic, block 10 minutes on your review days. That small effort keeps knowledge accessible for months.",
    phase: "Review Schedule (Dashboard)",
    timeline: true,
  },
  {
    id: "active-recall",
    icon: Zap,
    iconBg: "bg-amber-50 text-amber-600",
    borderTop: "border-amber-100",
    title: "Active Recall & the Generation Effect",
    science:
      "Passively re-reading notes is one of the weakest study strategies. Actively generating information forces your brain to reconstruct the memory network, creating richer and more durable encoding.",
    tip: "In the Recall phase, write freely without peeking. The AI grades substance, not style.",
    phase: "Recall phase",
  },
  {
    id: "memory-palace",
    icon: MapPin,
    iconBg: "bg-emerald-50 text-emerald-600",
    borderTop: "border-emerald-100",
    title: "Memory Palace (Method of Loci)",
    science:
      "The hippocampus evolved to track spatial location. By placing concepts inside a vivid imaginary space, you hijack this spatial system and give abstract ideas a concrete, memorable address.",
    tip: "Use a place you know intimately. The more vivid and absurd the imagery, the stronger the memory trace.",
    phase: "Study phase",
    steps: [
      "Choose a familiar space - your home, commute, or classroom.",
      "Walk a fixed path and identify 5-10 distinct stations.",
      "Place one key concept at each station as a vivid image.",
      "To recall, mentally walk the path and pick up each image in order.",
    ],
  },
  {
    id: "interleaving",
    icon: Shuffle,
    iconBg: "bg-indigo-50 text-indigo-600",
    borderTop: "border-indigo-100",
    title: "Interleaving",
    science:
      "Blocked practice feels productive but produces weak, context-dependent memory. Interleaving introduces desirable difficulty that forces discrimination between concepts, building flexible knowledge.",
    tip: "Rotate between subjects during a session. The slight confusion is evidence of deep learning.",
    phase: "Dashboard topic grid",
  },
  {
    id: "diffuse-mode",
    icon: Moon,
    iconBg: "bg-slate-100 text-slate-600",
    borderTop: "border-slate-200",
    title: "Diffuse Mode & Rest",
    science:
      "Your brain alternates between focused mode and diffuse mode. Memory consolidation happens almost exclusively during rest and sleep.",
    tip: "After a study session, take a 10-minute screen-free break. Prioritize sleep after new topics.",
    phase: "After every study session",
  },
];

export default function TechniquesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/20 to-purple-50/10">
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-sky-600 px-8 py-9">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 55%, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
        <div className="relative flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30">
            <FlaskConical size={26} className="text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Learning Techniques</h1>
            <p className="text-violet-100 text-sm mt-0.5">The neuroscience behind your study system</p>
          </div>
        </div>
      </div>

      <div className="p-8 max-w-4xl mx-auto">
        <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-2xl">
          NeuroPlan embeds these six techniques at the exact moment they are most effective. Understanding the
          science deepens engagement and helps you get more from every session.
        </p>

        <div className="space-y-5">
          {TECHNIQUES.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.id} className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className={`px-6 py-5 border-b ${t.borderTop}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-xl ${t.iconBg} shrink-0`}>
                      <Icon size={22} />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-base font-bold text-slate-900">{t.title}</h2>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">{t.science}</p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 space-y-4">
                  {t.steps && (
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">4-Step Guide</p>
                      <ol className="space-y-2">
                        {t.steps.map((step, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                            <span className="flex-shrink-0 w-5 h-5 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                              {i + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {t.timeline && (
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">SM-2 Review Pattern</p>
                      <div className="flex items-center gap-1">
                        {[
                          { label: "Learn", sub: "Today" },
                          { label: "Review 1", sub: "~Day 1" },
                          { label: "Review 2", sub: "~Day 7" },
                          { label: "Review 3", sub: "~Day 15+" },
                        ].map((item, i, arr) => (
                          <div key={item.label} className="flex items-center gap-1 flex-1 min-w-0">
                            <div className="flex-1 bg-blue-50 border border-blue-100 rounded-lg p-2 text-center">
                              <p className="text-xs font-bold text-blue-700">{item.label}</p>
                              <p className="text-xs text-blue-400 mt-0.5">{item.sub}</p>
                            </div>
                            {i < arr.length - 1 && <ArrowRight size={12} className="text-slate-300 shrink-0" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Practical Tip</p>
                    <p className="text-sm text-slate-700 leading-relaxed">{t.tip}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">You experience this during:</span>
                    <span className="text-xs font-semibold text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-0.5 rounded-full">
                      {t.phase}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-sky-50 border border-sky-100 rounded-2xl p-6 text-center">
          <p className="text-sm font-semibold text-sky-900 mb-1">Ready to put this into practice?</p>
          <p className="text-xs text-sky-600 mb-4">Every technique above is embedded directly into your study sessions.</p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-sky-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-sky-700 transition-colors"
          >
            Back to Dashboard
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
