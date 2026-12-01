'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Lock, User, KeyRound, AlertCircle, ArrowLeft, ShieldCheck, Eye, EyeOff } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError('Please provide both username and password');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid credentials');
      }

      // Redirect to admin dashboard
      router.push('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#2F2622] flex flex-col justify-between text-[#FAF8F4] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-radial from-[#443833] to-[#1E1815] opacity-70 pointer-events-none" />

      {/* Top Navbar */}
      <div className="relative z-10 p-4 sm:p-6 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#D2B08A] hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Customer Menu</span>
        </Link>
        <span className="text-xs uppercase tracking-widest text-stone-400 font-semibold">
          Authorized Staff Only
        </span>
      </div>

      {/* Login Card */}
      <div className="relative z-10 max-w-md w-full mx-auto p-4 sm:p-6">
        <div className="bg-[#FAF8F4] text-[#3B312C] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E8D8C6]">
          {/* Logo & Heading */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2.5 mb-3">
              <div className="relative w-9 h-9 shrink-0">
                <Image
                  src="/images/cafe7-logo.webp"
                  alt="Cafe 7 Logo"
                  fill
                  className="object-contain"
                  priority
                  onError={(e: any) => {
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <span className="text-xl font-semibold tracking-[0.2em] text-[#2F2622] font-serif">
                CAFE 7
              </span>
            </div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#A97A55] bg-[#F4EEE7] px-3 py-1 rounded-full mb-1">
              <Lock className="w-3 h-3 text-[#A97A55]" />
              <span>Administrative Portal</span>
            </div>
            <h2 className="text-2xl font-bold font-serif text-[#2F2622] mt-1">
              Admin Login
            </h2>
            <p className="text-xs text-[#3B312C]/70 mt-1">
              Sign in to manage menu items, categories and live kitchen orders.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2F2622] mb-1.5 uppercase tracking-wider">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                <input
                  type="text"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder="Username"
                  autoComplete="username"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8D8C6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2F2622] mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A97A55]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Password"
                  autoComplete="current-password"
                  required
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-[#E8D8C6] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A97A55] text-[#2F2622]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#2F2622] transition cursor-pointer p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 px-5 rounded-full bg-gradient-to-r from-[#2F2622] to-[#443833] hover:from-[#A97A55] hover:to-[#8E643F] text-white font-bold text-sm tracking-wide shadow-md transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying...</span>
                </div>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#D2B08A]" />
                  <span>Login to Dashboard</span>
                </>
              )}
            </button>
          </form>

          {/* Credentials Info Helper */}
          <div className="mt-6 pt-4 border-t border-[#E8D8C6] text-center">
            <p className="text-[11px] text-stone-500">
              Default credentials: <span className="font-mono font-semibold text-[#2F2622]">cafe7</span> /{' '}
              <span className="font-mono font-semibold text-[#2F2622]">Cafe777</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 p-4 text-center text-xs text-stone-400">
        Cafe 7 Digital Restaurant Management System • Secure Session Authentication
      </div>
    </div>
  );
}
