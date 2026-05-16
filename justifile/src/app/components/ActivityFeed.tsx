'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Brain, AlertTriangle, CheckCircle, Clock, ChevronRight } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const activities = [
  {
    id: 'act-001',
    type: 'fir_filed',
    title: 'FIR #MH-2026-05-0247 filed',
    detail: 'Assault & grievous hurt — Sarojini Nagar, Delhi · BNS §109, §115',
    officer: 'Insp. Priya Sharma',
    time: '2 min ago',
    status: 'filed',
    icon: FileText,
    iconColor: '#00d4ff',
  },
  {
    id: 'act-002',
    type: 'ai_analysis',
    title: 'GraphRAG analysis completed',
    detail: 'FIR #MH-2026-05-0246 · 5 sections suggested · Confidence 94.2% · 4 hops',
    officer: 'AI Engine v2.4',
    time: '8 min ago',
    status: 'reviewed',
    icon: Brain,
    iconColor: '#7c3aed',
  },
  {
    id: 'act-003',
    type: 'gap_flagged',
    title: 'Investigation gap detected',
    detail: 'FIR #MH-2026-05-0241 · Missing: accused arrest warrant + property documents',
    officer: 'SI Rajesh Kumar',
    time: '15 min ago',
    status: 'critical',
    icon: AlertTriangle,
    iconColor: '#ef4444',
  },
  {
    id: 'act-004',
    type: 'fir_reviewed',
    title: 'FIR approved for filing',
    detail: 'FIR #MH-2026-05-0239 · Quality score 91/100 · All gaps resolved',
    officer: 'SP Anand Verma',
    time: '31 min ago',
    status: 'reviewed',
    icon: CheckCircle,
    iconColor: '#22c55e',
  },
  {
    id: 'act-005',
    type: 'fir_filed',
    title: 'FIR #MH-2026-05-0244 filed',
    detail: 'Cyber fraud — Bandra West · IT Act §66C, §66D, IPC §420',
    officer: 'Insp. Kavitha Nair',
    time: '44 min ago',
    status: 'analyzing',
    icon: FileText,
    iconColor: '#fbbf24',
  },
  {
    id: 'act-006',
    type: 'judgment_retrieved',
    title: '7 landmark judgments retrieved',
    detail: 'FIR #MH-2026-05-0243 · BNS §115 → SC India 2019, Delhi HC 2021 + 5 more',
    officer: 'GraphRAG Engine',
    time: '1 hr ago',
    status: 'reviewed',
    icon: Brain,
    iconColor: '#3b82f6',
  },
  {
    id: 'act-007',
    type: 'gap_flagged',
    title: 'Weak FIR alert raised',
    detail: 'FIR #MH-2026-05-0238 · Quality score 52/100 · 6 critical gaps outstanding',
    officer: 'AI Quality Monitor',
    time: '1.5 hr ago',
    status: 'critical',
    icon: AlertTriangle,
    iconColor: '#ef4444',
  },
  {
    id: 'act-008',
    type: 'fir_filed',
    title: 'FIR #MH-2026-05-0236 filed',
    detail: 'Property dispute & trespass — Andheri East · BNS §351, IPC §447',
    officer: 'Insp. Suresh Patil',
    time: '2 hr ago',
    status: 'draft',
    icon: FileText,
    iconColor: '#64748b',
  },
];

const statusConfig = {
  filed: { label: 'Filed', className: 'status-filed' },
  analyzing: { label: 'Analyzing', className: 'status-analyzing' },
  reviewed: { label: 'Reviewed', className: 'status-reviewed' },
  draft: { label: 'Draft', className: 'status-draft' },
  critical: { label: 'Critical', className: 'status-critical' },
};

type FilterType = 'all' | 'fir_filed' | 'ai_analysis' | 'gap_flagged';

export default function ActivityFeed() {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'all'
    ? activities
    : activities.filter((a) => a.type === filter);

  const filterOptions: Array<{ id: FilterType; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'fir_filed', label: 'FIRs' },
    { id: 'ai_analysis', label: 'AI Analysis' },
    { id: 'gap_flagged', label: 'Alerts' },
  ];

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Live Activity Feed</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Real-time FIR and investigation updates
          </p>
        </div>
        <div className="flex items-center gap-1 glass-panel rounded-lg p-1">
          {filterOptions.map((opt) => (
            <button
              key={`feed-filter-${opt.id}`}
              onClick={() => setFilter(opt.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
                filter === opt.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-border/50">
        {filtered.map((item) => {
          const Icon = item.icon;
          const status = statusConfig[item.status as keyof typeof statusConfig];
          return (
            <div
              key={item.id}
              className="flex items-start gap-4 px-5 py-4 hover:bg-white/5 transition-colors group cursor-pointer"
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  background: `${item.iconColor}15`,
                  border: `1px solid ${item.iconColor}30`,
                }}
              >
                <Icon size={16} style={{ color: item.iconColor }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground truncate">{item.title}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono-data flex-shrink-0 ${status.className}`}>
                    {status.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                  {item.detail}
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1.5">
                    <div className="w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground"
                      style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)', fontSize: '8px' }}>
                      {item.officer.charAt(0)}
                    </div>
                    <span className="text-xs text-muted-foreground">{item.officer}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock size={10} />
                    <span className="font-mono-data">{item.time}</span>
                  </div>
                </div>
              </div>

              <ChevronRight
                size={16}
                className="text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1"
              />
            </div>
          );
        })}
      </div>

      <div className="px-5 py-3 border-t border-border">
        <Link
          href="/ai-fir-analyzer"
          className="flex items-center justify-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors font-medium"
        >
          View all activity
          <ChevronRight size={16} />
        </Link>
      </div>
    </div>
  );
}