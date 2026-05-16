'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Eye, EyeOff, LogIn, Copy, CheckCircle, Loader2, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface LoginFormData {
  badgeId: string;
  password: string;
  remember: boolean;
}

const demoCredentials = [
  { role: 'Police Officer', badge: 'MH-2024-OFF-001', password: 'justifile@officer', color: 'text-primary' },
  { role: 'Senior Officer', badge: 'MH-2024-SNR-042', password: 'justifile@senior', color: 'text-yellow-400' },
  { role: 'Legal Expert', badge: 'MH-2024-LEG-007', password: 'justifile@legal', color: 'text-accent' },
  { role: 'Admin', badge: 'MH-2024-ADM-001', password: 'justifile@admin2024', color: 'text-red-400' },
];

interface LoginFormProps {
  onSwitchToRegister: () => void;
}

export default function LoginForm({ onSwitchToRegister }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>();

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setLoginError('');
    // Backend integration point: POST /api/auth/login
    await new Promise((r) => setTimeout(r, 1500));
    const valid = demoCredentials.some(
      (c) => c.badge === data.badgeId && c.password === data.password
    );
    if (valid) {
      router.push('/');
    } else {
      setLoginError('Invalid credentials — use the demo accounts below to sign in.');
    }
    setIsLoading(false);
  };

  const autofill = (cred: (typeof demoCredentials)[0]) => {
    setValue('badgeId', cred.badge);
    setValue('password', cred.password);
  };

  const copyToClipboard = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="animate-fade-in-up">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground">Officer Sign In</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Access the JUSTIFILE intelligence platform
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Badge ID */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Badge / Officer ID
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Your official police badge number (e.g. MH-2024-OFF-001)
          </p>
          <input
            type="text"
            placeholder="MH-2024-OFF-001"
            className={`w-full px-4 py-3 rounded-xl text-sm font-mono-data text-foreground placeholder-muted-foreground outline-none transition-all duration-200 ${
              errors.badgeId ? 'border-red-500/60' : 'focus:neon-border-cyan'
            }`}
            style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            {...register('badgeId', {
              required: 'Badge ID is required',
              pattern: {
                value: /^MH-\d{4}-[A-Z]{3}-\d{3}$/,
                message: 'Format: MH-YYYY-XXX-000',
              },
            })}
          />
          {errors.badgeId && (
            <p className="text-red-400 text-xs mt-1">{errors.badgeId.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your secure password"
              className={`w-full px-4 py-3 pr-12 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-200 ${
                errors.password ? 'border-red-500/60' : 'focus:neon-border-cyan'
              }`}
              style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.password && (
            <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-4 h-4 rounded accent-primary"
              {...register('remember')}
            />
            <span className="text-sm text-muted-foreground">Remember me</span>
          </label>
          <button type="button" className="text-sm text-primary hover:text-primary/80 transition-colors">
            Forgot password?
          </button>
        </div>

        {/* Error */}
        {loginError && (
          <div className="flex items-start gap-2 p-3 rounded-xl"
            style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <Shield size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-400 text-sm">{loginError}</p>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-xl font-semibold text-sm text-primary-foreground transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-60"
          style={{
            background: 'linear-gradient(135deg, #00d4ff, #3b82f6)',
            boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
            minWidth: '200px',
          }}
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <LogIn size={18} />
              Access Platform
            </>
          )}
        </button>
      </form>

      {/* Demo Credentials */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground font-mono-data">DEMO ACCOUNTS</span>
          <div className="flex-1 h-px bg-border" />
        </div>
        <div className="glass-panel rounded-xl overflow-hidden">
          <div className="grid grid-cols-3 px-3 py-2 border-b border-border">
            <span className="text-xs text-muted-foreground font-semibold">Role</span>
            <span className="text-xs text-muted-foreground font-semibold">Badge ID</span>
            <span className="text-xs text-muted-foreground font-semibold text-right">Action</span>
          </div>
          {demoCredentials.map((cred) => (
            <div
              key={`demo-${cred.role}`}
              className="grid grid-cols-3 items-center px-3 py-2.5 border-b border-border/50 hover:bg-white/5 transition-colors"
            >
              <span className={`text-xs font-semibold ${cred.color}`}>{cred.role}</span>
              <span className="text-xs font-mono-data text-muted-foreground truncate">
                {cred.badge}
              </span>
              <div className="flex items-center justify-end gap-1">
                <button
                  onClick={() => copyToClipboard(cred.badge, `badge-${cred.role}`)}
                  className="p-1 rounded text-muted-foreground hover:text-primary transition-colors"
                  title="Copy badge ID"
                >
                  {copiedField === `badge-${cred.role}` ? (
                    <CheckCircle size={12} className="text-green-400" />
                  ) : (
                    <Copy size={12} />
                  )}
                </button>
                <button
                  onClick={() => autofill(cred)}
                  className="text-xs px-2 py-1 rounded-lg font-medium transition-all duration-150 active:scale-95"
                  style={{ background: 'rgba(0, 212, 255, 0.15)', color: '#00d4ff', border: '1px solid rgba(0,212,255,0.3)' }}
                >
                  Use
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground mt-4">
        New officer?{' '}
        <button onClick={onSwitchToRegister} className="text-primary hover:text-primary/80 font-medium transition-colors">
          Request access
        </button>
      </p>
    </div>
  );
}