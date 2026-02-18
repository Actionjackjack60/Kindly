"use client";

type MascotProps = {
  state: "idle" | "correct" | "incorrect";
};

// Mascot placeholder that reacts to answers without using heavy visuals.
const mascotState = {
  idle: { emoji: "🫧", line: "I am calmly rooting for you." },
  correct: { emoji: "🌼", line: "Kindly says: Nice work. That felt right." },
  incorrect: { emoji: "🫠", line: "Kindly says: Not quite. The sentence is still waiting." }
};

export default function Mascot({ state }: MascotProps) {
  const content = mascotState[state];

  return (
    <aside className="rounded-2xl bg-white/70 p-4 shadow-sm">
      <p className="text-3xl" aria-hidden>
        {content.emoji}
      </p>
      <p className="mt-2 text-sm text-kindly-slate">{content.line}</p>
    </aside>
  );
}
