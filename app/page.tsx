import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 px-6 py-16 text-zinc-100">
      <div className="mx-auto max-w-lg space-y-6">
        <p className="text-xs font-medium uppercase tracking-wide text-emerald-400/90">
          Carbon emissions dashboard
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          HanaLoop frontend exercise
        </h1>
        <p className="text-sm leading-relaxed text-zinc-400">
          Reference data loads from a fake API with latency. Open the dashboard
          to verify loading and error handling before charts and filters land.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
        >
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}
