import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  BrainCircuit,
  ArrowRight,
  Target,
  BookOpen,
  Clock,
  FileText,
  Brain,
  Lightbulb,
  CheckCircle,
  Calendar,
  MapPin,
  Shuffle,
  Moon,
} from "lucide-react";

export default function Home() {
  const techniques = [
    {
      icon: Brain,
      title: "Testing Effect",
      research: "Roediger & Karpicke, 2006",
      benefit:
        "Pre-testing activates prior knowledge and primes the brain to encode answers more deeply.",
    },
    {
      icon: Calendar,
      title: "Spaced Repetition",
      research: "Ebbinghaus, 1885",
      benefit:
        "Timed reviews reset the forgetting curve so knowledge stays accessible for months.",
    },
    {
      icon: Target,
      title: "Active Recall",
      research: "Bjork & Bjork, 1992",
      benefit:
        "Retrieval strengthens memory traces more than re-reading ever can.",
    },
    {
      icon: MapPin,
      title: "Memory Palace",
      research: "Yates, 1966",
      benefit:
        "Spatial anchors make abstract concepts feel vivid and easy to revisit.",
    },
    {
      icon: Shuffle,
      title: "Interleaving",
      research: "Rohrer & Taylor, 2007",
      benefit:
        "Mixing topics creates desirable difficulty that builds flexible knowledge.",
    },
    {
      icon: Moon,
      title: "Diffuse Mode",
      research: "Oakley, 2014",
      benefit:
        "Rest and sleep consolidate learning when the brain shifts to background mode.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#103056]">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between sticky top-0 bg-[#F5F7FB]/90 backdrop-blur-sm z-40">
        <div className="flex items-center gap-2">
          <div className="bg-[#0F766E] rounded-xl p-2 shadow-lg">
            <BrainCircuit className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </div>
          <span className="text-base sm:text-xl font-bold tracking-tight">NeuroPlan AI</span>
        </div>
        <div className="hidden md:flex gap-6 sm:gap-8 text-sm font-semibold opacity-70">
          <a href="#how-it-works" className="hover:opacity-100 transition-opacity">
            How it Works
          </a>
          <a href="#science" className="hover:opacity-100 transition-opacity">
            Science
          </a>
          <a href="#features" className="hover:opacity-100 transition-opacity">
            Features
          </a>
        </div>
        <Button asChild className="rounded-full bg-[#103056] hover:bg-[#103056]/90 px-4 sm:px-6 text-sm sm:text-base">
          <Link href="/dashboard">Launch App</Link>
        </Button>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6">
        <section className="py-12 sm:py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="space-y-6 sm:space-y-8">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-[#0F766E]/10 text-[#0F766E] font-bold text-xs uppercase tracking-widest border border-[#0F766E]/20">
                <Target className="w-3 h-3" />
                Intelligence Driven Study
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Turn any syllabus into a <span className="text-[#0F766E]">precision study plan</span>.
              </h1>
              <p className="text-base sm:text-lg lg:text-xl opacity-70 leading-relaxed max-w-xl">
                NeuroPlan AI transforms dense course outlines into atomic learning units,
                then guides you through a four-phase loop that makes retention inevitable.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-2 sm:pt-4">
                <Button asChild size="lg" className="rounded-full bg-[#0F766E] hover:bg-[#0F766E]/90 shadow-xl shadow-[#0F766E]/20 group">
                  <Link href="/dashboard" className="group">
                    Start Learning Free
                    <ArrowRight className="ml-2 w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full">
                  See the Flow
                </Button>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0F766E]/20 to-transparent blur-3xl rounded-full" />
              <div className="relative bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-white">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-emerald-500" />
                      </div>
                      <div>
                        <p className="text-sm font-bold">SM-2 Efficiency</p>
                        <p className="text-xs opacity-60">Optimizing Retention</p>
                      </div>
                    </div>
                    <span className="text-xl font-bold text-emerald-500">+142%</span>
                  </div>
                  <div className="space-y-4">
                    {["Neurobiology 101", "Discrete Mathematics", "Macro Economics"].map((label, idx) => (
                      <div key={label} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold uppercase tracking-widest opacity-60">
                          <span>{label}</span>
                          <span>{[85, 42, 68][idx]}%</span>
                        </div>
                        <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-[#0F766E]" style={{ width: `${[85, 42, 68][idx]}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6 grid grid-cols-2 gap-4">
                    <div className="bg-[#F5F7FB] p-4 rounded-2xl flex items-center gap-3">
                      <BookOpen className="w-5 h-5 opacity-40" />
                      <div>
                        <p className="text-xs opacity-60 font-bold uppercase">Topics</p>
                        <p className="text-lg font-bold">12 Active</p>
                      </div>
                    </div>
                    <div className="bg-[#F5F7FB] p-4 rounded-2xl flex items-center gap-3">
                      <Clock className="w-5 h-5 opacity-40" />
                      <div>
                        <p className="text-xs opacity-60 font-bold uppercase">Next Review</p>
                        <p className="text-lg font-bold">2 hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-16 sm:py-20 lg:py-28">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">How it works</h2>
            <p className="opacity-70 max-w-2xl mx-auto text-base sm:text-lg">
              Three steps to move from overload to mastery.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                num: "1",
                title: "Upload Your Syllabus",
                desc: "Paste a PDF or outline. Gemini structures it into atomic learning units.",
              },
              {
                num: "2",
                title: "Get Your Study Plan",
                desc: "Difficulty ratings, flashcards, and SM-2 review dates are generated instantly.",
              },
              {
                num: "3",
                title: "Master Through the Loop",
                desc: "Pre-test, study with memory palace, AI recall, and a final quiz to unlock the next topic.",
              },
            ].map((step) => (
              <div key={step.num} className="relative">
                <div className="absolute -top-8 left-0 text-6xl sm:text-7xl font-bold text-[#0F766E]/10">
                  {step.num}
                </div>
                <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 relative z-10">
                  <h3 className="text-lg sm:text-xl font-bold mb-3 text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="science" className="py-16 sm:py-20 lg:py-28 bg-white -mx-4 sm:-mx-6 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
                Science-first learning
              </h2>
              <p className="opacity-70 max-w-2xl mx-auto text-base sm:text-lg text-slate-700">
                Backed by a century of cognitive neuroscience.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {techniques.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.title}
                    className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-5 sm:p-6 border border-slate-200 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-white rounded-lg">
                        <Icon className="w-5 h-5 text-[#0F766E]" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                        {tech.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed mb-3">
                      {tech.benefit}
                    </p>
                    <p className="text-xs text-slate-400 font-medium">{tech.research}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-20 lg:py-28">
          <div className="text-center space-y-4 mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Core Features</h2>
            <p className="opacity-70 max-w-2xl mx-auto text-base sm:text-lg">
              Everything you need to study intelligently.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: "AI-Powered Parsing",
                desc: "Upload any syllabus. Gemini extracts topics, difficulty, and sequencing.",
                icon: FileText,
              },
              {
                title: "Smart Scheduling",
                desc: "SM-2 automatically sets optimal review dates to beat forgetting.",
                icon: Calendar,
              },
              {
                title: "Active Recall Testing",
                desc: "AI graded recall proves understanding, not just reading.",
                icon: CheckCircle,
              },
              {
                title: "Memory Palace",
                desc: "Spatial encoding makes complex material feel unforgettable.",
                icon: Lightbulb,
              },
              {
                title: "Topic Unlocking",
                desc: "Score 60%+ on the final quiz to advance.",
                icon: Target,
              },
              {
                title: "Progress Tracking",
                desc: "See mastery, streaks, and review queues at a glance.",
                icon: BookOpen,
              },
            ].map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all"
                >
                  <div className="p-3 bg-[#0F766E]/10 rounded-xl w-fit mb-4">
                    <Icon className="w-6 h-6 text-[#0F766E]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#103056]/10 py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-[#0F766E] rounded-lg p-1.5">
                  <BrainCircuit className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold">NeuroPlan AI</span>
              </div>
              <p className="text-xs sm:text-sm opacity-60">
                Built on neuroscience for the future of learning.
              </p>
            </div>
            <div>
              <p className="font-bold text-sm mb-2">Product</p>
              <div className="space-y-1 text-xs opacity-60">
                <p>
                  <Link href="/dashboard" className="hover:opacity-100">
                    Dashboard
                  </Link>
                </p>
                <p>
                  <Link href="/techniques" className="hover:opacity-100">
                    Learning Techniques
                  </Link>
                </p>
              </div>
            </div>
            <div>
              <p className="font-bold text-sm mb-2">Links</p>
              <div className="space-y-1 text-xs opacity-60">
                <p>
                  <a href="#how-it-works" className="hover:opacity-100">
                    How it Works
                  </a>
                </p>
                <p>
                  <a href="#science" className="hover:opacity-100">
                    Our Science
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6 sm:pt-8 text-center text-xs sm:text-sm opacity-60">
            <p>© 2026 NeuroPlan AI. Built for the future of learning.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
