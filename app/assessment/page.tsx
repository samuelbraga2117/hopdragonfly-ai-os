import Link from "next/link";
import { submitAssessment } from "./actions";

const INDUSTRIES = [
  "Retail & E-commerce",
  "Food & Hospitality",
  "Professional Services",
  "Health & Wellness",
  "Construction & Trades",
  "Manufacturing",
  "Real Estate",
  "Transportation & Logistics",
  "Education & Training",
  "Other",
];

const EMPLOYEE_RANGES = ["Just me", "2–5", "6–10", "11–25", "26–50", "51+"];

const REVENUE_RANGES = [
  "Under $10k",
  "$10k – $50k",
  "$50k – $100k",
  "$100k – $500k",
  "Over $500k",
  "Prefer not to say",
];

const inputClass =
  "mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500";
const labelClass = "block text-sm font-medium text-slate-700";

export default async function AssessmentPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-2xl px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight">
            Hop<span className="text-emerald-600">Dragonfly</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight">
          Free AI Business Assessment
        </h1>
        <p className="mt-2 text-slate-600">
          Eight quick questions. Your answers shape your AI opportunity
          report and 30-day roadmap.
        </p>

        {error && (
          <p className="mt-6 rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <form
          action={submitAssessment}
          className="mt-8 space-y-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div>
            <label htmlFor="business_name" className={labelClass}>
              Business name
            </label>
            <input
              id="business_name"
              name="business_name"
              type="text"
              required
              placeholder="e.g. Riverside Bakery"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="industry" className={labelClass}>
              Industry
            </label>
            <select
              id="industry"
              name="industry"
              required
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled>
                Select your industry
              </option>
              {INDUSTRIES.map((industry) => (
                <option key={industry} value={industry}>
                  {industry}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="country" className={labelClass}>
              Country
            </label>
            <input
              id="country"
              name="country"
              type="text"
              required
              placeholder="e.g. United States"
              className={inputClass}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="employee_count" className={labelClass}>
                Number of employees
              </label>
              <select
                id="employee_count"
                name="employee_count"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {EMPLOYEE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="monthly_revenue" className={labelClass}>
                Monthly revenue range
              </label>
              <select
                id="monthly_revenue"
                name="monthly_revenue"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select a range
                </option>
                {REVENUE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="biggest_problem" className={labelClass}>
              Biggest operational problem
            </label>
            <textarea
              id="biggest_problem"
              name="biggest_problem"
              required
              rows={3}
              placeholder="e.g. We spend hours every day answering the same customer questions by phone and email."
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="current_tools" className={labelClass}>
              Current software / tools used
            </label>
            <input
              id="current_tools"
              name="current_tools"
              type="text"
              required
              placeholder="e.g. QuickBooks, Gmail, Square, Excel"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="desired_outcome" className={labelClass}>
              Desired outcome in the next 30 days
            </label>
            <textarea
              id="desired_outcome"
              name="desired_outcome"
              required
              rows={3}
              placeholder="e.g. Cut time spent on customer emails in half so I can focus on growing sales."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
          >
            Get My AI Report
          </button>
        </form>
      </main>
    </div>
  );
}
