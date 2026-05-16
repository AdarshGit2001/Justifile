import React from 'react';
import MetricsBentoGrid from './MetricsBentoGrid';
import GraphRAGComparisonModule from './GraphRAGComparisonModule';
import DashboardChartsRow from './DashboardChartsRow';
import ActivityFeed from './ActivityFeed';
import InvestigationPipeline from './InvestigationPipeline';

export default function DashboardContent() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-foreground">Intelligence Command Center</h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold font-mono-data"
              style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', color: '#00d4ff' }}>
              LIVE
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            10 May 2026 · 13:43 IST · Mumbai Police District · GraphRAG Engine Online
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground font-mono-data">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Last sync: 2 min ago
        </div>
      </div>

      <MetricsBentoGrid />
      <GraphRAGComparisonModule />
      <DashboardChartsRow />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <ActivityFeed />
        </div>
        <div className="xl:col-span-1">
          <InvestigationPipeline />
        </div>
      </div>
    </div>
  );
}