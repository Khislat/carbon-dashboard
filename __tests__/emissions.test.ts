import { describe, it, expect } from "@jest/globals";
import type { Company } from "@/lib/types";
import {
  companyTotalEmissions,
  totalEmissionsTons,
  aggregateMonthlyTotals,
  aggregateBySource,
  monthOverMonthChange,
  topEmitterCompany,
  getFilteredCompanies,
} from "@/lib/emissions";

const c1: Company = {
  id: "c1",
  name: "Alpha",
  country: "US",
  emissions: [
    { yearMonth: "2024-01", source: "diesel", emissions: 100 },
    { yearMonth: "2024-01", source: "grid_electricity", emissions: 50 },
    { yearMonth: "2024-02", source: "diesel", emissions: 80 },
  ],
};

const c2: Company = {
  id: "c2",
  name: "Beta",
  country: "DE",
  emissions: [
    { yearMonth: "2024-01", source: "natural_gas", emissions: 200 },
    { yearMonth: "2024-02", source: "natural_gas", emissions: 120 },
  ],
};

describe("companyTotalEmissions", () => {
  it("sums all emission rows for a company", () => {
    expect(companyTotalEmissions(c1)).toBe(230);
    expect(companyTotalEmissions(c2)).toBe(320);
  });

  it("returns 0 for a company with no emissions", () => {
    const empty: Company = { id: "x", name: "Empty", country: "US", emissions: [] };
    expect(companyTotalEmissions(empty)).toBe(0);
  });
});

describe("totalEmissionsTons", () => {
  it("sums across multiple companies", () => {
    expect(totalEmissionsTons([c1, c2])).toBe(550);
  });
  it("returns 0 for empty list", () => {
    expect(totalEmissionsTons([])).toBe(0);
  });
});

describe("aggregateMonthlyTotals", () => {
  it("groups and sums by yearMonth across companies, sorted", () => {
    const result = aggregateMonthlyTotals([c1, c2]);
    expect(result).toEqual([
      { yearMonth: "2024-01", total: 350 },
      { yearMonth: "2024-02", total: 200 },
    ]);
  });
});

describe("aggregateBySource", () => {
  it("groups totals by source, descending", () => {
    const result = aggregateBySource([c1]);
    const sources = result.map((r) => r.source);
    // diesel (180) > grid_electricity (50)
    expect(sources[0]).toBe("diesel");
    expect(result.find((r) => r.source === "diesel")?.total).toBe(180);
  });
});

describe("monthOverMonthChange", () => {
  it("computes correct pct between last two points", () => {
    const pts = [
      { yearMonth: "2024-01", total: 200 },
      { yearMonth: "2024-02", total: 100 },
    ];
    const { pct } = monthOverMonthChange(pts);
    expect(pct).toBeCloseTo(-50);
  });

  it("returns null pct for single point", () => {
    const { pct } = monthOverMonthChange([{ yearMonth: "2024-01", total: 100 }]);
    expect(pct).toBeNull();
  });

  it("returns null pct for empty array", () => {
    const { pct } = monthOverMonthChange([]);
    expect(pct).toBeNull();
  });
});

describe("topEmitterCompany", () => {
  it("returns the company with the highest total", () => {
    expect(topEmitterCompany([c1, c2])?.id).toBe("c2");
  });
  it("returns null for empty list", () => {
    expect(topEmitterCompany([])).toBeNull();
  });
});

describe("getFilteredCompanies", () => {
  it("returns all when filters are 'all'", () => {
    const res = getFilteredCompanies([c1, c2], { countryCode: "all", companyId: "all" });
    expect(res).toHaveLength(2);
  });
  it("filters by countryCode", () => {
    const res = getFilteredCompanies([c1, c2], { countryCode: "DE", companyId: "all" });
    expect(res.map((c) => c.id)).toEqual(["c2"]);
  });
  it("filters by companyId", () => {
    const res = getFilteredCompanies([c1, c2], { countryCode: "all", companyId: "c1" });
    expect(res.map((c) => c.id)).toEqual(["c1"]);
  });
  it("returns empty when country has no match", () => {
    const res = getFilteredCompanies([c1, c2], { countryCode: "JP", companyId: "all" });
    expect(res).toHaveLength(0);
  });
});
