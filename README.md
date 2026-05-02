# Carbon Emissions Dashboard

Executive-facing dashboard for monthly GHG emissions, company breakdown, and notes (posts).
Built for the **HanaLoop** frontend take-home exercise.

## Prerequisites

- **Node.js 18.17+** (required by Next.js 14). A `.nvmrc` is provided.

```bash
nvm use          # switches to Node 20 via .nvmrc
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm test         # 15 unit tests (Jest)
```

---

## Domain understanding

| Concept | Implementation |
|---------|---------------|
| **PCF** — Product Carbon Footprint | Represented as the sum of `GhgEmission[]` per company (`companyTotalEmissions`) |
| **Scope 1** — Direct combustion | `diesel`, `gasoline`, `lpg`, `natural_gas`, `refrigerant_leak` |
| **Scope 2** — Purchased energy | `grid_electricity`, `purchased_heat`, `purchased_steam` |
| **Scope 3** — Value-chain / indirect | `business_travel`, `purchased_goods`, transport, commuting, etc. |

Mapping lives in `lib/ghgScope.ts` and is rendered as `S1/S2/S3` badges in the pie-chart legend.

---

## Assumptions

- `yearMonth` (`"2024-01"`) is the primary time grain; no intra-month breakdown.
- Source strings are snake_case and map to a Scope via a static dictionary — unknown sources default to Scope 3.
- "Carbon tax exposure" is **illustrative only** (no statutory rate applied).
- Write operations have a ~15 % simulated failure rate; the UI rolls back and shows an error inline.

---

## Architecture

```
lib/
  types.ts          — Company, GhgEmission, Post, Country
  seed.ts           — In-memory seed data (3 companies, 4 countries)
  api.ts            — Fake async API: jittered 200–800 ms latency, ~15% write failures
  emissions.ts      — Pure aggregation helpers (total, MoM, by source, top emitter)
  ghgScope.ts       — Source → Scope 1/2/3 mapping + labels/colors
  utils.ts          — cn() className helper

store/
  useEmissionStore.ts  — Zustand: reference data + filters + savePost (optimistic + rollback)

components/
  layout/           — DashboardShell (mobile drawer + desktop sidebar), SidebarNav
  charts/           — EmissionsLineChart, EmissionsPieChart (Recharts, dark-themed)
  dashboard/        — FilterBar (country → company cascading selects)
  posts/            — PostFormModal (create/edit, shows saving… badge + error inline)

app/
  /                 — Landing → /dashboard redirect
  /dashboard        — Overview: KPIs, MoM, line chart, pie chart + scope legend
  /dashboard/companies — Company table with totals
  /dashboard/posts  — Notes list + inline editor, optimistic UX + toast
```

### State boundaries

| Slice | Where |
|-------|-------|
| Fetched entities (companies, posts, countries) | Zustand `useEmissionStore` |
| Filter selections (country, company) | Zustand `useEmissionStore.filters` |
| Modal / drawer open state | Local `useState` in each component |
| Save in-flight / error | Zustand `saveStatus`, `saveError` |

---

## Rendering notes

- All heavy aggregations (MoM change, monthly series, source breakdown) are memoised with `useMemo` so only the affected selector rerenders on filter change.
- `useEmissionStore` selectors in `FilterBar` are fine-grained (separate `(s) => s.filters`, etc.) — avoids full-component rerender on unrelated store slices.
- Recharts `ResponsiveContainer` is client-only; charts are placed in `"use client"` components with no SSR penalty.

---

## Trade-offs / shortcuts

| Decision | Reason |
|----------|--------|
| No persistence (in-memory API) | Out of scope for the exercise; production would swap `lib/api.ts` for real HTTP |
| No authentication | Not required; real product would add Next-Auth or similar |
| Jest@29 instead of Vitest | Vitest latest requires Node 18+; current machine is Node 16 |
| Posts = notes, not full reports | Kept scope small to focus on UX quality and engineering patterns |

---

## Time spent

| Session | Activity | Hours |
|---------|----------|-------|
| 1 | Setup, types, seed, fake API, Zustand | ~2 h |
| 2 | Layout (drawer), charts (Recharts), filters | ~3 h |
| 3 | Posts (optimistic + rollback), GHG scope badges, tests, README | ~2.5 h |
| **Total** | | **~7.5 h** |

---

## AI usage

| Task | Tool | Prompt / what was generated | Manual review |
|------|------|-----------------------------|---------------|
| Recharts tooltip types | ChatGPT | "How to type Recharts Tooltip formatter in v3?" | Adjusted generic signature to accept `ValueType` |
| Scope mapping table | ChatGPT | "List common GHG emission sources mapped to Scope 1/2/3" | Verified against GHG Protocol, added missing sources |
| Chart palette / dark theme CSS | Cursor autocomplete | Inline suggestions for Tailwind classes | Accepted with minor colour tweaks |
| Unit test stubs | Cursor autocomplete | `describe/it` block scaffolding | All assertions written by hand |

All architecture decisions, component decomposition, state boundaries, and UX patterns are my own.
