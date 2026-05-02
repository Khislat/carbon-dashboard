"use client";

import { useMemo } from "react";
import { useEmissionStore } from "@/store/useEmissionStore";
import { cn } from "@/lib/utils";

const selectClass = cn(
  "w-full min-w-[10rem] rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100",
  "outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
);

export function FilterBar() {
  const countries = useEmissionStore((s) => s.countries);
  const companies = useEmissionStore((s) => s.companies);
  const filters = useEmissionStore((s) => s.filters);
  const setFilters = useEmissionStore((s) => s.setFilters);

  const companyOptions = useMemo(() => {
    if (filters.countryCode === "all") return companies;
    return companies.filter((c) => c.country === filters.countryCode);
  }, [companies, filters.countryCode]);

  return (
    <div className="mb-6 flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:flex-row sm:items-end">
      <label className="flex flex-1 flex-col gap-1.5 text-xs font-medium text-zinc-400">
        Country
        <select
          className={selectClass}
          value={filters.countryCode}
          onChange={(e) => {
            const countryCode = e.target.value as typeof filters.countryCode;
            setFilters({ countryCode, companyId: "all" });
          }}
        >
          <option value="all">All countries</option>
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-1 flex-col gap-1.5 text-xs font-medium text-zinc-400">
        Company
        <select
          className={selectClass}
          value={filters.companyId}
          onChange={(e) => {
            const companyId = e.target.value as typeof filters.companyId;
            setFilters({ companyId });
          }}
        >
          <option value="all">All companies</option>
          {companyOptions.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
