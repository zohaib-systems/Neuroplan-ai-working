"use client";

import { useState, useEffect } from "react";
import { MapPin, ChevronDown, ChevronUp, Loader2, ChevronRight, BookOpen, Lightbulb } from "lucide-react";
import FlashcardPlayer from "@/components/FlashcardPlayer";

type DeckCard = { id: string; topicId: string; front: string; back: string };

type Props = {
  topicId: string;
  topicDescription: string;
  flashcards: DeckCard[];
  onComplete: () => void;
};

const MICRO_TIPS = [
  "After this session, take a 10-minute break. Consolidation happens in downtime.",
  "Spaced practice beats massed practice. Return in 1, 7, and 30 days.",
  "Sleep is your brain's filing system. Reviewing before bed sticks longer.",
  "Explain what you learned to an imaginary student. Teaching deepens learning.",
  "Interleaving topics feels harder but builds flexible knowledge.",
  "Struggle during recall is a sign that learning is happening.",
];

export default function StudyPanel({ topicId, topicDescription, flashcards: initialCards, onComplete }: Props) {
  const [notes, setNotes] = useState<string[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [notesError, setNotesError] = useState<string | null>(null);
  const [cards, setCards] = useState<DeckCard[]>(initialCards);
  const [cardsLoading, setCardsLoading] = useState(initialCards.length === 0);
  const [palaceOpen, setPalaceOpen] = useState(false);
  const [palaceStep, setPalaceStep] = useState(0);
  const [tipIndex] = useState(() => Math.floor(Math.random() * MICRO_TIPS.length));

  useEffect(() => {
    async function fetchNotes() {
      try {
        const res = await fetch(`/api/topics/${topicId}/study-notes`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "Failed to load notes");
        setNotes(data.notes);
      } catch (e) {
        setNotesError(e instanceof Error ? e.message : "Failed to load notes");
      } finally {
        setNotesLoading(false);
      }
    }
    fetchNotes();
  }, [topicId]);

  useEffect(() => {
    if (initialCards.length > 0) return;
    async function generateCards() {
      try {
        const res = await fetch("/api/generate-cards", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topicId }),
        });
        const data = await res.json();
        if (res.ok && data.cards) setCards(data.cards);
      } catch {}
      finally {
        setCardsLoading(false);
      }
    }
    generateCards();
  }, [topicId, initialCards.length]);

  const palaceSteps = [
    {
      emoji: "🏠",
      title: "Choose your location",
      text: "Picture a place you know well. Walk through it and pick 3 to 5 distinct spots.",
    },
    {
      emoji: "📌",
      title: "Place each key concept",
      text: "Assign each key concept to a spot with a vivid, unusual mental image.",
    },
    {
      emoji: "🚶",
      title: "Walk through it mentally",
      text: "Mentally walk the path and recall each concept at its location.",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-1.5 bg-sky-50 rounded-lg">
            <BookOpen size={15} className="text-sky-500" />
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Topic Overview</h3>
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">{topicDescription}</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-900 text-sm mb-3">Key Concepts</h3>
        {notesLoading && (
          <div className="flex items-center gap-2 text-slate-400 py-4">
            <Loader2 size={16} className="animate-spin text-sky-400" />
            <span className="text-sm">Generating study notes...</span>
          </div>
        )}
        {notesError && <p className="text-sm text-red-600">⚠️ {notesError}</p>}
        {!notesLoading && !notesError && (
          <ul className="space-y-3">
            {notes.map((note, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shrink-0" />
                {note}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100 rounded-2xl overflow-hidden">
        <button
          onClick={() => setPalaceOpen((o) => !o)}
          className="w-full flex items-center justify-between px-5 py-4 hover:bg-violet-100/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-100 rounded-xl">
              <MapPin size={17} className="text-violet-600" />
            </div>
            <div className="text-left">
              <p className="font-bold text-violet-900 text-sm">Memory Palace Technique</p>
              <p className="text-violet-500 text-xs mt-0.5">Encode key concepts spatially</p>
            </div>
          </div>
          {palaceOpen ? (
            <ChevronUp size={17} className="text-violet-400" />
          ) : (
            <ChevronDown size={17} className="text-violet-400" />
          )}
        </button>

        {palaceOpen && (
          <div className="px-5 pb-5">
            <div className="bg-white rounded-2xl p-4 border border-violet-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                {palaceSteps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPalaceStep(i)}
                    className={`flex-1 h-1.5 rounded-full transition-all ${
                      i <= palaceStep ? "bg-violet-500" : "bg-violet-100"
                    }`}
                  />
                ))}
              </div>
              <div className="text-center space-y-2">
                <span className="text-3xl">{palaceSteps[palaceStep].emoji}</span>
                <p className="font-bold text-slate-800 text-sm">{palaceSteps[palaceStep].title}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{palaceSteps[palaceStep].text}</p>
              </div>
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => setPalaceStep((s) => Math.max(0, s - 1))}
                  disabled={palaceStep === 0}
                  className="text-xs text-violet-600 hover:text-violet-800 disabled:opacity-30 font-semibold"
                >
                  ← Previous
                </button>
                {palaceStep < palaceSteps.length - 1 ? (
                  <button
                    onClick={() => setPalaceStep((s) => s + 1)}
                    className="text-xs text-violet-600 hover:text-violet-800 font-semibold"
                  >
                    Next →
                  </button>
                ) : (
                  <span className="text-xs text-emerald-600 font-semibold">✓ Complete</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-900 text-sm mb-4">Flashcard Practice</h3>
        {cardsLoading ? (
          <div className="flex items-center gap-2 text-slate-400 py-6">
            <Loader2 size={16} className="animate-spin text-sky-400" />
            <span className="text-sm">Generating flashcards...</span>
          </div>
        ) : (
          <FlashcardPlayer cards={cards} />
        )}
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-100 rounded-2xl px-4 py-3 flex items-start gap-3">
        <div className="p-1.5 bg-amber-100 rounded-lg shrink-0 mt-0.5">
          <Lightbulb size={15} className="text-amber-600" />
        </div>
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-wide">Neuroscience Tip</p>
          <p className="text-sm text-amber-700 mt-0.5 leading-relaxed">{MICRO_TIPS[tipIndex]}</p>
        </div>
      </div>

      <button
        onClick={onComplete}
        className="w-full py-3 px-4 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-bold text-sm hover:from-violet-700 hover:to-purple-700 transition-all shadow-sm flex items-center justify-center gap-2"
      >
        I have studied this - Start Active Recall
        <ChevronRight size={16} />
      </button>
    </div>
  );
}
