"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const AXIS = { stroke: "var(--subtle)", fontSize: 12, tickLine: false, axisLine: false } as const;

const tooltipProps = {
  cursor: { fill: "var(--surface-raised)", opacity: 0.6 },
  contentStyle: {
    background: "var(--surface-raised)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    fontSize: 12,
    color: "var(--foreground)",
  },
  labelStyle: { color: "var(--foreground)", fontWeight: 600 },
  formatter: (value: unknown) =>
    typeof value === "number" ? value.toLocaleString("id-ID") : String(value),
};

const legendProps = {
  iconType: "circle" as const,
  iconSize: 8,
  wrapperStyle: { fontSize: 12, color: "var(--muted)" },
};

type Series = { key: string; label: string; color: string };

function GroupedBarChart({
  data,
  xKey,
  series,
  height = 260,
  ariaLabel,
}: {
  data: Record<string, string | number>[];
  xKey: string;
  series: Series[];
  height?: number;
  ariaLabel: string;
}) {
  return (
    <div role="img" aria-label={ariaLabel} style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }} barGap={4}>
          <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
          <XAxis dataKey={xKey} {...AXIS} />
          <YAxis {...AXIS} tickFormatter={(v: number) => v.toLocaleString("id-ID")} />
          <Tooltip {...tooltipProps} />
          <Legend {...legendProps} />
          {series.map((s) => (
            <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} radius={[4, 4, 0, 0]} maxBarSize={28} />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DonationTrendChart({
  data,
}: {
  data: { week: string; given: number; received: number }[];
}) {
  return (
    <GroupedBarChart
      ariaLabel="Grafik donasi mingguan klan"
      data={data}
      xKey="week"
      series={[
        { key: "given", label: "Diberikan", color: "var(--primary)" },
        { key: "received", label: "Diterima", color: "var(--info)" },
      ]}
    />
  );
}

export function WarStarsChart({
  data,
}: {
  data: { label: string; ours: number; theirs: number }[];
}) {
  return (
    <GroupedBarChart
      ariaLabel="Grafik perbandingan bintang perang"
      data={data}
      xKey="label"
      series={[
        { key: "ours", label: "KETUVAT TEAM", color: "var(--primary)" },
        { key: "theirs", label: "Lawan", color: "var(--subtle)" },
      ]}
    />
  );
}

export function RaidLootChart({ data }: { data: { label: string; loot: number }[] }) {
  return (
    <GroupedBarChart
      ariaLabel="Grafik total emas ibu kota per akhir pekan raid"
      data={data}
      xKey="label"
      series={[{ key: "loot", label: "Emas Ibu Kota", color: "var(--primary)" }]}
    />
  );
}
