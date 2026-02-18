import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 py-12">
      <div className="w-full rounded-3xl bg-white/70 p-10 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-500">welcome to</p>
        <h1 className="mt-2 text-5xl font-bold text-kindly-slate">Kindly</h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          A calm, encouraging language app where every lesson feels friendly, even when a sentence is slightly... unusual.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="rounded-xl bg-kindly-slate px-5 py-3 text-white">
            Start learning
          </Link>
          <Link href="/login" className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-kindly-slate">
            Log in
          </Link>
          <Link href="/lesson" className="rounded-xl border border-slate-300 bg-kindly-peach px-5 py-3 text-kindly-slate">
            Try a lesson preview
          </Link>
        </div>
      </div>
    </main>
  );
}
