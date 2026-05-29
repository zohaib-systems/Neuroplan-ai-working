"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showSidebar = pathname !== "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {showSidebar && (
        <>
          <div className="hidden md:block">
            <Sidebar />
          </div>
          <Sidebar isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        </>
      )}

      <main className={`flex-1 min-h-screen ${showSidebar ? "md:ml-60" : ""}`}>
        {showSidebar && (
          <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-slate-200 bg-white sticky top-0 z-30">
            <button
              onClick={() => setMobileOpen(true)}
              className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Open navigation"
            >
              <Menu size={22} />
            </button>
            <span className="font-bold text-slate-800 text-sm">NeuroPlan AI</span>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
