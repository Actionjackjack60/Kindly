"use client";

import { useEffect, useMemo, useState } from "react";
import lessonData from "@/data/lessons.json";
import type { LessonData } from "@/lib/types";
import Mascot from "@/components/Mascot";

const MAX_HEARTS = 5;
const STREAK_KEY = "kindly-streak";
const LAST_PLAYED_KEY = "kindly-last-played";

// Main interactive lesson flow: question rendering, feedback, hearts, and streaks.
export default function LessonCard() {
  const lesson = lessonData as LessonData;
  const [index, setIndex] = useState(0);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);

  const currentItem = lesson.items[index];
  const complete = index >= lesson.items.length;

  useEffect(() => {
    const savedStreak = Number(localStorage.getItem(STREAK_KEY) ?? "0");
    const lastPlayed = localStorage.getItem(LAST_PLAYED_KEY);
    const today = new Date().toDateString();

    if (!lastPlayed) {
      localStorage.setItem(STREAK_KEY, "1");
      localStorage.setItem(LAST_PLAYED_KEY, today);
      setStreak(1);
      return;
    }

    const days = Math.floor((new Date(today).getTime() - new Date(lastPlayed).getTime()) / 86_400_000);

    if (days === 0) {
      setStreak(savedStreak || 1);
      return;
    }

    if (days === 1) {
      const nextStreak = Math.max(savedStreak + 1, 1);
      localStorage.setItem(STREAK_KEY, String(nextStreak));
      localStorage.setItem(LAST_PLAYED_KEY, today);
      setStreak(nextStreak);
      return;
    }

    localStorage.setItem(STREAK_KEY, "1");
    localStorage.setItem(LAST_PLAYED_KEY, today);
    setStreak(1);
  }, []);

  const mascotState = useMemo(() => {
    if (isCorrect === null) return "idle";
    return isCorrect ? "correct" : "incorrect";
  }, [isCorrect]);

  const handleChoice = (option: string) => {
    if (selected || complete) return;

    const answerIsCorrect = option === currentItem.correctOption;
    setSelected(option);
    setIsCorrect(answerIsCorrect);

    if (!answerIsCorrect) {
      setHearts((prev) => Math.max(prev - 1, 0));
    }
  };

  const handleContinue = () => {
    if (hearts <= 0) return;

    if (index < lesson.items.length - 1) {
      setIndex((prev) => prev + 1);
      setSelected(null);
      setIsCorrect(null);
      return;
    }

    setIndex(lesson.items.length);
  };

  const restartLesson = () => {
    setHearts(MAX_HEARTS);
    setIndex(0);
    setSelected(null);
    setIsCorrect(null);
  };

  if (hearts <= 0) {
    return (
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Out of hearts</h2>
        <p className="mt-2 text-sm text-slate-600">Take a short breath, then try again. Kindly believes in second attempts.</p>
        <button onClick={restartLesson} className="mt-4 rounded-xl bg-kindly-slate px-4 py-2 text-white">
          Refill hearts and restart
        </button>
      </section>
    );
  }

  if (complete) {
    return (
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Lesson complete</h2>
        <p className="mt-2 text-sm text-slate-600">You finished every sentence. Some of them were normal.</p>
        <button onClick={restartLesson} className="mt-4 rounded-xl bg-kindly-slate px-4 py-2 text-white">
          Practice again
        </button>
      </section>
    );
  }

  return (
    <section className="grid gap-4 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-[1fr_220px]">
      <div>
        <div className="mb-4 flex items-center justify-between text-sm">
          <span>❤️ Hearts: {hearts}</span>
          <span>🔥 Streak: {streak} day(s)</span>
        </div>
        <p className="text-xs uppercase tracking-wide text-slate-500">{lesson.language}</p>
        <h2 className="mt-2 text-2xl font-semibold">{currentItem.targetSentence}</h2>
        <p className="mt-2 text-xs text-slate-500">Tone: {currentItem.mood}</p>

        <div className="mt-4 space-y-2">
          {currentItem.options.map((option) => {
            const showCorrect = selected && option === currentItem.correctOption;
            const showWrong = selected === option && !isCorrect;

            return (
              <button
                key={option}
                onClick={() => handleChoice(option)}
                className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                  showCorrect
                    ? "border-emerald-300 bg-emerald-50"
                    : showWrong
                      ? "border-rose-300 bg-rose-50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-4 rounded-xl bg-kindly-lilac p-3 text-sm">
            {isCorrect ? "Correct. The meaning landed safely." : `Not quite. Correct answer: ${currentItem.correctOption}`}
          </div>
        )}

        <button
          onClick={handleContinue}
          disabled={!selected}
          className="mt-4 rounded-xl bg-kindly-slate px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
        </button>
      </div>
      <Mascot state={mascotState} />
    </section>
  );
}
