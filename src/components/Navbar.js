'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import { FiScissors, FiMenu, FiX, FiBell, FiUser, FiChevronDown, FiLogOut, FiCalendar, FiMessageSquare, FiSettings } from 'react-icons/fi';

export default function Navbar({ scrollBehavior = false }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const lastScrollY = useRef(0);
  const profileRef = useRef(null);

  useEffect(() => {
    if (!scrollBehavior) {
      setVisible(true);
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);
      if (currentY < 10) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 5) {
        setVisible(false);
      } else if (currentY < lastScrollY.current - 5) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrollBehavior]);

  useEffect(() => {
    const handleClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/barbers', label: 'Barbers' },
    { href: '/book', label: 'Book Now' },
  ];

  const unreadNotifs = user?.notifications?.filter((n) => !n.read).length || 0;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        scrolled
          ? 'bg-dark-950/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-gold-600/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <FiScissors className="text-white text-xl rotate-45" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-bold text-white tracking-wide">CutPro</div>
              <div className="text-gold-400 text-xs -mt-1">Barber Booking</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 hover:text-gold-400 ${
                  pathname === link.href ? 'text-gold-400' : 'text-dark-200'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4" ref={profileRef}>
            {user ? (
              <>
                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
                    className="relative p-2 text-dark-300 hover:text-gold-400 transition-colors"
                  >
                    <FiBell className="text-xl" />
                    {unreadNotifs > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-gold-500 rounded-full text-xs text-dark-950 font-bold flex items-center justify-center">
                        {unreadNotifs}
                      </span>
                    )}
                  </button>
                  {notifOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-dark-900 border border-dark-700 rounded-xl shadow-2xl overflow-hidden animate-slide-down">
                      <div className="p-4 border-b border-dark-700 flex items-center justify-between">
                        <h3 className="font-semibold text-white text-sm">Notifications</h3>
                        <span className="text-xs text-dark-400">{user.notifications?.length || 0} total</span>
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {user.notifications?.length > 0 ? (
                          user.notifications.map((n) => (
                            <div key={n.id} className={`p-3 border-b border-dark-800 hover:bg-dark-800 ${!n.read ? 'bg-dark-800/50' : ''}`}>
                              <p className="text-sm text-dark-100">{n.message}</p>
                              <p className="text-xs text-dark-400 mt-1">{new Date(n.time).toLocaleDateString()}</p>
                            </div>
                          ))
                        ) : (
                          <div className="p-6 text-center text-dark-400 text-sm">No notifications yet</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile */}
                <div className="relative">
                  <button
                    onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
                    className="flex items-center gap-2 bg-dark-800 hover:bg-dark-700 px-3 py-2 rounded-xl transition-colors border border-dark-600"
                  >
                    <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-lg object-cover" />
                    <span className="text-sm font-medium text-dark-100">{user.name.split(' ')[0]}</span>
                    <FiChevronDown className={`text-dark-400 transition-transform ${profileOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {profileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-dark-900 border border-dark-700 rounded-xl shadow-2xl overflow-hidden animate-slide-down">
                      <div className="p-3 border-b border-dark-700">
                        <p className="text-sm font-semibold text-white">{user.name}</p>
                        <p className="text-xs text-dark-400 capitalize">{user.role}</p>
                      </div>
                      <div className="p-1">
                        <Link href="/dashboard" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-dark-200 hover:bg-dark-800 hover:text-gold-400 rounded-lg transition-colors">
                          <FiCalendar /> Dashboard
                        </Link>
                        <Link href="/messages" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-dark-200 hover:bg-dark-800 hover:text-gold-400 rounded-lg transition-colors">
                          <FiMessageSquare /> Messages
                        </Link>
                        <Link href="/profile" onClick={() => setProfileOpen(false)} className="flex items-center gap-3 px-3 py-2 text-sm text-dark-200 hover:bg-dark-800 hover:text-gold-400 rounded-lg transition-colors">
                          <FiSettings /> Profile Settings
                        </Link>
                        <button onClick={logout} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-dark-800 rounded-lg transition-colors">
                          <FiLogOut /> Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/auth/login" className="text-sm text-dark-200 hover:text-white transition-colors">Sign In</Link>
                <Link href="/auth/register" className="btn-primary text-sm px-5 py-2">Get Started</Link>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-white p-2">
            {mobileOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-dark-950 border-t border-dark-800 animate-slide-down">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${pathname === link.href ? 'bg-gold-500/10 text-gold-400' : 'text-dark-200 hover:bg-dark-800'}`}>
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm text-dark-200 hover:bg-dark-800">Dashboard</Link>
                <Link href="/profile" onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm text-dark-200 hover:bg-dark-800">Profile</Link>
                <button onClick={() => { logout(); setMobileOpen(false); }} className="w-full text-left px-4 py-3 rounded-xl text-sm text-red-400 hover:bg-dark-800">Sign Out</button>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-2">
                <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="btn-outline text-center">Sign In</Link>
                <Link href="/auth/register" onClick={() => setMobileOpen(false)} className="btn-primary text-center">Get Started</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
