'use client';
import React, { useState } from 'react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';
import CyberBackground from './CyberBackground';
import HolographicBranding from './HolographicBranding';

export default function AuthPageClient() {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  return (
    <div className="min-h-screen flex overflow-hidden bg-background">
      {/* Left — Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden">
        <CyberBackground />
        <HolographicBranding />
      </div>

      {/* Right — Form */}
      <div
        className="w-full lg:w-1/2 flex items-center justify-center p-6 relative"
        style={{
          background: 'rgba(2, 8, 23, 0.97)',
          borderLeft: '1px solid rgba(0, 212, 255, 0.15)',
        }}
      >
        <div className="cyber-grid-fine absolute inset-0 opacity-30" />
        <div className="relative z-10 w-full max-w-md">
          {/* Tab switcher */}
          <div className="flex mb-8 glass-panel rounded-xl p-1">
            {(['login', 'register'] as const).map((tab) => (
              <button
                key={`auth-tab-${tab}`}
                onClick={() => setMode(tab)}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                  mode === tab
                    ? 'bg-primary text-primary-foreground neon-glow-cyan'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          {mode === 'login' ? (
            <LoginForm onSwitchToRegister={() => setMode('register')} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  );
}