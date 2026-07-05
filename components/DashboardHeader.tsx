import Link from "next/link";
import { signOut } from "@/app/auth/actions";

export default function DashboardHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-4xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          Hop<span className="text-emerald-600">Dragonfly</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/dashboard"
            className="font-medium text-slate-700 hover:text-emerald-700"
          >
            Dashboard
          </Link>
          <Link
            href="/assessment"
            className="font-medium text-slate-700 hover:text-emerald-700"
          >
            New assessment
          </Link>
          <form action={signOut}>
            <button className="font-medium text-slate-500 hover:text-slate-700">
              Sign out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
