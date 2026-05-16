'use client';
import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

const stats = [
  { label: 'FIRs Analyzed', value: '12,847' },
  { label: 'Sections Detected', value: '98.4%' },
  { label: 'Token Savings', value: '67%' },
  { label: 'Graph Hops', value: '4.2 avg' },
];

export default function HolographicBranding() {
  return (
    <div className="relative z-10 flex flex-col items-center text-center px-12 gap-8">
      {/* Rotating HUD ring */}
      <div className="relative w-40 h-40 flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full animate-rotate-hud"
          style={{
            border: '2px solid transparent',
            borderTopColor: '#00d4ff',
            borderRightColor: '#7c3aed',
            borderRadius: '50%',
          }}
        />
        <div
          className="absolute inset-4 rounded-full animate-rotate-hud"
          style={{
            border: '1px solid rgba(0,212,255,0.3)',
            animationDirection: 'reverse',
            animationDuration: '12s',
          }}
        />
        <div className="w-20 h-20 rounded-full flex items-center justify-center glass-card node-pulse">
          <AppLogo size={48} />
        </div>
      </div>
      {/* Brand */}
      <div>
        <h1 className="text-4xl font-bold tracking-widest gradient-text-hero mb-2">
          JUSTIFILE
        </h1>
        <p className="text-sm text-muted-foreground font-mono-data tracking-wider">
          AI-POWERED LEGAL INTELLIGENCE
        </p>
        <div className="mt-3 flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs text-primary font-mono-data">
            GRAPHRAG ENGINE ACTIVE
          </span>
        </div>
      </div>
      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 w-full">
        {stats?.map((s) => (
          <div
            key={`auth-stat-${s?.label}`}
            className="glass-card rounded-xl p-4 hud-corner"
          >
            <p className="text-xl font-bold font-mono-data gradient-text-cyan">
              {s?.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{s?.label}</p>
          </div>
        ))}
      </div>
      {/* Tagline */}
      <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
        GraphRAG-powered legal intelligence. Multi-hop reasoning across{' '}
        <span className="text-primary">50,000+ IPC/BNS provisions</span> and{' '}
        <span className="text-accent">landmark judgments</span>.
      </p>
    </div>
  );
}