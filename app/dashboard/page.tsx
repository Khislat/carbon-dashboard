"use client";

import { useEffect, useMemo } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useEmissionStore } from "@/store/useEmissionStore";
import { EmissionsLineChart } from "@/components/charts/EmissionsLineChart";
import { EmissionsPieChart } from "@/components/charts/EmissionsPieChart";
import { FilterBar } from "@/components/dashboard/FilterBar";
import {
  aggregateBySource,
  aggregateMonthlyTotals,
  getFilteredCompanies,
  monthOverMonthChange,
  topEmitterCompany,
  totalEmissionsTons,
} from "@/lib/emissions";

export default function DashboardPage() {
  const {
    companies,
    countries,
    posts,
    filters,
    dataStatus,
    dataError,
    loadReferenceData,
    clearDataError,
  } = useEmissionStore();

  useEffect(() => {
    void loadReferenceData();
  }, [loadReferenceData]);

  const filtered = useMemo(
    () => getFilteredCompanies(companies, filters),
    [companies, filters]
  );

  const mom = useMemo(() => {
    const pts = aggregateMonthlyTotals(filtered);
    return monthOverMonthChange(pts);
  }, [filtered]);

  const top = useMemo(() => topEmitterCompany(filtered), [filtered]);

  const monthlySeries = useMemo(
    () => aggregateMonthlyTotals(filtered),
    [filtered]
  );

  const sourceBreakdown = useMemo(
    () => aggregateBySource(filtered),
    [filtered]
  );

  const subtitle = useMemo(() => {
    if (dataStatus !== "ready") return undefined;
    const parts: string[] = [];
    if (mom.pct != null) {
      const arrow = mom.pct >= 0 ? "↑" : "↓";
      parts.push(
        `Latest month vs prior: ${arrow} ${Math.abs(mom.pct).toFixed(1)}% (filtered)`
      );
    }
    if (top) {
      parts.push(`Top emitter: ${top.name}`);
    }
    return parts.join(" · ");
  }, [dataStatus, mom.pct, top]);

  return (
    <DashboardShell title="Emissions overview" subtitle={subtitle}>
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
        <>
          <FilterBar />
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Total tCO₂e (filtered)"
              value={totalEmissionsTons(filtered).toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            />
            <StatCard label="Countries" value={String(countries.length)} />
            <StatCard label="Companies in view" value={String(filtered.length)} />
            <StatCard label="Posts" value={String(posts.length)} />
          </section>

          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <div>
              <h2 className="mb-3 text-sm font-semibold text-zinc-200">
                Monthly total (t CO₂e)
              </h2>
              <EmissionsLineChart data={monthlySeries} />
            </div>
            <div>
              <h2 className="mb-3 text-sm font-semibold text-zinc-200">
                By source
              </h2>
              <EmissionsPieChart data={sourceBreakdown} />
            </div>
          </section>
        </>
      )}
    </DashboardShell>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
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
