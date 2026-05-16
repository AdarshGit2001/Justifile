'use client';
import React from 'react';
import { Brain, CheckCircle, AlertTriangle, Network, Activity } from 'lucide-react';
import { AnalysisState, ExtractedEntity } from './FIRAnalyzerContent';

interface EntityExtractionPanelProps {
  entities: ExtractedEntity[];
  analysisState: AnalysisState;
  firQuality: number;
  complaintText: string;
}

const entityTypeConfig: Record<string, { color: string; bg: string; icon: string }> = {
  ACCUSED: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)', icon: '👤' },
  VICTIM: { color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)', icon: '🙍' },
  LOCATION: { color: '#00d4ff', bg: 'rgba(0, 212, 255, 0.1)', icon: '📍' },
  DATE_TIME: { color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.1)', icon: '🕐' },
  CRIME_TYPE: { color: '#f97316', bg: 'rgba(249, 115, 22, 0.1)', icon: '⚠️' },
  WEAPON: { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.08)', icon: '🔧' },
  WITNESS: { color: '#7c3aed', bg: 'rgba(124, 58, 237, 0.1)', icon: '👁️' },
  MOTIVE: { color: '#ec4899', bg: 'rgba(236, 72, 153, 0.1)', icon: '💭' },
  INJURY: { color: '#f97316', bg: 'rgba(249, 115, 22, 0.08)', icon: '🏥' },
  EVIDENCE: { color: '#00d4ff', bg: 'rgba(0, 212, 255, 0.08)', icon: '🔍' },
};

const investigationGaps = [
  { id: 'gap-001', item: 'Victim medical report (AIIMS)', status: 'complete' },
  { id: 'gap-002', item: 'CCTV footage secured', status: 'complete' },
  { id: 'gap-003', item: 'Witness statement (Mohan Lal)', status: 'pending' },
  { id: 'gap-004', item: 'Weapon seized & tagged', status: 'pending' },
  { id: 'gap-005', item: 'Accused arrest warrant', status: 'missing' },
  { id: 'gap-006', item: 'Property dispute documents', status: 'missing' },
  { id: 'gap-007', item: 'Accused background verification', status: 'pending' },
];

const graphragPipelineSteps = [
  { id: 'pipe-001', label: 'Entity Extraction', status: 'complete', time: '0.3s' },
  { id: 'pipe-002', label: 'Graph Traversal', status: 'complete', time: '0.8s' },
  { id: 'pipe-003', label: 'Multi-hop Reasoning', status: 'complete', time: '1.2s' },
  { id: 'pipe-004', label: 'Judgment Retrieval', status: 'complete', time: '0.6s' },
  { id: 'pipe-005', label: 'Context Compression', status: 'complete', time: '0.4s' },
  { id: 'pipe-006', label: 'LLM Generation', status: 'complete', time: '0.7s' },
];

export default function EntityExtractionPanel({
  entities,
  analysisState,
  firQuality,
}: EntityExtractionPanelProps) {
  const isAnalyzing = analysisState === 'analyzing';
  const isComplete = analysisState === 'complete';

  const getQualityColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#fbbf24';
    return '#ef4444';
  };

  const gapStatusConfig = {
    complete: { color: '#22c55e', icon: '✓', label: 'Complete' },
    pending: { color: '#fbbf24', icon: '⏳', label: 'Pending' },
    missing: { color: '#ef4444', icon: '✗', label: 'Missing' },
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col" style={{ minHeight: '600px' }}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">AI Entity Extraction</h2>
          <p className="text-xs text-muted-foreground mt-0.5">GraphRAG knowledge graph analysis</p>
        </div>
        <div className="flex items-center gap-2">
          {isAnalyzing && (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(251, 191, 36, 0.1)', border: '1px solid rgba(251, 191, 36, 0.3)' }}>
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-xs text-yellow-400 font-mono-data">PROCESSING</span>
            </div>
          )}
          {isComplete && (
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
              <CheckCircle size={12} className="text-green-400" />
              <span className="text-xs text-green-400 font-mono-data">COMPLETE</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {/* GraphRAG Pipeline */}
        {(isAnalyzing || isComplete) && (
          <div className="rounded-xl p-4"
            style={{ background: 'rgba(0, 212, 255, 0.04)', border: '1px solid rgba(0,212,255,0.15)' }}>
            <div className="flex items-center gap-2 mb-3">
              <Network size={14} className="text-primary" />
              <span className="text-xs font-semibold text-primary font-mono-data">
                GRAPHRAG PIPELINE
              </span>
            </div>
            <div className="space-y-2">
              {graphragPipelineSteps.map((step, idx) => (
                <div key={step.id} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={
                      isComplete || (isAnalyzing && idx < 3)
                        ? { background: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(34, 197, 94, 0.5)' }
                        : { background: 'rgba(30, 58, 95, 0.5)', border: '1px solid rgba(30, 58, 95, 0.8)' }
                    }>
                    {isComplete || (isAnalyzing && idx < 3) ? (
                      <CheckCircle size={10} className="text-green-400" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                    )}
                  </div>
                  <span className="text-xs text-foreground flex-1">{step.label}</span>
                  {(isComplete || (isAnalyzing && idx < 3)) && (
                    <span className="text-xs font-mono-data text-green-400">{step.time}</span>
                  )}
                  {isAnalyzing && idx === 3 && (
                    <div className="w-12 h-1 rounded-full overflow-hidden bg-border">
                      <div className="h-full animate-shimmer rounded-full"
                        style={{ background: 'linear-gradient(90deg, #00d4ff, #7c3aed)' }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
            {isComplete && (
              <div className="mt-3 flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <Activity size={12} className="text-primary" />
                  <span className="text-xs text-muted-foreground">Total processing time</span>
                </div>
                <span className="text-xs font-mono-data text-primary font-semibold">4.0s</span>
              </div>
            )}
          </div>
        )}

        {/* Idle state */}
        {analysisState === 'idle' && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 float-anim"
              style={{ background: 'rgba(0, 212, 255, 0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
              <Brain size={32} className="text-primary" />
            </div>
            <p className="text-sm font-medium text-foreground mb-2">
              No complaint analyzed yet
            </p>
            <p className="text-xs text-muted-foreground max-w-xs">
              Enter complaint details in the left panel and click "Analyze with GraphRAG" to extract legal entities and begin multi-hop reasoning.
            </p>
          </div>
        )}

        {/* Analyzing skeleton */}
        {isAnalyzing && (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={`skel-entity-${i}`} className="animate-pulse flex gap-3 p-3 rounded-xl"
                style={{ background: 'rgba(15, 31, 61, 0.5)' }}>
                <div className="w-8 h-8 rounded-lg bg-border" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-border rounded w-1/3" />
                  <div className="h-3 bg-border rounded w-2/3" />
                </div>
                <div className="w-12 h-5 bg-border rounded-full" />
              </div>
            ))}
          </div>
        )}

        {/* Extracted entities */}
        {isComplete && (
          <>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-foreground">
                  Extracted Entities
                </span>
                <span className="text-xs font-mono-data text-primary">
                  {entities.length} found
                </span>
              </div>
              <div className="space-y-2">
                {entities.map((entity) => {
                  const config = entityTypeConfig[entity.type] || {
                    color: '#64748b', bg: 'rgba(100, 116, 139, 0.1)', icon: '•',
                  };
                  return (
                    <div
                      key={`entity-${entity.type}`}
                      className="flex items-start gap-3 p-3 rounded-xl transition-all duration-150 hover:bg-white/5 animate-slide-in-left"
                      style={{ background: config.bg, border: `1px solid ${config.color}30` }}
                    >
                      <span className="text-base flex-shrink-0">{config.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold font-mono-data mb-0.5"
                          style={{ color: config.color }}>
                          {entity.type}
                        </p>
                        <p className="text-sm text-foreground truncate">{entity.value}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span
                          className="text-xs font-mono-data px-2 py-0.5 rounded-full font-semibold"
                          style={{
                            background: entity.confidence >= 85 ? 'rgba(34,197,94,0.15)' : 'rgba(251,191,36,0.15)',
                            color: entity.confidence >= 85 ? '#22c55e' : '#fbbf24',
                            border: `1px solid ${entity.confidence >= 85 ? 'rgba(34,197,94,0.4)' : 'rgba(251,191,36,0.4)'}`,
                          }}
                        >
                          {entity.confidence}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FIR Quality Score */}
            <div className="rounded-xl p-4"
              style={{ background: 'rgba(15, 31, 61, 0.6)', border: '1px solid rgba(30, 58, 95, 0.8)' }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-foreground">FIR Quality Score</span>
                <span
                  className="text-2xl font-bold font-mono-data"
                  style={{ color: getQualityColor(firQuality) }}
                >
                  {firQuality}/100
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-border overflow-hidden mb-2">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${firQuality}%`,
                    background: `linear-gradient(90deg, ${getQualityColor(firQuality)}, ${getQualityColor(firQuality)}aa)`,
                    boxShadow: `0 0 8px ${getQualityColor(firQuality)}60`,
                  }}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Good quality — 3 items need attention before filing
              </p>
            </div>

            {/* Investigation Gaps */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle size={14} className="text-yellow-400" />
                <span className="text-xs font-semibold text-foreground">Investigation Checklist</span>
              </div>
              <div className="space-y-2">
                {investigationGaps.map((gap) => {
                  const config = gapStatusConfig[gap.status as keyof typeof gapStatusConfig];
                  return (
                    <div key={gap.id} className="flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-white/5 transition-colors"
                      style={{ background: 'rgba(15, 31, 61, 0.4)' }}>
                      <span className="text-sm" style={{ color: config.color }}>{config.icon}</span>
                      <span className="text-xs text-foreground flex-1">{gap.item}</span>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-mono-data"
                        style={{
                          background: `${config.color}15`,
                          color: config.color,
                          border: `1px solid ${config.color}40`,
                        }}
                      >
                        {config.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}