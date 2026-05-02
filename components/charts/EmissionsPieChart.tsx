"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { SourceSlice } from "@/lib/emissions";
import { CHART_PALETTE, chartTooltipProps } from "@/components/charts/chartTheme";

type Row = { name: string; value: number };

type Props = {
  data: SourceSlice[];
};

export function EmissionsPieChart({ data }: Props) {
  const rows: Row[] = data.map((d) => ({
    name: formatSourceLabel(d.source),
    value: d.total,
  }));

  if (rows.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 text-sm text-zinc-500">
        No source breakdown for the current filters.
      </div>
    );
  }

  return (
    <div className="h-[280px] w-full rounded-xl border border-zinc-800 bg-zinc-900/30 p-2">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={rows}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={52}
            outerRadius={88}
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
            formatter={(value: number) =>
              `${value.toLocaleString(undefined, { maximumFractionDigits: 1 })} t`
            }
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function formatSourceLabel(source: string): string {
  return source
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
