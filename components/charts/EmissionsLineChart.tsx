"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthPoint } from "@/lib/emissions";
import { chartTooltipProps } from "@/components/charts/chartTheme";

type Props = {
  data: MonthPoint[];
};

export function EmissionsLineChart({ data }: Props) {
  if (data.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/30 text-sm text-zinc-500">
        No monthly data for the current filters.
      </div>
    );
  }

  return (
    <div className="h-[280px] w-full rounded-xl border border-zinc-800 bg-zinc-900/30 p-2">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="yearMonth"
            tick={{ fill: "#a1a1aa", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "#3f3f46" }}
          />
          <YAxis
            tick={{ fill: "#a1a1aa", fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: "#3f3f46" }}
            width={44}
            tickFormatter={(v) => `${v}`}
          />
          <Tooltip
            {...chartTooltipProps}
            formatter={(value: number) => [
              `${value.toLocaleString()} t`,
              "CO₂e",
            ]}
            labelFormatter={(label) => `Month: ${label}`}
          />
          <Line
            type="monotone"
            dataKey="total"
            name="tCO₂e"
            stroke="#34d399"
            strokeWidth={2}
            dot={{ r: 3, fill: "#34d399", strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
