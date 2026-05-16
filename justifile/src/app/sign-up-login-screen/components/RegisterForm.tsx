'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, UserPlus, Loader2, Shield } from 'lucide-react';

interface RegisterFormData {
  fullName: string;
  badgeId: string;
  email: string;
  department: string;
  role: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
}

const roles = [
  { id: 'officer', label: 'Police Officer', icon: '👮', desc: 'FIR filing & investigation' },
  { id: 'senior', label: 'Senior Officer', icon: '🎖️', desc: 'Review & supervision' },
  { id: 'legal', label: 'Legal Expert', icon: '⚖️', desc: 'Legal analysis & counsel' },
  { id: 'admin', label: 'Admin', icon: '🛡️', desc: 'Platform management' },
];

const departments = [
  'Mumbai Police', 'Delhi Police', 'Chennai Police', 'Kolkata Police',
  'Bengaluru City Police', 'Hyderabad Police', 'Pune Police', 'Ahmedabad Police',
  'Jaipur Police', 'Lucknow Police',
];

interface RegisterFormProps {
  onSwitchToLogin: () => void;
}

export default function RegisterForm({ onSwitchToLogin }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedRole, setSelectedRole] = useState('officer');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({ defaultValues: { role: 'officer' } });

  const password = watch('password');

  const onSubmit = async (_data: RegisterFormData) => {
    setIsLoading(true);
    // Backend integration point: POST /api/auth/register
    await new Promise((r) => setTimeout(r, 2000));
    setIsLoading(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="text-center py-8 animate-fade-in-up">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 node-pulse"
          style={{ background: 'rgba(34, 197, 94, 0.2)', border: '2px solid rgba(34, 197, 94, 0.5)' }}>
          <Shield size={32} className="text-green-400" />
        </div>
        <h3 className="text-xl font-bold text-foreground mb-2">Access Request Submitted</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Your registration is pending admin approval. You will receive an OTP on your registered email within 24 hours.
        </p>
        <button
          onClick={onSwitchToLogin}
          className="px-6 py-2.5 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #00d4ff, #3b82f6)' }}
        >
          Back to Sign In
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in-up">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-foreground">Request Access</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Register for JUSTIFILE platform access
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Role Selector */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Officer Role
          </label>
          <div className="grid grid-cols-2 gap-2">
            {roles.map((r) => (
              <button
                key={`role-${r.id}`}
                type="button"
                onClick={() => { setSelectedRole(r.id); setValue('role', r.id); }}
                className={`p-2.5 rounded-xl text-left transition-all duration-200 ${
                  selectedRole === r.id ? 'neon-border-cyan' : 'border border-border hover:border-primary/40'
                }`}
                style={{
                  background: selectedRole === r.id ? 'rgba(0, 212, 255, 0.08)' : 'rgba(15, 31, 61, 0.6)',
                }}
              >
                <span className="text-lg">{r.icon}</span>
                <p className="text-xs font-semibold text-foreground mt-1">{r.label}</p>
                <p className="text-xs text-muted-foreground">{r.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
          <input
            type="text"
            placeholder="Inspector Priya Sharma"
            className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
            style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            {...register('fullName', { required: 'Full name is required' })}
          />
          {errors.fullName && (
            <p className="text-red-400 text-xs mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Badge ID + Email */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Badge ID</label>
            <input
              type="text"
              placeholder="MH-2024-OFF-099"
              className="w-full px-3 py-3 rounded-xl text-sm font-mono-data text-foreground placeholder-muted-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
              style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
              {...register('badgeId', { required: 'Required' })}
            />
            {errors.badgeId && (
              <p className="text-red-400 text-xs mt-1">{errors.badgeId.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
            <input
              type="email"
              placeholder="officer@police.gov.in"
              className="w-full px-3 py-3 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
              style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
              {...register('email', {
                required: 'Required',
                pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' },
              })}
            />
            {errors.email && (
              <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Department */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Department</label>
          <select
            className="w-full px-4 py-3 rounded-xl text-sm text-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
            style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            {...register('department', { required: 'Department is required' })}
          >
            <option value="">Select department</option>
            {departments.map((d) => (
              <option key={`dept-${d}`} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && (
            <p className="text-red-400 text-xs mt-1">{errors.department.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Minimum 8 characters"
              className="w-full px-4 py-3 pr-12 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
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

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Confirm Password</label>
          <input
            type="password"
            placeholder="Re-enter password"
            className="w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
            style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            {...register('confirmPassword', {
              required: 'Please confirm your password',
              validate: (v) => v === password || 'Passwords do not match',
            })}
          />
          {errors.confirmPassword && (
            <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Terms */}
        <label className="flex items-start gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 mt-0.5 accent-primary"
            {...register('agreeTerms', { required: 'You must accept terms' })}
          />
          <span className="text-xs text-muted-foreground leading-relaxed">
            I agree to the{' '}
            <span className="text-primary cursor-pointer hover:underline">Terms of Service</span>{' '}
            and{' '}
            <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
            All data is handled per Indian IT Act, 2000.
          </span>
        </label>
        {errors.agreeTerms && (
          <p className="text-red-400 text-xs">{errors.agreeTerms.message}</p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-xl font-semibold text-sm text-primary-foreground transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-60"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
            boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
          }}
        >
          {isLoading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              <UserPlus size={18} />
              Submit Access Request
            </>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-4">
        Already have access?{' '}
        <button onClick={onSwitchToLogin} className="text-primary hover:text-primary/80 font-medium transition-colors">
          Sign in
        </button>
      </p>
    </div>
  );
}