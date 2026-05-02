"use client";

import { useEffect, useMemo } from "react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { useEmissionStore } from "@/store/useEmissionStore";
import { companyTotalEmissions } from "@/lib/emissions";

export default function CompaniesPage() {
  const {
    companies,
    countries,
    dataStatus,
    dataError,
    loadReferenceData,
    clearDataError,
  } = useEmissionStore();

  useEffect(() => {
    void loadReferenceData();
  }, [loadReferenceData]);

  const countryName = useMemo(() => {
    const map = new Map(countries.map((c) => [c.code, c.name]));
    return (code: string) => map.get(code) ?? code;
  }, [countries]);

  return (
    <DashboardShell
      title="Companies"
      subtitle="Affiliates and in-scope emitters"
    >
      {dataStatus === "loading" && (
        <p className="text-sm text-zinc-400" role="status">
          Loading companies…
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
        <div className="overflow-x-auto rounded-xl border border-zinc-800">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="border-b border-zinc-800 bg-zinc-900/60 text-xs uppercase tracking-wide text-zinc-500">
              <tr>
                <th className="px-4 py-3 font-medium">Company</th>
                <th className="px-4 py-3 font-medium">Country</th>
                <th className="px-4 py-3 font-medium text-right">
                  Total tCO₂e
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-zinc-900/40">
                  <td className="px-4 py-3 font-medium text-zinc-100">
                    {c.name}
                  </td>
                  <td className="px-4 py-3 text-zinc-400">
                    {countryName(c.country)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-zinc-200">
                    {companyTotalEmissions(c).toLocaleString(undefined, {
                      maximumFractionDigits: 0,
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardShell>
  );
}
