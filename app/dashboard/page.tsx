import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import DashboardHeader from "@/components/DashboardHeader";
import type { Assessment } from "@/lib/types";

export default async function DashboardListPage() {
  const supabase = await createClient();

  // RLS guarantees only the logged-in user's rows come back.
  const { data: assessments } = await supabase
    .from("assessments")
    .select("id, business_name, industry, created_at")
    .order("created_at", { ascending: false });

  const rows = (assessments ?? []) as Pick<
    Assessment,
    "id" | "business_name" | "industry" | "created_at"
  >[];

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-tight">
            Your assessments
          </h1>
          <Link
            href="/assessment"
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Start new assessment
          </Link>
        </div>

        {rows.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-slate-600">
              You haven&apos;t taken an assessment yet.
            </p>
            <Link
              href="/assessment"
              className="mt-4 inline-block rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              Start Free AI Assessment
            </Link>
          </div>
        ) : (
          <ul className="mt-8 space-y-3">
            {rows.map((assessment) => (
              <li key={assessment.id}>
                <Link
                  href={`/dashboard/${assessment.id}`}
                  className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">
                        {assessment.business_name}
                      </p>
                      <p className="text-sm text-slate-500">
                        {assessment.industry}
                      </p>
                    </div>
                    <p className="text-sm text-slate-400">
                      {new Date(assessment.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
