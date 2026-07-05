import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-lg font-bold tracking-tight">
            Hop<span className="text-emerald-600">Dragonfly</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            {user ? (
              <Link
                href="/dashboard"
                className="font-medium text-slate-700 hover:text-emerald-700"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className="font-medium text-slate-700 hover:text-emerald-700"
              >
                Sign in
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-600">
            The AI Operating System for Small Business
          </p>
          <h1 className="mx-auto max-w-3xl text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Give your small business an AI workforce.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Answer eight questions about your business and get a personalized
            AI opportunity report, a 30-day roadmap, and the AI agents to
            execute it.
          </p>
          <div className="mt-10">
            <Link
              href="/assessment"
              className="inline-block rounded-lg bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Start Free AI Assessment
            </Link>
            <p className="mt-3 text-sm text-slate-500">
              Takes about 3 minutes. No credit card required.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-slate-100 bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              How it works
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Assess",
                  body: "Tell us about your business — industry, team size, biggest operational problem, and where you want to be in 30 days.",
                },
                {
                  step: "2",
                  title: "Plan",
                  body: "Get a prioritized list of AI opportunities and a week-by-week 30-day roadmap tailored to your answers.",
                },
                {
                  step: "3",
                  title: "Deploy",
                  body: "See which AI agents fit your business — the beginnings of your AI workforce, matched to your actual problems.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                    {item.step}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} HopDragonfly. An AI team for every
          small business.
        </div>
      </footer>
    </div>
  );
}
