import type { Company, Country, Post } from "@/lib/types";

export const countries: Country[] = [
  { code: "US", name: "United States" },
  { code: "DE", name: "Germany" },
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea" },
];

export const companies: Company[] = [
  {
    id: "c1",
    name: "Acme Corp",
    country: "US",
    emissions: [
      { yearMonth: "2024-01", source: "diesel", emissions: 42 },
      { yearMonth: "2024-01", source: "grid_electricity", emissions: 38 },
      { yearMonth: "2024-01", source: "business_travel", emissions: 40 },
      { yearMonth: "2024-02", source: "diesel", emissions: 39 },
      { yearMonth: "2024-02", source: "grid_electricity", emissions: 41 },
      { yearMonth: "2024-02", source: "lpg", emissions: 30 },
      { yearMonth: "2024-03", source: "diesel", emissions: 35 },
      { yearMonth: "2024-03", source: "grid_electricity", emissions: 36 },
      { yearMonth: "2024-03", source: "purchased_goods", emissions: 24 },
    ],
  },
  {
    id: "c2",
    name: "Globex Industries",
    country: "DE",
    emissions: [
      { yearMonth: "2024-01", source: "natural_gas", emissions: 55 },
      { yearMonth: "2024-01", source: "grid_electricity", emissions: 25 },
      { yearMonth: "2024-02", source: "natural_gas", emissions: 62 },
      { yearMonth: "2024-02", source: "grid_electricity", emissions: 28 },
      { yearMonth: "2024-02", source: "diesel", emissions: 15 },
      { yearMonth: "2024-03", source: "natural_gas", emissions: 48 },
      { yearMonth: "2024-03", source: "grid_electricity", emissions: 52 },
    ],
  },
  {
    id: "c3",
    name: "HanaLoop Logistics JP",
    country: "JP",
    emissions: [
      { yearMonth: "2024-01", source: "diesel", emissions: 88 },
      { yearMonth: "2024-01", source: "gasoline", emissions: 12 },
      { yearMonth: "2024-02", source: "diesel", emissions: 92 },
      { yearMonth: "2024-02", source: "grid_electricity", emissions: 18 },
      { yearMonth: "2024-03", source: "diesel", emissions: 85 },
      { yearMonth: "2024-03", source: "refrigerant_leak", emissions: 8 },
    ],
  },
];

export const posts: Post[] = [
  {
    id: "p1",
    title: "Sustainability report — Acme",
    resourceUid: "c1",
    dateTime: "2024-02",
    content: "Quarterly CO₂ update: diesel down 7% vs January after route optimization.",
  },
  {
    id: "p2",
    title: "Grid factor change",
    resourceUid: "c2",
    dateTime: "2024-03",
    content: "March spike driven by temporary coal-heavy grid; expect normalization in Q2.",
  },
  {
    id: "p3",
    title: "Fleet trial",
    resourceUid: "c3",
    dateTime: "2024-01",
    content: "Pilot EV vans on Osaka urban routes — Scope 1 diesel expected to fall from April.",
  },
];
