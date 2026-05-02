"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useEmissionStore } from "@/store/useEmissionStore";

export default function DashboardPage() {
  const {
    countries,
    companies,
    posts,
    dataStatus,
    dataError,
    loadReferenceData,
    clearDataError,
  } = useEmissionStore();

  useEffect(() => {
    void loadReferenceData();
  }, [loadReferenceData]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-400/90">
              HanaLoop exercise
            </p>
            <h1 className="text-lg font-semibold text-white">Dashboard</h1>
          </div>
          <Link
            href="/"
            className="text-sm text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
          >
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-6 py-8">
        {dataStatus === "loading" && (
          <p className="text-sm text-zinc-400" role="status">
            Loading reference data (simulated network latency)…
          </p>
        )}

        {dataStatus === "error" && (
          <div
            className="rounded-lg border border-red-900/60 bg-red-950/40 px-4 py-3 text-sm text-red-100"
            role="alert"
          >
            <p className="font-medium">Could not load data</p>
            <p className="mt-1 text-red-200/90">{dataError}</p>
            <button
              type="button"
              onClick={() => {
                clearDataError();
                void loadReferenceData();
              }}
              className="mt-3 rounded-md bg-red-900/80 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-800"
            >
              Retry
            </button>
          </div>
        )}

        {dataStatus === "ready" && (
          <section className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Countries" value={countries.length} />
            <StatCard label="Companies" value={companies.length} />
            <StatCard label="Posts" value={posts.length} />
          </section>
        )}

        {dataStatus === "ready" && (
          <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 text-sm text-zinc-300">
            <p className="font-medium text-zinc-100">Next steps</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-zinc-400">
              <li>Navigation drawer + charts (Recharts)</li>
              <li>Filters wired to store</li>
              <li>Posts editor with optimistic updates + rollback</li>
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
        {label}
      </p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-white">
        {value}
      </p>
    </div>
  );
}
