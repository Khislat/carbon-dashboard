"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { SourceSlice } from "@/lib/emissions";
import { CHART_PALETTE, chartTooltipProps } from "@/components/charts/chartTheme";
import { sourceToScope, SCOPE_COLORS, SCOPE_LABELS } from "@/lib/ghgScope";
import { cn } from "@/lib/utils";

type Row = { name: string; value: number; source: string };

type Props = {
  data: SourceSlice[];
};

export function EmissionsPieChart({ data }: Props) {
  const rows: Row[] = data.map((d) => ({
    name: formatSourceLabel(d.source),
    value: d.total,
    source: d.source,
  }));

  if (rows.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 text-sm text-zinc-500">
        No source breakdown for the current filters.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900/30">
      <div className="h-[220px] w-full p-2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={rows}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={80}
              paddingAngle={2}
            >
              {rows.map((_, i) => (
                <Cell
                  key={i}
                  fill={CHART_PALETTE[i % CHART_PALETTE.length]}
                  stroke="#09090b"
                  strokeWidth={1}
                />
              ))}
            </Pie>
            <Tooltip
              {...chartTooltipProps}
              formatter={(value) => [
                `${Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 })} t`,
                "CO₂e",
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Scope legend */}
      <div className="border-t border-zinc-800 px-3 pb-3 pt-2">
        <ul className="flex flex-wrap gap-1.5">
          {rows.map((row, i) => {
            const scope = sourceToScope(row.source);
            return (
              <li
                key={row.source}
                className="flex items-center gap-1.5 rounded-full border px-2 py-0.5"
                style={{ borderColor: `${CHART_PALETTE[i % CHART_PALETTE.length]}40` }}
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: CHART_PALETTE[i % CHART_PALETTE.length] }}
                />
                <span className="text-[11px] text-zinc-300">{row.name}</span>
                <span
                  className={cn(
                    "ml-0.5 rounded-full border px-1.5 text-[10px] font-medium",
                    SCOPE_COLORS[scope]
                  )}
                >
                  S{scope}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-[10px] text-zinc-600">
          {Object.entries(SCOPE_LABELS).map(([k, v]) => (
            <span key={k} className="mr-3">S{k} = {v.split(" — ")[1]}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

function formatSourceLabel(source: string): string {
  return source
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
