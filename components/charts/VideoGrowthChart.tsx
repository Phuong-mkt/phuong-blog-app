"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

const data = [
  { format: "Video", growth: 36, color: "#2563eb" },
  { format: "Images", growth: 12, color: "#64748b" },
  { format: "Text posts", growth: 8, color: "#94a3b8" },
  { format: "Articles", growth: 5, color: "#cbd5e1" },
];

export default function VideoGrowthChart() {
  return (
    <figure className="my-10 p-6 bg-[#f8fafc] border border-ink/8 rounded-sm">
      <h3 className="font-body text-xs tracking-widest uppercase text-ink/50 mb-1 text-center">
        Video Is Outgrowing Every Other Format on Social Media
      </h3>
      <p className="font-body text-xs text-ink/40 text-center mb-6">
        Year-over-year growth by content type, LinkedIn 2024–2025
      </p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="format"
            tick={{ fontSize: 12, fill: "#1a1a1a" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
            domain={[0, 45]}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
            formatter={(v) => [`${v}%`, "YoY growth"]}
          />
          <Bar dataKey="growth" radius={[2, 2, 0, 0]} barSize={52}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
            <LabelList dataKey="growth" position="top" formatter={(v: number) => `+${v}%`} style={{ fontSize: 12, fontWeight: 600, fill: "#1a1a1a" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <figcaption className="font-body text-xs text-ink/40 text-center mt-4">
        Video creation on LinkedIn is growing 2× faster than any other content type. Source: LinkedIn, 2025.
      </figcaption>
    </figure>
  );
}
