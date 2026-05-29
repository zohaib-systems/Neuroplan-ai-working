"use client";

import { useState } from "react";
import { UploadCloud, Loader2, FileText, Cpu } from "lucide-react";
import { SyllabusData } from "@/lib/validations/syllabus";

interface UploadProps {
  onComplete: (data: SyllabusData) => void;
}

export default function SyllabusUpload({ onComplete }: UploadProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/parse-syllabus", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let message = "Failed to parse syllabus";
        try {
          const errorPayload = await response.json();
          if (typeof errorPayload?.error === "string" && errorPayload.error.trim()) {
            message = errorPayload.error;
          }
        } catch {}
        throw new Error(message);
      }

      const data: SyllabusData = await response.json();
      onComplete(data);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong while parsing your syllabus.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-2xl transition-all overflow-hidden ${
          loading
            ? "border-sky-400 bg-sky-50"
            : dragging
            ? "border-sky-500 bg-sky-50 scale-[1.01]"
            : "border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/30"
        }`}
      >
        <label htmlFor="file-upload" className="sr-only">
          Upload syllabus file
        </label>
        <input
          type="file"
          onChange={handleFileUpload}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={() => setDragging(false)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
          id="file-upload"
          aria-label="Upload syllabus file"
          disabled={loading}
          accept=".pdf,.txt"
        />

        <div className="flex flex-col items-center justify-center px-8 py-14 space-y-4 pointer-events-none">
          {loading ? (
            <>
              <div className="relative">
                <div className="p-4 bg-sky-100 rounded-full">
                  <Cpu size={36} className="text-sky-600" />
                </div>
                <div className="absolute -bottom-1 -right-1 p-1 bg-white rounded-full shadow">
                  <Loader2 size={16} className="text-sky-500 animate-spin" />
                </div>
              </div>
              <div className="text-center">
                <p className="text-sky-700 font-bold text-base">AI is architecting your study plan...</p>
                <p className="text-sky-400 text-sm mt-1">This takes about 15 to 30 seconds</p>
              </div>
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-sky-400 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="p-5 bg-gradient-to-br from-sky-100 to-blue-100 rounded-2xl">
                <UploadCloud size={36} className="text-sky-600" />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-slate-800">
                  {dragging ? "Drop it here" : "Click to upload or drag and drop"}
                </p>
                <p className="text-slate-400 text-sm mt-1">University syllabus: PDF or TXT</p>
              </div>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <FileText size={13} />
                  PDF supported
                </div>
                <div className="w-1 h-1 rounded-full bg-slate-300" />
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <FileText size={13} />
                  TXT supported
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-3 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm flex items-center gap-2">
          <span className="shrink-0">⚠️</span>
          {error}
        </div>
      )}
    </div>
  );
}
