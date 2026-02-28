'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { formatPrice, formatTime } from '@/lib/data';
import { FiCalendar, FiCheck, FiX, FiClock, FiUser, FiScissors, FiMessageSquare, FiStar, FiPlus, FiEdit, FiTrendingUp } from 'react-icons/fi';
import { FaCrown } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { getUserBookings, getBarberBookings, updateBookingStatus, cancelBooking } = useBooking();
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    refreshBookings();
  }, [user, router]);

  const refreshBookings = () => {
    if (!user) return;
    const bks = user.role === 'barber'
      ? getBarberBookings(user.id)
      : getUserBookings(user.id);
    setBookings(bks);
  };

  const handleStatusUpdate = (bookingId, status) => {
    updateBookingStatus(bookingId, status);
    refreshBookings();
    toast.success(`Booking ${status}!`);
  };

  const handleCancel = (bookingId) => {
    if (confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
      refreshBookings();
      toast.success('Booking cancelled');
    }
  };

  const now = new Date();
  const upcoming = bookings.filter((b) => new Date(b.date) >= now && b.status !== 'cancelled');
  const past = bookings.filter((b) => new Date(b.date) < now || b.status === 'completed');
  const cancelled = bookings.filter((b) => b.status === 'cancelled');

  const displayBookings = activeTab === 'upcoming' ? upcoming : activeTab === 'past' ? past : cancelled;

  const stats = user?.role === 'barber' ? [
    { label: 'Total Bookings', value: bookings.length, icon: FiCalendar, color: 'text-blue-400' },
    { label: 'Upcoming', value: upcoming.length, icon: FiClock, color: 'text-gold-400' },
    { label: 'Completed', value: past.filter((b) => b.status === 'completed').length, icon: FiCheck, color: 'text-green-400' },
    { label: 'Revenue', value: formatPrice(past.filter((b) => b.status === 'completed').reduce((sum, b) => sum + (b.price || 0), 0)), icon: FiTrendingUp, color: 'text-purple-400' },
  ] : [
    { label: 'Total Booked', value: bookings.length, icon: FiCalendar, color: 'text-blue-400' },
    { label: 'Upcoming', value: upcoming.length, icon: FiClock, color: 'text-gold-400' },
    { label: 'Completed', value: past.length, icon: FiCheck, color: 'text-green-400' },
    { label: 'Favourites', value: user?.favorites?.length || 0, icon: FiStar, color: 'text-red-400' },
  ];

  const statusBadge = (status) => {
    const map = { pending: 'badge-pending', confirmed: 'badge-confirmed', cancelled: 'badge-cancelled', completed: 'badge-completed' };
    return <span className={map[status] || 'badge bg-dark-700 text-dark-300'}>{status}</span>;
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-gold-500/30" />
              <div>
                <h1 className="font-display text-2xl font-bold text-white">
                  Welcome back, {user.name.split(' ')[0]}! 👋
                </h1>
                <div className="flex items-center gap-2 text-dark-400 text-sm">
                  {user.role === 'barber' ? <FiScissors /> : <FiUser />}
                  <span className="capitalize">{user.role} Account</span>
                  {user.role === 'barber' && <FaCrown className="text-gold-500" />}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              {user.role === 'client' ? (
                <Link href="/barbers" className="btn-primary"><FiCalendar /> Book Appointment</Link>
              ) : (
                <Link href="/profile" className="btn-primary"><FiEdit /> Manage Services</Link>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-dark-400 text-sm">{stat.label}</span>
                  <div className="w-8 h-8 bg-dark-800 rounded-lg flex items-center justify-center">
                    <stat.icon className={`${stat.color} text-sm`} />
                  </div>
                </div>
                <div className={`font-bold text-xl ${stat.color}`}>{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Bookings */}
          <div className="card">
            <div className="p-5 border-b border-dark-800 flex items-center justify-between">
              <h2 className="text-white font-semibold">
                {user.role === 'barber' ? 'Client Bookings' : 'My Bookings'}
              </h2>
              <div className="flex gap-1">
                {[
                  { key: 'upcoming', label: `Upcoming (${upcoming.length})` },
                  { key: 'past', label: `Past (${past.length})` },
                  { key: 'cancelled', label: `Cancelled` },
                ].map((tab) => (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${activeTab === tab.key ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30' : 'text-dark-400 hover:text-dark-200'}`}>
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {displayBookings.length === 0 ? (
              <div className="text-center py-16">
                <FiCalendar className="text-5xl text-dark-600 mx-auto mb-3" />
                <p className="text-dark-400 mb-4">No {activeTab} bookings</p>
                {user.role === 'client' && (
                  <Link href="/barbers" className="btn-primary">Book Now</Link>
                )}
              </div>
            ) : (
              <div className="divide-y divide-dark-800">
                {displayBookings.map((booking) => (
                  <div key={booking.id} className="p-5 hover:bg-dark-900/50 transition-colors">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex items-start gap-4">
                        <img
                          src={user.role === 'barber' ? booking.userAvatar : booking.barberAvatar}
                          alt=""
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="text-white font-semibold">
                              {user.role === 'barber' ? booking.userName : booking.barberName}
                            </span>
                            {statusBadge(booking.status)}
                          </div>
                          <div className="text-gold-400 text-sm font-medium">{booking.serviceName}</div>
                          <div className="flex items-center gap-4 mt-1 text-dark-400 text-xs">
                            <span className="flex items-center gap-1"><FiCalendar /> {new Date(booking.date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                            <span className="flex items-center gap-1"><FiClock /> {formatTime(booking.time)}</span>
                            <span className="text-gold-400 font-semibold">{formatPrice(booking.price)}</span>
                          </div>
                          <div className="text-xs text-dark-500 mt-0.5">Booking ID: {booking.id}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {booking.status === 'pending' && user.role === 'barber' && (
                          <>
                            <button onClick={() => handleStatusUpdate(booking.id, 'confirmed')} className="flex items-center gap-1 text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-2 rounded-lg hover:bg-green-500/20 transition-colors">
                              <FiCheck /> Confirm
                            </button>
                            <button onClick={() => handleStatusUpdate(booking.id, 'cancelled')} className="flex items-center gap-1 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors">
                              <FiX /> Decline
                            </button>
                          </>
                        )}
                        {booking.status === 'confirmed' && user.role === 'barber' && (
                          <button onClick={() => handleStatusUpdate(booking.id, 'completed')} className="flex items-center gap-1 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 px-3 py-2 rounded-lg hover:bg-blue-500/20 transition-colors">
                            <FiCheck /> Mark Complete
                          </button>
                        )}
                        {['pending', 'confirmed'].includes(booking.status) && user.role === 'client' && (
                          <button onClick={() => handleCancel(booking.id)} className="flex items-center gap-1 text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors">
                            <FiX /> Cancel
                          </button>
                        )}
                        {booking.status === 'completed' && user.role === 'client' && (
                          <Link href={`/barbers/${booking.barberId}`} className="flex items-center gap-1 text-xs bg-gold-500/10 text-gold-400 border border-gold-500/20 px-3 py-2 rounded-lg hover:bg-gold-500/20 transition-colors">
                            <FiStar /> Review
                          </Link>
                        )}
                      </div>
                    </div>

                    {booking.notes && (
                      <div className="mt-3 ml-16 text-dark-400 text-xs bg-dark-800/50 px-3 py-2 rounded-lg">
                        📝 {booking.notes}
                      </div>
                    )}
                    {booking.originalPrice && booking.originalPrice !== booking.price && (
                      <div className="mt-2 ml-16 text-green-400 text-xs">
                        💰 Negotiated from {formatPrice(booking.originalPrice)} → {formatPrice(booking.price)} (saved {formatPrice(booking.originalPrice - booking.price)}!)
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
