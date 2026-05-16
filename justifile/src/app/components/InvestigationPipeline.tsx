'use client';
import React, { useState, useEffect } from 'react';
import { CheckCircle, Circle, Loader2, AlertTriangle, ArrowDown } from 'lucide-react';

const pipelineStages = [
  {
    id: 'stage-complaint',
    label: 'Complaint Received',
    detail: 'FIR #MH-2026-05-0247 · Assault',
    status: 'complete',
    time: '13:41',
  },
  {
    id: 'stage-entity',
    label: 'Entity Extraction',
    detail: '10 entities · Accused, victim, weapon, evidence',
    status: 'complete',
    time: '13:41',
  },
  {
    id: 'stage-graphrag',
    label: 'GraphRAG Traversal',
    detail: '4.2 hops · 50K+ nodes queried',
    status: 'complete',
    time: '13:42',
  },
  {
    id: 'stage-sections',
    label: 'Section Detection',
    detail: '5 sections · BNS §109, §115, §351 + 2',
    status: 'complete',
    time: '13:42',
  },
  {
    id: 'stage-judgments',
    label: 'Judgment Retrieval',
    detail: '7 landmark judgments retrieved',
    status: 'active',
    time: '13:43',
  },
  {
    id: 'stage-quality',
    label: 'Quality Scoring',
    detail: 'FIR quality analysis pending',
    status: 'pending',
    time: '—',
  },
  {
    id: 'stage-draft',
    label: 'Draft Generation',
    detail: 'Court-ready FIR draft',
    status: 'pending',
    time: '—',
  },
  {
    id: 'stage-review',
    label: 'Officer Review',
    detail: 'Awaiting senior approval',
    status: 'pending',
    time: '—',
  },
];

const tokenComparisonData = [
  { id: 'tok-graphrag', label: 'GraphRAG', tokens: 1240, color: '#00d4ff', pct: 32 },
  { id: 'tok-basicrag', label: 'Basic RAG', tokens: 3820, color: '#ef4444', pct: 100 },
];

export default function InvestigationPipeline() {
  const [activeStageIdx, setActiveStageIdx] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStageIdx((prev) => (prev < pipelineStages.length - 1 ? prev + 1 : 4));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getStageStatus = (idx: number) => {
    if (idx < activeStageIdx) return 'complete';
    if (idx === activeStageIdx) return 'active';
    return 'pending';
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground">Live Investigation Pipeline</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          FIR #MH-2026-05-0247 · Real-time processing
        </p>
      </div>

      <div className="p-5 space-y-5">
        {/* Pipeline steps */}
        <div className="space-y-1">
          {pipelineStages.map((stage, idx) => {
            const status = getStageStatus(idx);
            return (
              <div key={stage.id}>
                <div
                  className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-300 ${
                    status === 'active' ? 'neon-border-cyan' : ''
                  }`}
                  style={{
                    background:
                      status === 'active' ?'rgba(0, 212, 255, 0.06)'
                        : status === 'complete' ?'rgba(34, 197, 94, 0.04)' :'rgba(15, 31, 61, 0.3)',
                  }}
                >
                  <div className="flex-shrink-0 mt-0.5">
                    {status === 'complete' ? (
                      <CheckCircle size={16} className="text-green-400" />
                    ) : status === 'active' ? (
                      <Loader2 size={16} className="text-primary animate-spin" />
                    ) : (
                      <Circle size={16} className="text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={`text-xs font-semibold ${
                          status === 'complete'
                            ? 'text-green-400'
                            : status === 'active' ?'text-primary' :'text-muted-foreground'
                        }`}
                      >
                        {stage.label}
                      </p>
                      <span className="text-xs font-mono-data text-muted-foreground flex-shrink-0">
                        {status === 'active' ? (
                          <span className="text-primary animate-pulse">LIVE</span>
                        ) : (
                          stage.time
                        )}
                      </span>
                    </div>
                    {(status === 'complete' || status === 'active') && (
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">{stage.detail}</p>
                    )}
                  </div>
                </div>
                {idx < pipelineStages.length - 1 && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown
                      size={10}
                      className={
                        status === 'complete' ? 'text-green-400/50' : 'text-border'
                      }
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Token comparison */}
        <div
          className="rounded-xl p-4"
          style={{ background: 'rgba(15, 31, 61, 0.5)', border: '1px solid rgba(30,58,95,0.8)' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={12} className="text-yellow-400" />
            <span className="text-xs font-semibold text-foreground">Token Usage This Query</span>
          </div>
          <div className="space-y-3">
            {tokenComparisonData.map((item) => (
              <div key={item.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span
                    className="text-xs font-mono-data font-semibold"
                    style={{ color: item.color }}
                  >
                    {item.tokens.toLocaleString()} tokens
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.pct}%`,
                      background: `linear-gradient(90deg, ${item.color}, ${item.color}aa)`,
                      boxShadow: `0 0 6px ${item.color}60`,
                    }}
                  />
                </div>
              </div>
            ))}
            <p className="text-xs text-green-400 font-semibold text-center mt-2">
              ↓ 67% token savings with GraphRAG
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}