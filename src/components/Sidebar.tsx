"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  BrainCircuit,
  GraduationCap,
  Library,
  X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, showBadge: true },
  { href: "/catalog", label: "Course Catalog", icon: Library },
  { href: "/syllabus", label: "My Syllabus", icon: BookOpen },
  { href: "/study", label: "Study Session", icon: GraduationCap },
  { href: "/techniques", label: "Techniques", icon: FlaskConical },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen = true, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [dueCount, setDueCount] = useState(0);

  useEffect(() => {
    fetch("/api/dashboard/due-count")
      .then((r) => r.json())
      .then((d) => setDueCount(d.count ?? 0))
      .catch(() => {});
  }, [pathname]);

  return (
    <>
      {onClose && isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen w-60 flex flex-col z-50 transition-transform duration-300 ease-in-out
          ${onClose ? (isOpen ? "translate-x-0" : "-translate-x-full") : "translate-x-0 hidden md:flex"}`}
        style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)" }}
      >
        <div className="px-5 pt-6 pb-5 border-b border-white/10 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2.5 group" onClick={onClose}>
            <div className="p-1.5 bg-gradient-to-br from-teal-500 to-sky-500 rounded-xl shadow-lg">
              <BrainCircuit size={20} className="text-white" />
            </div>
            <span className="text-white font-extrabold text-lg tracking-tight">
              NeuroPlan <span className="text-teal-300">AI</span>
            </span>
          </Link>
          {onClose && (
            <button
              onClick={onClose}
              className="md:hidden p-1 text-white/60 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          )}
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ href, label, icon: Icon, showBadge }) => {
            const isActive =
              href === "/dashboard"
                ? pathname === "/dashboard" || pathname === "/"
                : pathname.startsWith(href);
            const badge = showBadge && dueCount > 0;
            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-teal-500 to-sky-500 text-white shadow-md"
                    : "text-slate-300 hover:bg-white/8 hover:text-white"
                }`}
              >
                <Icon size={17} className={isActive ? "text-white" : "text-slate-400"} />
                <span className="flex-1">{label}</span>
                {badge && (
                  <span className="ml-auto min-w-[20px] h-5 px-1.5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                    {dueCount > 99 ? "99+" : dueCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-2 justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <p className="text-slate-400 text-xs">Built on neuroscience</p>
          </div>
        </div>
      </aside>
    </>
  );
}
