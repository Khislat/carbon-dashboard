import type { Company } from "@/lib/types";

export type EmissionFiltersShape = {
  countryCode: string | "all";
  companyId: string | "all";
};

export function companyTotalEmissions(company: Company): number {
  return company.emissions.reduce((sum, row) => sum + row.emissions, 0);
}

export function totalEmissionsTons(companies: Company[]): number {
  return companies.reduce((sum, c) => sum + companyTotalEmissions(c), 0);
}

export function getFilteredCompanies(
  companies: Company[],
  filters: EmissionFiltersShape
): Company[] {
  let list = companies;
  if (filters.countryCode !== "all") {
    list = list.filter((c) => c.country === filters.countryCode);
  }
  if (filters.companyId !== "all") {
    list = list.filter((c) => c.id === filters.companyId);
  }
  return list;
}

export type MonthPoint = { yearMonth: string; total: number };

export function aggregateMonthlyTotals(companies: Company[]): MonthPoint[] {
  const map = new Map<string, number>();
  for (const c of companies) {
    for (const e of c.emissions) {
      map.set(e.yearMonth, (map.get(e.yearMonth) ?? 0) + e.emissions);
    }
  }
  return Array.from(map.entries())
    .map(([yearMonth, total]) => ({ yearMonth, total }))
    .sort((a, b) => a.yearMonth.localeCompare(b.yearMonth));
}

export type SourceSlice = { source: string; total: number };

export function aggregateBySource(companies: Company[]): SourceSlice[] {
  const map = new Map<string, number>();
  for (const c of companies) {
    for (const e of c.emissions) {
      map.set(e.source, (map.get(e.source) ?? 0) + e.emissions);
    }
  }
  return Array.from(map.entries())
    .map(([source, total]) => ({ source, total }))
    .sort((a, b) => b.total - a.total);
}

export function topEmitterCompany(companies: Company[]): Company | null {
  if (companies.length === 0) return null;
  let best = companies[0];
  let bestTotal = companyTotalEmissions(best);
  for (let i = 1; i < companies.length; i++) {
    const c = companies[i];
    const t = companyTotalEmissions(c);
    if (t > bestTotal) {
      best = c;
      bestTotal = t;
    }
  }
  return best;
}

/** Percent change from previous to latest month in series (sorted). */
export function monthOverMonthChange(points: MonthPoint[]): {
  latest: number;
  previous: number;
  pct: number | null;
} {
  if (points.length === 0) return { latest: 0, previous: 0, pct: null };
  const latest = points[points.length - 1].total;
  if (points.length < 2) return { latest, previous: 0, pct: null };
  const previous = points[points.length - 2].total;
  if (previous === 0) return { latest, previous, pct: null };
  const pct = ((latest - previous) / previous) * 100;
  return { latest, previous, pct };
}
