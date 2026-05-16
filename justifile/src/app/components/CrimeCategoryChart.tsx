'use client';
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';

const crimeData = [
  { id: 'crime-assault', category: 'Assault', count: 68, color: '#ef4444' },
  { id: 'crime-theft', category: 'Theft', count: 54, color: '#f97316' },
  { id: 'crime-fraud', category: 'Fraud', count: 41, color: '#fbbf24' },
  { id: 'crime-harassment', category: 'Harassment', count: 37, color: '#7c3aed' },
  { id: 'crime-burglary', category: 'Burglary', count: 29, color: '#3b82f6' },
  { id: 'crime-kidnap', category: 'Kidnap', count: 18, color: '#00d4ff' },
  { id: 'crime-murder', category: 'Murder', count: 12, color: '#ec4899' },
  { id: 'crime-cyber', category: 'Cyber', count: 31, color: '#a855f7' },
];

const CustomTooltip = ({
  active, payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: { category: string; color: string } }>;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="p-3 rounded-xl shadow-lg"
      style={{ background: 'rgba(10, 22, 40, 0.95)', border: '1px solid rgba(0,212,255,0.3)' }}
    >
      <p className="text-xs font-semibold mb-1" style={{ color: payload[0].payload.color }}>
        {payload[0].payload.category}
      </p>
      <p className="text-xs text-muted-foreground">
        FIRs:{' '}
        <span className="font-mono-data font-semibold text-foreground">{payload[0].value}</span>
      </p>
    </div>
  );
};

export default function CrimeCategoryChart() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden h-full">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">Crime Categories</h2>
        <p className="text-xs text-muted-foreground mt-0.5">FIR distribution — May 2026</p>
      </div>
      <div className="p-5">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={crimeData}
            layout="vertical"
            margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              type="category"
              dataKey="category"
              tick={{ fill: 'var(--muted-foreground)', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              width={65}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={14}>
              {crimeData.map((entry) => (
                <Cell key={entry.id} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}