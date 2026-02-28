'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { SPECIALTIES } from '@/lib/data';
import { FiScissors, FiUser, FiMail, FiLock, FiPhone, FiMapPin, FiEye, FiEyeOff, FiCheck } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSpecialties, setSelectedSpecialties] = useState([]);
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    phone: '', location: '', bio: '',
  });

  const toggleSpecialty = (s) => {
    setSelectedSpecialties((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (!role) {
      toast.error('Please select your role');
      return;
    }
    setLoading(true);
    try {
      register({ ...form, role, specialties: selectedSpecialties });
      toast.success(`Welcome to CutPro, ${form.name.split(' ')[0]}! 🎉`);
      router.push('/dashboard');
    } catch (err) {
      toast.error(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-950 hero-bg flex items-center justify-center p-4 py-12">
      <Link href="/" className="fixed top-6 left-6 flex items-center gap-2 text-dark-400 hover:text-gold-400 transition-colors">
        <FiScissors className="rotate-45" />
        <span className="text-sm font-medium">CutPro</span>
      </Link>

      <div className="w-full max-w-lg animate-fade-up">
        <div className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-gold-500/20">
              <FiScissors className="text-white text-2xl rotate-45" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white mb-1">Create Your Account</h1>
            <p className="text-dark-400 text-sm">Join the CutPro community today</p>
          </div>

          {/* Step 1: Role Selection */}
          {!role && (
            <div>
              <h2 className="text-white font-semibold text-center mb-2">I want to...</h2>
              <p className="text-dark-400 text-sm text-center mb-6">Choose your role to get started</p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setRole('client')}
                  className="card p-6 border-2 border-dark-700 hover:border-gold-500/50 transition-all duration-200 text-center group cursor-pointer"
                >
                  <div className="text-4xl mb-3">💆</div>
                  <div className="text-white font-semibold mb-2">Book a Barber</div>
                  <div className="text-dark-400 text-xs">I want to find and book barbers</div>
                  <div className="mt-4 flex flex-wrap gap-1 justify-center">
                    {['Browse', 'Book', 'Review'].map((t) => (
                      <span key={t} className="text-xs bg-dark-800 text-dark-300 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </button>
                <button
                  onClick={() => setRole('barber')}
                  className="card p-6 border-2 border-dark-700 hover:border-gold-500/50 transition-all duration-200 text-center group cursor-pointer"
                >
                  <div className="text-4xl mb-3">✂️</div>
                  <div className="text-white font-semibold mb-2">Become a Barber</div>
                  <div className="text-dark-400 text-xs">I want to offer my services</div>
                  <div className="mt-4 flex flex-wrap gap-1 justify-center">
                    {['Earn', 'Manage', 'Grow'].map((t) => (
                      <span key={t} className="text-xs bg-dark-800 text-dark-300 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Form */}
          {role && (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role indicator */}
              <div className="flex items-center justify-between bg-dark-800/50 rounded-xl p-3 mb-2 border border-dark-700">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{role === 'client' ? '💆' : '✂️'}</span>
                  <span className="text-white text-sm font-medium">
                    Signing up as {role === 'client' ? 'Client' : 'Barber'}
                  </span>
                </div>
                <button type="button" onClick={() => setRole('')} className="text-gold-400 text-xs hover:text-gold-300">Change</button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="label">Full Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type="text" required placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input pl-11" />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="label">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type="email" required placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input pl-11" />
                  </div>
                </div>

                <div>
                  <label className="label">Phone Number</label>
                  <div className="relative">
                    <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type="tel" placeholder="+234..." value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input pl-11" />
                  </div>
                </div>

                <div>
                  <label className="label">Location</label>
                  <div className="relative">
                    <FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type="text" placeholder="Your area" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input pl-11" />
                  </div>
                </div>

                <div>
                  <label className="label">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type={showPass ? 'text' : 'password'} required placeholder="Min 6 chars" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input pl-11 pr-11" />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400">
                      {showPass ? <FiEyeOff /> : <FiEye />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="label">Confirm Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
                    <input type="password" required placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="input pl-11" />
                  </div>
                </div>
              </div>

              {/* Barber-specific fields */}
              {role === 'barber' && (
                <>
                  <div>
                    <label className="label">Bio / About You</label>
                    <textarea
                      placeholder="Tell clients about your experience, style, and what makes you unique..."
                      value={form.bio}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      className="input resize-none h-24"
                    />
                  </div>
                  <div>
                    <label className="label">Your Specialties</label>
                    <div className="flex flex-wrap gap-2">
                      {SPECIALTIES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggleSpecialty(s)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                            selectedSpecialties.includes(s)
                              ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                              : 'bg-dark-800 text-dark-400 border-dark-700 hover:border-dark-500'
                          }`}
                        >
                          {selectedSpecialties.includes(s) && <FiCheck className="inline mr-1 text-xs" />}
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base mt-2">
                {loading ? (
                  <span className="flex items-center gap-2 justify-center">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Creating account...
                  </span>
                ) : (
                  <>
                    {role === 'barber' ? <FaCrown /> : <FiUser />}
                    Create {role === 'barber' ? 'Barber' : 'Client'} Account
                  </>
                )}
              </button>
            </form>
          )}

          <p className="text-center text-dark-400 text-sm mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-gold-400 hover:text-gold-300 font-medium">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
