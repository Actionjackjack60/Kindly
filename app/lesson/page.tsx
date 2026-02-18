import Link from "next/link";
import LessonCard from "@/components/LessonCard";

export default function LessonPage() {
  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-10">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Kindly lesson</p>
          <h1 className="text-3xl font-semibold">Sentence practice</h1>
        </div>
        <Link href="/" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm">
          Back home
        </Link>
      </header>

      <LessonCard />
    </main>
  );
}
