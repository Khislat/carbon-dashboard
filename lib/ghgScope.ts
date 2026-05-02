/**
 * Maps emission source strings to GHG Protocol Scopes.
 *
 * Scope 1 — direct combustion emissions (on-site / company-owned).
 * Scope 2 — indirect emissions from purchased energy (electricity, heat).
 * Scope 3 — all other indirect emissions (supply chain, travel, etc.).
 */
export type GhgScope = 1 | 2 | 3;

const SCOPE_MAP: Record<string, GhgScope> = {
  // Scope 1 — direct
  diesel: 1,
  gasoline: 1,
  lpg: 1,
  natural_gas: 1,
  refrigerant_leak: 1,
  coal: 1,
  fuel_oil: 1,

  // Scope 2 — purchased energy
  grid_electricity: 2,
  purchased_heat: 2,
  purchased_steam: 2,
  district_cooling: 2,

  // Scope 3 — value-chain / indirect
  business_travel: 3,
  purchased_goods: 3,
  upstream_transport: 3,
  downstream_transport: 3,
  employee_commuting: 3,
  waste_operations: 3,
  use_of_sold_products: 3,
};

export function sourceToScope(source: string): GhgScope {
  return SCOPE_MAP[source] ?? 3;
}

export const SCOPE_LABELS: Record<GhgScope, string> = {
  1: "Scope 1 — Direct",
  2: "Scope 2 — Energy",
  3: "Scope 3 — Value chain",
};

export const SCOPE_COLORS: Record<GhgScope, string> = {
  1: "bg-red-900/40 text-red-300 border-red-800/50",
  2: "bg-amber-900/40 text-amber-300 border-amber-800/50",
  3: "bg-blue-900/40 text-blue-300 border-blue-800/50",
};
