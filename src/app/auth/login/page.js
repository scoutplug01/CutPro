'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { FiScissors, FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}! 👋`);
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = (email) => {
    setForm({ email, password: 'demo123' });
  };

  return (
    <div className="min-h-screen bg-dark-950 hero-bg flex items-center justify-center p-4">
      {/* Back to home */}
      <Link href="/" className="fixed top-6 left-6 flex items-center gap-2 text-dark-400 hover:text-gold-400 transition-colors">
        <FiScissors className="rotate-45" />
        <span className="text-sm font-medium">CutPro</span>
      </Link>

      <div className="w-full max-w-md animate-fade-up">
        <div className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-gold-500/20">
              <FiScissors className="text-white text-2xl rotate-45" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white mb-1">Welcome Back</h1>
            <p className="text-dark-400 text-sm">Sign in to your CutPro account</p>
          </div>

          {/* Demo accounts */}
          <div className="bg-dark-800/50 rounded-xl p-3 mb-6 border border-dark-700">
            <p className="text-xs text-dark-400 mb-2 font-medium uppercase tracking-wider">Quick Demo Login:</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Client', email: 'client@demo.com' },
                { label: 'Barber', email: 'chukwu@demo.com' },
              ].map((d) => (
                <button key={d.email} onClick={() => demoLogin(d.email)} className="text-xs bg-gold-500/10 text-gold-400 border border-gold-500/20 px-3 py-1.5 rounded-lg hover:bg-gold-500/20 transition-colors">
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input pl-11"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="label mb-0">Password</label>
                <Link href="#" className="text-xs text-gold-400 hover:text-gold-300">Forgot password?</Link>
              </div>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="input pl-11 pr-11"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200">
                  {showPass ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base mt-2">
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <p className="text-center text-dark-400 text-sm mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-gold-400 hover:text-gold-300 font-medium">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
