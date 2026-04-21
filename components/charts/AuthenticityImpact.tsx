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
  { type: "Polished brand content", multiplier: 1, color: "#64748b" },
  { type: "Raw founder-led content", multiplier: 6.5, color: "#2563eb" },
];

const trustData = [
  { source: "Sales brochure", score: 25, color: "#64748b" },
  { source: "Expert's LinkedIn post", score: 75, color: "#16a34a" },
];

export default function AuthenticityImpact() {
  return (
    <figure className="my-10 p-6 bg-[#f8fafc] border border-ink/8 rounded-sm">
      <h3 className="font-body text-xs tracking-widest uppercase text-ink/50 mb-1 text-center">
        Raw Content Outperforms Polished Brand Posts by 3–10×
      </h3>
      <p className="font-body text-xs text-ink/40 text-center mb-6">
        Relative engagement multiplier on LinkedIn (midpoint estimate)
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {/* Engagement comparison */}
        <div>
          <p className="font-body text-[11px] text-ink/40 text-center mb-3 uppercase tracking-widest">Engagement rate</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="type"
                tick={{ fontSize: 10, fill: "#64748b" }}
                tickLine={false}
                axisLine={false}
                interval={0}
                angle={-10}
                textAnchor="end"
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
                formatter={(v) => [`${v}×`, "Multiplier"]}
              />
              <Bar dataKey="multiplier" radius={[2, 2, 0, 0]} barSize={48}>
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
                <LabelList dataKey="multiplier" position="top" formatter={(v: number) => `${v}×`} style={{ fontSize: 13, fontWeight: 600, fill: "#1a1a1a" }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Trust comparison */}
        <div>
          <p className="font-body text-[11px] text-ink/40 text-center mb-3 uppercase tracking-widest">Credibility impact (% of decision-makers)</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trustData} margin={{ top: 10, right: 20, left: 0, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="source"
                tick={{ fontSize: 10, fill: "#64748b" }}
                tickLine={false}
                axisLine={false}
                interval={0}
                angle={-10}
                textAnchor="end"
              />
              <YAxis domain={[0, 100]} hide />
              <Tooltip
                contentStyle={{ fontSize: 12, border: "1px solid #e2e8f0", borderRadius: 0 }}
                formatter={(v) => [`${v}%`, "Decision-makers influenced"]}
              />
              <Bar dataKey="score" radius={[2, 2, 0, 0]} barSize={48}>
                {trustData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
                <LabelList dataKey="score" position="top" formatter={(v: number) => `${v}%`} style={{ fontSize: 13, fontWeight: 600, fill: "#1a1a1a" }} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <figcaption className="font-body text-xs text-ink/40 text-center mt-4">
        Source: LinkedIn B2B Institute research, 2024–2025. Trust figures reflect % of B2B decision-makers who rate each content type as credibility-building.
      </figcaption>
    </figure>
  );
}
