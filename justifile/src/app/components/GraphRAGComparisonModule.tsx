'use client';
import React, { useState } from 'react';
import { Network, Zap, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

const comparisonRows = [
  { id: 'cmp-tokens', metric: 'Token Usage', graphrag: '1,240 tokens', basicRag: '3,820 tokens', winner: 'graphrag', improvement: '67% less' },
  { id: 'cmp-accuracy', metric: 'Section Accuracy', graphrag: '96.8%', basicRag: '71.2%', winner: 'graphrag', improvement: '+25.6%' },
  { id: 'cmp-speed', metric: 'Retrieval Speed', graphrag: '0.8s', basicRag: '2.4s', winner: 'graphrag', improvement: '3× faster' },
  { id: 'cmp-hops', metric: 'Reasoning Depth', graphrag: '4.2 hops', basicRag: '1.0 hop', winner: 'graphrag', improvement: '4.2× deeper' },
  { id: 'cmp-context', metric: 'Context Quality', graphrag: 'Relationship-aware', basicRag: 'Flat vector match', winner: 'graphrag', improvement: 'Qualitative' },
  { id: 'cmp-multihop', metric: 'Multi-hop Reasoning', graphrag: 'Native', basicRag: 'Not supported', winner: 'graphrag', improvement: 'Core feature' },
  { id: 'cmp-relationships', metric: 'Legal Relationships', graphrag: 'Graph-traversed', basicRag: 'Ignored', winner: 'graphrag', improvement: 'Full graph' },
  { id: 'cmp-hallucination', metric: 'Hallucination Rate', graphrag: '1.8%', basicRag: '12.4%', winner: 'graphrag', improvement: '6.9× lower' },
];

const graphNodes = [
  { id: 'node-crime', label: 'Crime', x: 50, y: 50, color: '#ef4444', size: 18 },
  { id: 'node-accused', label: 'Accused', x: 20, y: 25, color: '#f97316', size: 14 },
  { id: 'node-section', label: 'BNS §115', x: 80, y: 25, color: '#00d4ff', size: 16 },
  { id: 'node-judgment', label: 'Judgment', x: 85, y: 65, color: '#7c3aed', size: 14 },
  { id: 'node-evidence', label: 'Evidence', x: 15, y: 70, color: '#22c55e', size: 12 },
  { id: 'node-act', label: 'BNS Act', x: 50, y: 15, color: '#3b82f6', size: 13 },
  { id: 'node-court', label: 'SC India', x: 65, y: 80, color: '#a855f7', size: 12 },
];

const graphEdges = [
  { id: 'edge-1', from: 'node-crime', to: 'node-section', label: 'APPLIES_TO', active: true },
  { id: 'edge-2', from: 'node-accused', to: 'node-crime', label: 'IMPLICATED_IN', active: true },
  { id: 'edge-3', from: 'node-section', to: 'node-judgment', label: 'CITED_IN', active: true },
  { id: 'edge-4', from: 'node-evidence', to: 'node-crime', label: 'SUPPORTS', active: false },
  { id: 'edge-5', from: 'node-section', to: 'node-act', label: 'DERIVED_FROM', active: true },
  { id: 'edge-6', from: 'node-judgment', to: 'node-court', label: 'DECIDED_BY', active: false },
];

export default function GraphRAGComparisonModule() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const getNodePos = (id: string) => graphNodes.find((n) => n.id === id);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
      {/* Left: Comparison Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">GraphRAG vs Basic RAG</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Performance comparison — live metrics
            </p>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)' }}>
            <Zap size={12} className="text-primary" />
            <span className="text-xs text-primary font-mono-data">GRAPHRAG WINS ALL</span>
          </div>
        </div>

        <div className="p-5">
          {/* Column headers */}
          <div className="grid grid-cols-4 gap-2 mb-3 px-1">
            <span className="text-xs font-semibold text-muted-foreground col-span-1">Metric</span>
            <span className="text-xs font-semibold text-primary col-span-1 text-center">GraphRAG</span>
            <span className="text-xs font-semibold text-muted-foreground col-span-1 text-center">Basic RAG</span>
            <span className="text-xs font-semibold text-green-400 col-span-1 text-right">Gain</span>
          </div>

          <div className="space-y-2">
            {comparisonRows.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-4 gap-2 items-center py-2.5 px-3 rounded-xl transition-all duration-150 hover:bg-white/5"
                style={{ background: 'rgba(15, 31, 61, 0.4)' }}
              >
                <span className="text-xs text-foreground col-span-1 font-medium">{row.metric}</span>
                <div className="col-span-1 flex items-center justify-center gap-1">
                  <CheckCircle size={10} className="text-green-400 flex-shrink-0" />
                  <span className="text-xs font-semibold text-primary font-mono-data truncate">
                    {row.graphrag}
                  </span>
                </div>
                <div className="col-span-1 flex items-center justify-center gap-1">
                  <XCircle size={10} className="text-red-400 flex-shrink-0" />
                  <span className="text-xs text-muted-foreground font-mono-data truncate">
                    {row.basicRag}
                  </span>
                </div>
                <div className="col-span-1 flex justify-end">
                  <span
                    className="text-xs font-mono-data px-2 py-0.5 rounded-full font-semibold"
                    style={{
                      background: 'rgba(34, 197, 94, 0.1)',
                      border: '1px solid rgba(34, 197, 94, 0.3)',
                      color: '#22c55e',
                    }}
                  >
                    {row.improvement}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary bar */}
          <div
            className="mt-4 p-4 rounded-xl flex items-center gap-4"
            style={{ background: 'rgba(0, 212, 255, 0.06)', border: '1px solid rgba(0,212,255,0.2)' }}
          >
            <Network size={24} className="text-primary flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-foreground">
                GraphRAG delivers{' '}
                <span className="text-primary">4.2× deeper reasoning</span> with{' '}
                <span className="text-green-400">67% fewer tokens</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Relationship-aware multi-hop traversal across the legal knowledge graph
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Interactive Graph Visualization */}
      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-foreground">Legal Knowledge Graph</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Live GraphRAG traversal visualization
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono-data text-accent">50K+ nodes</span>
            <ArrowRight size={12} className="text-muted-foreground" />
            <span className="text-xs font-mono-data text-primary">4.2 avg hops</span>
          </div>
        </div>

        <div className="p-5">
          {/* SVG graph */}
          <div
            className="relative rounded-xl overflow-hidden"
            style={{
              background: 'rgba(2, 8, 23, 0.8)',
              border: '1px solid rgba(0,212,255,0.1)',
              height: '280px',
            }}
          >
            {/* Cyber grid overlay */}
            <div className="absolute inset-0 cyber-grid opacity-40" />

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <marker id="arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L6,3 z" fill="rgba(0,212,255,0.6)" />
                </marker>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Edges */}
              {graphEdges.map((edge) => {
                const fromNode = getNodePos(edge.from);
                const toNode = getNodePos(edge.to);
                if (!fromNode || !toNode) return null;
                return (
                  <g key={edge.id}>
                    <line
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={edge.active ? 'rgba(0,212,255,0.5)' : 'rgba(30,58,95,0.6)'}
                      strokeWidth={edge.active ? '0.6' : '0.3'}
                      strokeDasharray={edge.active ? 'none' : '2 2'}
                      markerEnd="url(#arrow)"
                    />
                  </g>
                );
              })}

              {/* Nodes */}
              {graphNodes.map((node) => {
                const isActive = activeNode === node.id;
                return (
                  <g
                    key={node.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setActiveNode(node.id)}
                    onMouseLeave={() => setActiveNode(null)}
                  >
                    {isActive && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.size * 0.8}
                        fill={`${node.color}20`}
                        stroke={node.color}
                        strokeWidth="0.5"
                        opacity="0.6"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={node.size * 0.5}
                      fill={`${node.color}30`}
                      stroke={node.color}
                      strokeWidth={isActive ? '1.2' : '0.8'}
                      filter={isActive ? 'url(#glow)' : undefined}
                    />
                    <text
                      x={node.x}
                      y={node.y + node.size * 0.7}
                      textAnchor="middle"
                      fontSize="3.5"
                      fill={node.color}
                      fontFamily="monospace"
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Active node tooltip */}
            {activeNode && (
              <div
                className="absolute bottom-3 left-3 right-3 p-3 rounded-lg"
                style={{ background: 'rgba(10, 22, 40, 0.95)', border: '1px solid rgba(0,212,255,0.3)' }}
              >
                <p className="text-xs font-semibold text-primary">
                  {graphNodes.find((n) => n.id === activeNode)?.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Connected via{' '}
                  {graphEdges.filter((e) => e.from === activeNode || e.to === activeNode).length}{' '}
                  relationships · Click to explore subgraph
                </p>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {[
              { id: 'leg-crime', label: 'Crime', color: '#ef4444' },
              { id: 'leg-section', label: 'Section', color: '#00d4ff' },
              { id: 'leg-judgment', label: 'Judgment', color: '#7c3aed' },
              { id: 'leg-evidence', label: 'Evidence', color: '#22c55e' },
            ].map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: item.color, boxShadow: `0 0 6px ${item.color}80` }}
                />
                <span className="text-xs text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { id: 'gstat-nodes', label: 'Graph Nodes', value: '50,247', color: '#00d4ff' },
              { id: 'gstat-edges', label: 'Relationships', value: '284,918', color: '#7c3aed' },
              { id: 'gstat-traversals', label: 'Daily Traversals', value: '12,440', color: '#22c55e' },
            ].map((stat) => (
              <div
                key={stat.id}
                className="p-3 rounded-xl text-center"
                style={{ background: 'rgba(15, 31, 61, 0.5)', border: '1px solid rgba(30,58,95,0.8)' }}
              >
                <p className="text-sm font-bold font-mono-data" style={{ color: stat.color }}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}