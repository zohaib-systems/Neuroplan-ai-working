import { db } from "@/lib/db";
import { Library } from "lucide-react";
import CatalogClient from "./CatalogClient";

export const dynamic = "force-dynamic";
export const metadata = { title: "Course Catalog - NeuroPlan AI" };

export default async function CatalogPage() {
  const courses = await db.catalogCourse.findMany({
    include: {
      chapters: {
        orderBy: { position: "asc" },
        include: {
          topics: { orderBy: { position: "asc" } },
        },
      },
    },
    orderBy: { createdAt: "asc" },
  });

  const totalTopics = courses.reduce(
    (sum, c) => sum + c.chapters.reduce((s, ch) => s + ch.topics.length, 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-50/20 to-indigo-50/10">
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-600 px-8 py-9">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(circle at 25% 55%, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />
        <div className="relative flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm border border-white/30">
              <Library size={26} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">Course Catalog</h1>
              <p className="text-blue-100 text-sm mt-0.5">
                Expert-built courses designed around learning science
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-white/80 text-sm">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-white">{courses.length}</p>
              <p className="text-xs text-blue-200">Courses</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-white">
                {courses.reduce((sum, c) => sum + c.chapters.length, 0)}
              </p>
              <p className="text-xs text-blue-200">Chapters</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-white">{totalTopics}</p>
              <p className="text-xs text-blue-200">Topics</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 max-w-6xl mx-auto">
        <p className="text-slate-600 text-sm leading-relaxed mb-8 max-w-2xl">
          Browse our library of curated courses. Click <strong>Start Learning</strong> to add a course
          to your dashboard - the first topic unlocks immediately and the rest follow as you master each one.
        </p>

        <CatalogClient courses={courses} />
      </div>
    </div>
  );
}
