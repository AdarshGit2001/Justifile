'use client';
import React from 'react';
import Link from 'next/link';
import {
  FileText, Brain, Zap, TrendingUp, AlertTriangle,
  BookOpen, Network, Activity, ArrowUp, ArrowDown,
} from 'lucide-react';

interface MetricCardProps {
  id: string;
  title: string;
  value: string;
  delta: string;
  deltaPositive: boolean;
  subtitle: string;
  icon: React.ReactNode;
  accentColor: string;
  bgAccent: string;
  isHero?: boolean;
  isAlert?: boolean;
  href?: string;
}

const metrics: MetricCardProps[] = [
  {
    id: 'metric-active-firs',
    title: 'Active FIRs',
    value: '247',
    delta: '+12 today',
    deltaPositive: true,
    subtitle: '38 pending review · 8 at risk',
    icon: <FileText size={20} />,
    accentColor: '#00d4ff',
    bgAccent: 'rgba(0, 212, 255, 0.08)',
    isHero: true,
  },
  {
    id: 'metric-ai-accuracy',
    title: 'AI Section Accuracy',
    value: '96.8%',
    delta: '+1.2% vs last week',
    deltaPositive: true,
    subtitle: 'Based on 1,240 verified FIRs',
    icon: <Brain size={20} />,
    accentColor: '#22c55e',
    bgAccent: 'rgba(34, 197, 94, 0.08)',
  },
  {
    id: 'metric-sections-today',
    title: 'Sections Detected',
    value: '1,847',
    delta: '+234 today',
    deltaPositive: true,
    subtitle: 'Across 247 active cases',
    icon: <Activity size={20} />,
    accentColor: '#7c3aed',
    bgAccent: 'rgba(124, 58, 237, 0.08)',
  },
  {
    id: 'metric-token-savings',
    title: 'Token Savings vs RAG',
    value: '67%',
    delta: '42K tokens saved today',
    deltaPositive: true,
    subtitle: 'GraphRAG multi-hop compression',
    icon: <Zap size={20} />,
    accentColor: '#fbbf24',
    bgAccent: 'rgba(251, 191, 36, 0.08)',
  },
  {
    id: 'metric-pending-reviews',
    title: 'Pending Reviews',
    value: '38',
    delta: '+6 since yesterday',
    deltaPositive: false,
    subtitle: '12 flagged as urgent',
    icon: <AlertTriangle size={20} />,
    accentColor: '#ef4444',
    bgAccent: 'rgba(239, 68, 68, 0.08)',
    isAlert: true,
    href: '/ai-fir-analyzer',
  },
  {
    id: 'metric-judgments',
    title: 'Judgments Retrieved',
    value: '8,492',
    delta: '+312 this week',
    deltaPositive: true,
    subtitle: 'Supreme Court + 24 High Courts',
    icon: <BookOpen size={20} />,
    accentColor: '#3b82f6',
    bgAccent: 'rgba(59, 130, 246, 0.08)',
  },
  {
    id: 'metric-gaps-flagged',
    title: 'Investigation Gaps',
    value: '94',
    delta: '-18 resolved today',
    deltaPositive: true,
    subtitle: '22 critical, 72 moderate',
    icon: <TrendingUp size={20} />,
    accentColor: '#f97316',
    bgAccent: 'rgba(249, 115, 22, 0.08)',
  },
  {
    id: 'metric-graph-hops',
    title: 'Avg GraphRAG Hops',
    value: '4.2',
    delta: 'vs 1.0 Basic RAG',
    deltaPositive: true,
    subtitle: 'Multi-hop reasoning depth',
    icon: <Network size={20} />,
    accentColor: '#a855f7',
    bgAccent: 'rgba(168, 85, 247, 0.08)',
  },
];

function MetricCard({
  title, value, delta, deltaPositive, subtitle, icon, accentColor, bgAccent, isHero, isAlert, href,
}: MetricCardProps) {
  const content= (
    <div
      className={`rounded-2xl p-5 transition-all duration-200 hover:scale-[1.02] cursor-pointer group ${isHero ? 'hud-corner' : ''}`}
      style={{
        background: bgAccent,
        border: `1px solid ${accentColor}30`,
        boxShadow: isAlert ? `0 0 20px ${accentColor}20` : 'none',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${accentColor}20`, color: accentColor }}
        >
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-mono-data px-2 py-1 rounded-full ${
          deltaPositive
            ? 'text-green-400' :'text-red-400'
        }`}
          style={{
            background: deltaPositive ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            border: `1px solid ${deltaPositive ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.3)'}`,
          }}
        >
          {deltaPositive ? <ArrowUp size={10} /> : <ArrowDown size={10} />}
          {delta}
        </div>
      </div>
      <p
        className={`font-bold font-mono-data mb-1 ${isHero ? 'text-4xl' : 'text-2xl'}`}
        style={{ color: accentColor }}
      >
        {value}
      </p>
      <p className="text-sm font-semibold text-foreground mb-1">{title}</p>
      <p className="text-xs text-muted-foreground leading-snug">{subtitle}</p>
      {isAlert && (
        <div className="mt-3 flex items-center gap-1.5">
          <AlertTriangle size={11} className="text-red-400" />
          <span className="text-xs text-red-400 font-semibold">Requires immediate attention</span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }
  return content;
}

export default function MetricsBentoGrid() {
  // Grid plan: 8 cards → grid-cols-4
  // Row 1: hero spans 2 cols + 2 regular = 4 cols
  // Row 2: 4 regular cards
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4">
      {/* Hero card — spans 2 cols */}
      <div className="sm:col-span-2 lg:col-span-2">
        <MetricCard {...metrics[0]} />
      </div>
      {/* Row 1 remaining 2 */}
      {metrics.slice(1, 3).map((m) => (
        <div key={m.id}>
          <MetricCard {...m} />
        </div>
      ))}
      {/* Row 2: 4 cards */}
      {metrics.slice(3, 7).map((m) => (
        <div key={m.id}>
          <MetricCard {...m} />
        </div>
      ))}
      {/* Last card spans 2 to avoid orphan — merges with row 2 last slot */}
      <div className="sm:col-span-2 lg:col-span-1">
        <MetricCard {...metrics[7]} />
      </div>
    </div>
  );
}