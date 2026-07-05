import Link from "next/link";
import { signIn, signUp } from "@/app/auth/actions";

/**
 * One page handles both sign in and sign up: the email/password fields
 * are shared, and the two submit buttons target different server actions
 * via formAction. searchParams carries error/info messages from those
 * actions (a full-page redirect pattern — no client state needed).
 */
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string; next?: string }>;
}) {
  const { error, message, next } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <Link href="/" className="mb-8 text-xl font-bold tracking-tight">
        Hop<span className="text-emerald-600">Dragonfly</span>
      </Link>

      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold">Welcome</h1>
        <p className="mt-1 text-sm text-slate-500">
          Sign in or create an account to start your free AI assessment.
        </p>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}
        {message && (
          <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            {message}
          </p>
        )}

        <form className="mt-6 space-y-4">
          {/* Preserve the page the user was trying to reach */}
          <input type="hidden" name="next" value={next ?? "/assessment"} />

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete="current-password"
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="space-y-2 pt-2">
            <button
              formAction={signIn}
              className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Sign in
            </button>
            <button
              formAction={signUp}
              className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Create account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
