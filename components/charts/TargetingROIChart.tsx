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
  LabelList,
} from "recharts";

const data = [
  {
    approach: "Broad targeting\n(volume game)",
    impressions: 90,
    pipelineAttribution: 15,
    wastedSpend: 75,
  },
  {
    approach: "Hyper-targeting\n(value game)",
    impressions: 40,
    pipelineAttribution: 35,
    wastedSpend: 5,
  },
];

const formatLabel = (approach: string) =>
  approach.replace("\\n", "\n");

export default function TargetingROIChart() {
  return (
    <figure className="my-10 p-6 bg-[#f8fafc] border border-ink/8 rounded-sm">
      <h3 className="font-body text-xs tracking-widest uppercase text-ink/50 mb-1 text-center">
        More Impressions ≠ More Pipeline
      </h3>
      <p className="font-body text-xs text-ink/40 text-center mb-6">
        Broad vs. hyper-targeted campaigns: reach vs. outcome (illustrative index, 0–100)
      </p>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
          barGap={4}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
          <XAxis
            dataKey="approach"
            tick={{ fontSize: 11, fill: "#1a1a1a" }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: "#64748b" }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
          />
          <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
          <Bar dataKey="impressions" name="Total impressions" fill="#94a3b8" radius={[2, 2, 0, 0]} barSize={32}>
            <LabelList dataKey="impressions" position="top" style={{ fontSize: 11, fill: "#64748b" }} />
          </Bar>
          <Bar dataKey="pipelineAttribution" name="Pipeline-attributed" fill="#16a34a" radius={[2, 2, 0, 0]} barSize={32}>
            <LabelList dataKey="pipelineAttribution" position="top" style={{ fontSize: 11, fill: "#1a1a1a" }} />
          </Bar>
          <Bar dataKey="wastedSpend" name="Wasted spend (Bullspend)" fill="#ea580c" radius={[2, 2, 0, 0]} barSize={32}>
            <LabelList dataKey="wastedSpend" position="top" style={{ fontSize: 11, fill: "#1a1a1a" }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <figcaption className="font-body text-xs text-ink/40 text-center mt-4">
        Hyper-targeted campaigns reach fewer people but generate more pipeline and dramatically less wasted spend. Based on LinkedIn&apos;s Bullspend research, 2025.
      </figcaption>
    </figure>
  );
}
