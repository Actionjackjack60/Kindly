import Link from "next/link";

// Mock signup page for initial scaffolding.
export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md items-center px-6">
      <section className="w-full rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Create your Kindly account</h1>
        <p className="mt-2 text-sm text-slate-600">Small daily lessons. Steady progress. Mildly odd examples.</p>

        <form className="mt-4 space-y-3">
          <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Name" type="text" />
          <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Email" type="email" />
          <input className="w-full rounded-xl border border-slate-200 px-4 py-3" placeholder="Password" type="password" />
          <Link href="/lesson" className="block rounded-xl bg-kindly-slate px-4 py-3 text-center text-white">
            Mock sign up
          </Link>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Already learning? <Link href="/login" className="underline">Log in</Link>
        </p>
      </section>
    </main>
  );
}
