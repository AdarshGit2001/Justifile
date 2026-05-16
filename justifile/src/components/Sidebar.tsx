'use client';
import React from 'react';
import Link from 'next/link';
import AppLogo from './ui/AppLogo';
import {
  LayoutDashboard,
  FileText,
  Mic,
  Network,
  BookOpen,
  MessageSquare,
  BarChart3,
  Shield,
  Settings,
  ChevronRight,
  AlertTriangle,
  Database,
} from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface SidebarProps {
  collapsed: boolean;
  activePath: string;
}

const navGroups = [
  {
    label: 'CORE',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', href: '/', badge: null },
      { icon: FileText, label: 'FIR Analyzer', href: '/ai-fir-analyzer', badge: '3' },
      { icon: Mic, label: 'Voice Assistant', href: '/ai-fir-analyzer', badge: null },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { icon: Network, label: 'GraphRAG Center', href: '/', badge: null },
      { icon: BookOpen, label: 'Case Explorer', href: '/', badge: null },
      { icon: MessageSquare, label: 'Legal Chat', href: '/', badge: '2' },
    ],
  },
  {
    label: 'ANALYTICS',
    items: [
      { icon: BarChart3, label: 'Analytics', href: '/', badge: null },
      { icon: Database, label: 'Doc Upload', href: '/', badge: null },
    ],
  },
  {
    label: 'SYSTEM',
    items: [
      { icon: Shield, label: 'Admin Panel', href: '/', badge: null },
      { icon: AlertTriangle, label: 'Alerts', href: '/', badge: '5' },
      { icon: Settings, label: 'Settings', href: '/', badge: null },
    ],
  },
];

export default function Sidebar({ collapsed, activePath }: SidebarProps) {
  return (
    <aside
      className="fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300 ease-in-out"
      style={{
        width: collapsed ? '64px' : '240px',
        background: 'rgba(2, 8, 23, 0.95)',
        borderRight: '1px solid rgba(0, 212, 255, 0.15)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-border">
        <div className="flex-shrink-0">
          <AppLogo size={32} />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <span className="font-bold text-sm tracking-widest gradient-text-cyan">
              JUSTIFILE
            </span>
            <p className="text-xs text-muted-foreground font-mono-data truncate">
              v2.4.1 · GRAPHRAG
            </p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-4">
        {navGroups.map((group) => (
          <div key={`group-${group.label}`}>
            {!collapsed && (
              <p className="text-xs font-semibold tracking-widest text-muted-foreground px-2 mb-2 uppercase">
                {group.label}
              </p>
            )}
            <ul className="space-y-1">
              {group.items.map((item) => {
                const isActive = activePath === item.href;
                const Icon = item.icon;
                return (
                  <li key={`nav-${item.label}`}>
                    <Link
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`flex items-center gap-3 px-2 py-2 rounded-lg transition-all duration-150 group relative ${
                        isActive
                          ? 'bg-primary/10 text-primary neon-border-cyan' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                      }`}
                    >
                      <Icon
                        size={18}
                        className={`flex-shrink-0 ${isActive ? 'text-primary' : ''}`}
                      />
                      {!collapsed && (
                        <>
                          <span className="text-sm font-medium truncate flex-1">
                            {item.label}
                          </span>
                          {item.badge && (
                            <span className="text-xs px-1.5 py-0.5 rounded-full bg-primary/20 text-primary font-mono-data">
                              {item.badge}
                            </span>
                          )}
                          {isActive && (
                            <ChevronRight size={14} className="text-primary flex-shrink-0" />
                          )}
                        </>
                      )}
                      {collapsed && item.badge && (
                        <span className="absolute top-0 right-0 w-4 h-4 text-xs flex items-center justify-center rounded-full bg-primary text-primary-foreground font-mono-data">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User */}
      <div
        className="p-3 border-t border-border"
        style={{ borderColor: 'rgba(0,212,255,0.15)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-primary-foreground node-pulse"
            style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>
            RK
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-foreground truncate">
                Rajesh Kumar
              </p>
              <p className="text-xs text-primary font-mono-data">
                Senior Officer
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}