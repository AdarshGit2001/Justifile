'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Bell, Search, Zap, ChevronDown, Wifi } from 'lucide-react';

interface TopbarProps {
  onToggleSidebar: () => void;
  sidebarCollapsed: boolean;
}

export default function Topbar({ onToggleSidebar }: TopbarProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header
      className="flex items-center justify-between h-14 px-6 flex-shrink-0 z-30"
      style={{
        background: 'rgba(2, 8, 23, 0.9)',
        borderBottom: '1px solid rgba(0, 212, 255, 0.12)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-150"
          aria-label="Toggle sidebar"
        >
          <Menu size={18} />
        </button>

        <div className="hidden md:flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-muted-foreground font-mono-data">
            GRAPHRAG ONLINE
          </span>
        </div>

        <div
          className={`hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all duration-200 ${
            searchFocused ? 'neon-border-cyan' : 'border border-border'
          }`}
          style={{ background: 'rgba(15, 31, 61, 0.8)', minWidth: '280px' }}
        >
          <Search size={14} className="text-muted-foreground flex-shrink-0" />
          <input
            type="text"
            placeholder="Search FIRs, sections, judgments..."
            className="bg-transparent text-sm text-foreground placeholder-muted-foreground outline-none w-full font-sans"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
          <span className="text-xs text-muted-foreground font-mono-data border border-border rounded px-1">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card">
          <Zap size={14} className="text-primary" />
          <span className="text-xs font-mono-data text-primary">
            AI READY
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card">
          <Wifi size={14} className="text-green-400" />
          <span className="text-xs font-mono-data text-green-400">
            LIVE
          </span>
        </div>

        <button className="relative p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-150">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
        </button>

        <Link
          href="/sign-up-login-screen"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card hover:neon-border-cyan transition-all duration-200 group"
        >
          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
            RK
          </div>
          <span className="hidden sm:block text-sm text-foreground">
            Rajesh Kumar
          </span>
          <ChevronDown size={14} className="text-muted-foreground" />
        </Link>
      </div>
    </header>
  );
}