# Carbon Emissions Dashboard (HanaLoop take-home)

Executive-facing dashboard for monthly GHG emissions, company breakdown, and notes (posts). Built for the HanaLoop frontend exercise.

## Prerequisites

- **Node.js 18.17+** (recommended: **20 LTS**). This repo includes `.nvmrc` for `nvm use`.

```bash
nvm use   # if you use nvm
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint
```

## Assumptions (draft — extend as you implement)

- Monthly `yearMonth` (e.g. `2024-01`) is the primary time grain.
- Emission `source` values map to **GHG Scope** groups for charts (document the mapping in code + here).
- “Carbon tax exposure” uses a **mock rate** for illustration only, not legal advice.
- Countries list is used for filters; company `country` references country codes.

## Architecture (draft)

- **Data:** `lib/types.ts`, `lib/seed.ts`, `lib/api.ts` — simulated latency (reads) + ~15% random failure on `createOrUpdatePost`.
- **State:** `store/useEmissionStore.ts` — reference data + `filters` placeholder + `loadReferenceData()`.
- **UI:** Responsive drawer shell, `/dashboard` charts (Recharts) + country/company filters, `/dashboard/companies` table.

## Commit workflow (for reviewers)

Small, vertical slices, e.g.:

1. `chore: scaffold Next.js` (already: initial create-next-app)
2. `feat: add types, seed data, fake API`
3. `feat: dashboard layout + navigation`
4. `feat: charts and KPIs`
5. `feat: posts with optimistic updates`
6. `docs: finalize README, time spent, AI usage`

## Time spent

| Session | Hours | Notes |
|--------|-------|-------|
| _TBD_  | _TBD_ | Update as you go |

**Total (target):** 8–12h focused (assignment); max ~3 days wall clock.

## AI usage

Document tools, prompts, and what you reviewed or changed manually (required for some interview steps).

## License

Private / exercise — adjust before publishing if needed.
