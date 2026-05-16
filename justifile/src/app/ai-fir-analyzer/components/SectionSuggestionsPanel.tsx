'use client';
import React, { useState } from 'react';
import { Scale, ChevronDown, ChevronUp, ExternalLink, BookOpen, Network, Download, CheckSquare } from 'lucide-react';
import { AnalysisState, SuggestedSection } from './FIRAnalyzerContent';

interface SectionSuggestionsPanelProps {
  sections: SuggestedSection[];
  analysisState: AnalysisState;
}

const landmarkJudgments = [
  { id: 'judg-001', title: 'State of Maharashtra v. Suresh Kumar', year: '2019', court: 'Supreme Court', relevance: 94, section: 'BNS § 115' },
  { id: 'judg-002', title: 'Rameshwar Dayal v. State of Delhi', year: '2021', court: 'Delhi HC', relevance: 88, section: 'BNS § 109' },
  { id: 'judg-003', title: 'Vinod Sharma v. State of UP', year: '2022', court: 'Allahabad HC', relevance: 82, section: 'BNS § 351' },
  { id: 'judg-004', title: 'Krishnamurthy v. State of Tamil Nadu', year: '2018', court: 'Madras HC', relevance: 79, section: 'BNS § 115' },
  { id: 'judg-005', title: 'Ratan Lal v. State of Rajasthan', year: '2023', court: 'Rajasthan HC', relevance: 76, section: 'IPC § 447' },
];

export default function SectionSuggestionsPanel({
  sections,
  analysisState,
}: SectionSuggestionsPanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('sec-002');
  const [selectedSections, setSelectedSections] = useState<Set<string>>(
    new Set(['sec-001', 'sec-002', 'sec-003'])
  );
  const [activeTab, setActiveTab] = useState<'sections' | 'judgments'>('sections');

  const toggleSection = (id: string) => {
    setExpandedSection((prev) => (prev === id ? null : id));
  };

  const toggleSelected = (id: string) => {
    setSelectedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getConfidenceStyle = (conf: number) => {
    if (conf >= 85) return 'section-badge-high';
    if (conf >= 70) return 'section-badge-medium';
    return 'section-badge-low';
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden flex flex-col" style={{ minHeight: '600px' }}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Legal Section Suggestions</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              IPC/BNS sections via GraphRAG multi-hop reasoning
            </p>
          </div>
          {analysisState === 'complete' && (
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 active:scale-95"
              style={{ background: 'rgba(0,212,255,0.15)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.3)' }}
            >
              <Download size={12} />
              Export FIR
            </button>
          )}
        </div>
        {analysisState === 'complete' && (
          <div className="flex gap-1 glass-panel rounded-lg p-1">
            {(['sections', 'judgments'] as const).map((tab) => (
              <button
                key={`tab-${tab}`}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'sections' ? <Scale size={12} /> : <BookOpen size={12} />}
                {tab === 'sections' ? `Sections (${sections.length})` : `Judgments (${landmarkJudgments.length})`}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {/* Idle */}
        {analysisState === 'idle' && (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 float-anim"
              style={{ background: 'rgba(124, 58, 237, 0.1)', border: '1px solid rgba(124,58,237,0.3)' }}>
              <Scale size={32} className="text-accent" />
            </div>
            <p className="text-sm font-medium text-foreground mb-2">
              No sections suggested yet
            </p>
            <p className="text-xs text-muted-foreground max-w-xs">
              Submit a complaint for AI analysis. GraphRAG will traverse the legal knowledge graph to suggest applicable IPC/BNS sections with confidence scores and multi-hop reasoning.
            </p>
          </div>
        )}

        {/* Analyzing */}
        {analysisState === 'analyzing' && (
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 rounded-xl mb-4"
              style={{ background: 'rgba(0, 212, 255, 0.05)', border: '1px solid rgba(0,212,255,0.2)' }}>
              <Network size={20} className="text-primary animate-pulse" />
              <div>
                <p className="text-sm font-semibold text-primary">GraphRAG traversing knowledge graph...</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Multi-hop reasoning across 50,000+ legal nodes
                </p>
              </div>
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div key={`skel-sec-${i}`} className="animate-pulse p-4 rounded-xl"
                style={{ background: 'rgba(15, 31, 61, 0.5)' }}>
                <div className="flex items-start justify-between mb-3">
                  <div className="space-y-2 flex-1">
                    <div className="h-4 bg-border rounded w-1/4" />
                    <div className="h-3 bg-border rounded w-2/3" />
                  </div>
                  <div className="w-14 h-6 bg-border rounded-full" />
                </div>
                <div className="h-2 bg-border rounded w-full" />
              </div>
            ))}
          </div>
        )}

        {/* Sections tab */}
        {analysisState === 'complete' && activeTab === 'sections' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">
                {selectedSections.size} of {sections.length} sections selected for FIR
              </p>
              <div className="flex items-center gap-2">
                <CheckSquare size={12} className="text-primary" />
                <span className="text-xs text-primary font-mono-data">{selectedSections.size} selected</span>
              </div>
            </div>

            {sections.map((section) => {
              const isExpanded = expandedSection === section.id;
              const isSelected = selectedSections.has(section.id);

              return (
                <div
                  key={section.id}
                  className={`rounded-xl overflow-hidden transition-all duration-200 ${
                    isSelected ? 'neon-border-cyan' : 'border border-border hover:border-primary/30'
                  }`}
                  style={{
                    background: isSelected ? 'rgba(0, 212, 255, 0.04)' : 'rgba(15, 31, 61, 0.5)',
                  }}
                >
                  <div className="p-4">
                    <div className="flex items-start gap-3">
                      <button
                        onClick={() => toggleSelected(section.id)}
                        className="mt-0.5 flex-shrink-0"
                      >
                        <div
                          className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all duration-150 ${
                            isSelected ? 'border-primary bg-primary' : 'border-border'
                          }`}
                        >
                          {isSelected && <span className="text-primary-foreground text-xs">✓</span>}
                        </div>
                      </button>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <span className="text-sm font-bold font-mono-data text-primary mr-2">
                              {section.code}
                            </span>
                            <span className="text-sm font-semibold text-foreground">
                              {section.title}
                            </span>
                          </div>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-mono-data font-semibold flex-shrink-0 ${getConfidenceStyle(section.confidence)}`}>
                            {section.confidence}%
                          </span>
                        </div>

                        <p className="text-xs text-muted-foreground mb-2">{section.act}</p>

                        <div className="flex items-center gap-3 text-xs">
                          <div className="flex items-center gap-1">
                            <Network size={10} className="text-accent" />
                            <span className="text-accent font-mono-data">{section.hops} hops</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen size={10} className="text-primary" />
                            <span className="text-muted-foreground">{section.judgments} judgments</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSection(section.id)}
                        className="flex-shrink-0 p-1 rounded-lg text-muted-foreground hover:text-primary transition-colors"
                      >
                        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>

                    {/* Punishment bar */}
                    <div className="mt-3 pl-7">
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
                        style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        <span className="text-xs text-red-400 font-semibold">⚖️ Punishment:</span>
                        <span className="text-xs text-foreground">{section.punishment}</span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded reasoning */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pl-11 border-t border-border/50 pt-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Network size={12} className="text-primary" />
                        <span className="text-xs font-semibold text-primary">GraphRAG Reasoning Chain</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {section.reasoning}
                      </p>
                      <button className="flex items-center gap-1.5 mt-3 text-xs text-primary hover:text-primary/80 transition-colors">
                        <ExternalLink size={11} />
                        View full reasoning trace
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Generate FIR button */}
            <button
              className="w-full py-3 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 mt-4"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
              }}
            >
              <Scale size={16} />
              Generate Draft FIR ({selectedSections.size} sections)
            </button>
          </div>
        )}

        {/* Judgments tab */}
        {analysisState === 'complete' && activeTab === 'judgments' && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground mb-3">
              Landmark judgments retrieved via GraphRAG — sorted by relevance
            </p>
            {landmarkJudgments.map((judg) => (
              <div
                key={judg.id}
                className="p-4 rounded-xl transition-all duration-150 hover:bg-white/5 cursor-pointer"
                style={{ background: 'rgba(15, 31, 61, 0.5)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-foreground leading-snug">{judg.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{judg.court}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs font-mono-data text-muted-foreground">{judg.year}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-mono-data font-semibold ${
                      judg.relevance >= 85 ? 'section-badge-high' : 'section-badge-medium'
                    }`}>
                      {judg.relevance}%
                    </span>
                    <span className="text-xs text-accent font-mono-data">{judg.section}</span>
                  </div>
                </div>
                <div className="w-full h-1 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${judg.relevance}%`,
                      background: 'linear-gradient(90deg, #00d4ff, #7c3aed)',
                    }}
                  />
                </div>
                <button className="flex items-center gap-1 mt-2 text-xs text-primary hover:text-primary/80 transition-colors">
                  <ExternalLink size={11} />
                  Read full judgment
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}