"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { task: "Briefing & structure", ai: 90, human: 40 },
  { task: "First draft (commodity)", ai: 85, human: 50 },
  { task: "Research & summaries", ai: 75, human: 55 },
  { task: "Brand voice & tone", ai: 25, human: 95 },
  { task: "Nuanced positioning", ai: 20, human: 90 },
  { task: "Audience judgment", ai: 15, human: 95 },
];

export default function AIMarketingImpact() {
  return (
    <figure className="my-10 p-6 bg-[#f8fafc] border border-ink/8 rounded-sm">
      <h3 className="font-body text-xs tracking-widest uppercase text-ink/50 mb-1 text-center">
        Where AI Helps — and Where It Doesn&apos;t
      </h3>
      <p className="font-body text-xs text-ink/40 text-center mb-6">
        Effectiveness score (0–100) by task type
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 0, right: 20, left: 10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            dataKey="task"
            type="category"
            width={160}
            tick={{ fontSize: 11, fill: "#1a1a1a" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
            cursor={{ fill: "#f1f5f9" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, paddingTop: 16 }}
            formatter={(value) => (value === "ai" ? "AI effectiveness" : "Human judgment needed")}
          />
          <Bar dataKey="ai" name="ai" fill="#2563eb" radius={[0, 2, 2, 0]} barSize={8} />
          <Bar dataKey="human" name="human" fill="#ea580c" radius={[0, 2, 2, 0]} barSize={8} />
        </BarChart>
      </ResponsiveContainer>
      <figcaption className="font-body text-xs text-ink/40 text-center mt-4">
        AI excels at speed tasks; human judgment remains essential where audience insight determines the outcome.
      </figcaption>
    </figure>
  );
}
