'use client';
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,  } from 'recharts';

const firTrendData = [
  { date: '11 Apr', filed: 8, analyzed: 7, flagged: 2 },
  { date: '13 Apr', filed: 12, analyzed: 11, flagged: 3 },
  { date: '15 Apr', filed: 9, analyzed: 9, flagged: 1 },
  { date: '17 Apr', filed: 15, analyzed: 13, flagged: 4 },
  { date: '19 Apr', filed: 11, analyzed: 10, flagged: 2 },
  { date: '21 Apr', filed: 18, analyzed: 16, flagged: 5 },
  { date: '23 Apr', filed: 14, analyzed: 14, flagged: 3 },
  { date: '25 Apr', filed: 22, analyzed: 19, flagged: 6 },
  { date: '27 Apr', filed: 17, analyzed: 16, flagged: 4 },
  { date: '29 Apr', filed: 20, analyzed: 18, flagged: 5 },
  { date: '01 May', filed: 25, analyzed: 23, flagged: 7 },
  { date: '03 May', filed: 19, analyzed: 18, flagged: 4 },
  { date: '05 May', filed: 28, analyzed: 26, flagged: 8 },
  { date: '07 May', filed: 24, analyzed: 22, flagged: 6 },
  { date: '10 May', filed: 31, analyzed: 29, flagged: 9 },
];

const CustomTooltip = ({
  active, payload, label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="p-3 rounded-xl shadow-lg"
      style={{ background: 'rgba(10, 22, 40, 0.95)', border: '1px solid rgba(0,212,255,0.3)' }}
    >
      <p className="text-xs font-semibold text-primary mb-2 font-mono-data">{label}</p>
      {payload.map((entry) => (
        <div key={`tt-${entry.name}`} className="flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-muted-foreground capitalize">{entry.name}:</span>
          <span className="font-mono-data font-semibold" style={{ color: entry.color }}>
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function FIRTrendChart() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">FIR Activity — 30 Days</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Filed, AI-analyzed, and flagged FIRs</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono-data">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="text-muted-foreground">Filed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }} />
            <span className="text-muted-foreground">Analyzed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: '#ef4444' }} />
            <span className="text-muted-foreground">Flagged</span>
          </div>
        </div>
      </div>
      <div className="p-5">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={firTrendData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradFiled" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradAnalyzed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradFlagged" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval={2}
            />
            <YAxis
              tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="filed"
              stroke="var(--primary)"
              strokeWidth={2}
              fill="url(#gradFiled)"
            />
            <Area
              type="monotone"
              dataKey="analyzed"
              stroke="#22c55e"
              strokeWidth={2}
              fill="url(#gradAnalyzed)"
            />
            <Area
              type="monotone"
              dataKey="flagged"
              stroke="#ef4444"
              strokeWidth={2}
              fill="url(#gradFlagged)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}