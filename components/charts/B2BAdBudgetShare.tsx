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
  { platform: "LinkedIn", share: 41, color: "#2563eb" },
  { platform: "Meta", share: 22, color: "#64748b" },
  { platform: "Google Display", share: 18, color: "#64748b" },
  { platform: "Other", share: 19, color: "#94a3b8" },
];

export default function B2BAdBudgetShare() {
  return (
    <figure className="my-10 p-6 bg-[#f8fafc] border border-ink/8 rounded-sm">
      <h3 className="font-body text-xs tracking-widest uppercase text-ink/50 mb-1 text-center">
        LinkedIn Commands the Largest Share of B2B Ad Budgets
      </h3>
      <p className="font-body text-xs text-ink/40 text-center mb-6">
        % of total B2B advertising spend by platform, 2025
      </p>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 60, left: 10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 50]}
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            dataKey="platform"
            type="category"
            width={110}
            tick={{ fontSize: 12, fill: "#1a1a1a" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
            formatter={(v) => [`${v}%`, "Budget share"]}
          />
          <Bar dataKey="share" radius={[0, 2, 2, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
            <LabelList dataKey="share" position="right" formatter={(v: number) => `${v}%`} style={{ fontSize: 12, fontWeight: 600, fill: "#1a1a1a" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <figcaption className="font-body text-xs text-ink/40 text-center mt-4">
        LinkedIn now accounts for more B2B ad spend than Meta and Google Display combined. Source: LinkedIn B2B Institute, 2025.
      </figcaption>
    </figure>
  );
}
