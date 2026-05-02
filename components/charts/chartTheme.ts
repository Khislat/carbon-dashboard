/** Emerald-forward palette for categorical slices (dark UI). */
export const CHART_PALETTE = [
  "#34d399",
  "#2dd4bf",
  "#a78bfa",
  "#fbbf24",
  "#fb7185",
  "#38bdf8",
  "#c4b5fd",
  "#f472b6",
  "#94a3b8",
] as const;

export const chartTooltipProps = {
  contentStyle: {
    backgroundColor: "#18181b",
    border: "1px solid #3f3f46",
    borderRadius: "8px",
    fontSize: "12px",
  },
  labelStyle: { color: "#e4e4e7" },
  itemStyle: { color: "#e4e4e7" },
} as const;
