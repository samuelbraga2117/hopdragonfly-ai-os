import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardHeader from "@/components/DashboardHeader";
import type { Assessment } from "@/lib/types";

const impactStyles: Record<string, string> = {
  High: "bg-emerald-100 text-emerald-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

export default async function AssessmentReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  // RLS ensures a user can only fetch their own assessment;
  // someone else's id simply returns no rows.
  const { data } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", id)
    .single();

  if (!data) {
    notFound();
  }

  const assessment = data as Assessment;
  const { recommendations } = assessment;

  return (
    <div className="min-h-screen bg-slate-50">
      <DashboardHeader />

      <main className="mx-auto max-w-4xl px-6 py-12 space-y-10">
        {/* Summary */}
        <section>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            AI Business Report
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">
            {assessment.business_name}
          </h1>
          <p className="mt-4 leading-relaxed text-slate-600">
            {recommendations.summary}
          </p>
        </section>

        {/* Company profile */}
        <section className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold">Company profile</h2>
          <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {[
              ["Industry", assessment.industry],
              ["Country", assessment.country],
              ["Employees", assessment.employee_count],
              ["Monthly revenue", assessment.monthly_revenue],
              ["Current tools", assessment.current_tools],
              [
                "Assessed on",
                new Date(assessment.created_at).toLocaleDateString(),
              ],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate-500">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
            <div className="sm:col-span-2">
              <dt className="text-sm text-slate-500">
                Biggest operational problem
              </dt>
              <dd className="font-medium">{assessment.biggest_problem}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-slate-500">30-day goal</dt>
              <dd className="font-medium">{assessment.desired_outcome}</dd>
            </div>
          </dl>
        </section>

        {/* AI opportunities */}
        <section>
          <h2 className="text-xl font-semibold">AI opportunities</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {recommendations.opportunities.map((opportunity) => (
              <div
                key={opportunity.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold">{opportunity.title}</h3>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${impactStyles[opportunity.impact]}`}
                  >
                    {opportunity.impact} impact
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {opportunity.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 30-day roadmap */}
        <section>
          <h2 className="text-xl font-semibold">Recommended 30-day roadmap</h2>
          <ol className="mt-4 space-y-4">
            {recommendations.roadmap.map((week) => (
              <li
                key={week.week}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
                    W{week.week}
                  </span>
                  <h3 className="font-semibold">{week.focus}</h3>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-14 text-sm text-slate-600">
                  {week.actions.map((action) => (
                    <li key={action}>{action}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Suggested AI agents */}
        <section>
          <h2 className="text-xl font-semibold">Suggested AI agents</h2>
          <p className="mt-1 text-sm text-slate-500">
            The start of your AI workforce — agents matched to your business.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {recommendations.agents.map((agent) => (
              <div
                key={agent.name}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="font-semibold">
                  {agent.name}
                  <span className="ml-2 text-sm font-normal text-slate-500">
                    {agent.role}
                  </span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {agent.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
