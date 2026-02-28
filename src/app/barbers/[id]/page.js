'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StarDisplay, StarPicker } from '@/components/StarRating';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { formatPrice, formatTime } from '@/lib/data';
import { FiMapPin, FiPhone, FiCalendar, FiMessageSquare, FiStar, FiCheckCircle, FiImage, FiScissors, FiClock, FiHeart, FiShare2 } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function BarberProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, updateUser } = useAuth();
  const { addReview } = useBooking();
  const [barber, setBarber] = useState(null);
  const [activeTab, setActiveTab] = useState('services');
  const [isFav, setIsFav] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [review, setReview] = useState({ rating: 0, comment: '' });

  useEffect(() => {
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const found = barbers.find((b) => b.id === id);
    setBarber(found || null);

    if (user && found) {
      setIsFav(user.favorites?.includes(found.id));
    }
  }, [id, user]);

  const toggleFavorite = () => {
    if (!user) { router.push('/auth/login'); return; }
    const favs = user.favorites || [];
    const newFavs = isFav ? favs.filter((f) => f !== barber.id) : [...favs, barber.id];
    updateUser({ favorites: newFavs });
    setIsFav(!isFav);
    toast.success(isFav ? 'Removed from favorites' : 'Added to favorites ❤️');
  };

  const submitReview = () => {
    if (!user) { router.push('/auth/login'); return; }
    if (review.rating === 0) { toast.error('Please select a rating'); return; }
    addReview(barber.id, review);
    toast.success('Review submitted! 🌟');
    setShowReviewModal(false);
    setReview({ rating: 0, comment: '' });
    // Refresh barber
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const found = barbers.find((b) => b.id === id);
    setBarber(found);
  };

  const daysOrder = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  if (!barber) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <div className="text-6xl mb-4">✂️</div>
          <h2 className="text-white text-2xl font-bold mb-2">Barber not found</h2>
          <Link href="/barbers" className="btn-primary">Browse Barbers</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      {/* Hero banner */}
      <div className="pt-20">
        <div className="relative h-56 bg-gradient-to-br from-dark-800 to-dark-900 overflow-hidden">
          {barber.gallery?.[0] && (
            <img src={barber.gallery[0]} alt="" className="w-full h-full object-cover opacity-20" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Profile header */}
          <div className="relative -mt-20 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
              <div className="relative">
                <img
                  src={barber.avatar}
                  alt={barber.name}
                  className="w-32 h-32 rounded-3xl object-cover border-4 border-dark-950 shadow-2xl"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-2 border-dark-950 flex items-center justify-center">
                  {barber.verified && <FiCheckCircle className="text-white text-xs" />}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h1 className="font-display text-3xl font-bold text-white flex items-center gap-2">
                      {barber.name}
                      {barber.verified && (
                        <span className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full font-sans font-medium flex items-center gap-1">
                          <FiCheckCircle /> Verified
                        </span>
                      )}
                    </h1>
                    <div className="flex items-center gap-4 mt-1 flex-wrap">
                      <div className="flex items-center gap-1">
                        <StarDisplay rating={barber.rating} />
                        <span className="text-gold-400 font-semibold">{barber.rating}</span>
                        <span className="text-dark-400 text-sm">({barber.reviewCount} reviews)</span>
                      </div>
                      <div className="flex items-center gap-1 text-dark-400 text-sm">
                        <FiMapPin className="text-xs" />
                        {barber.location}
                      </div>
                      <div className="text-dark-400 text-sm">
                        <span className="text-dark-200 font-medium">{barber.totalBookings}</span> bookings
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button onClick={toggleFavorite} className={`p-3 rounded-xl border transition-all ${isFav ? 'bg-red-500/20 border-red-500/40 text-red-400' : 'border-dark-700 text-dark-400 hover:border-dark-600'}`}>
                      <FiHeart className={isFav ? 'fill-current' : ''} />
                    </button>
                    <button onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }} className="p-3 rounded-xl border border-dark-700 text-dark-400 hover:border-dark-600 transition-all">
                      <FiShare2 />
                    </button>
                    <Link
                      href={`/book/${barber.id}`}
                      className="btn-primary"
                    >
                      <FiCalendar /> Book Now
                    </Link>
                  </div>
                </div>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {barber.specialties?.map((s) => (
                    <span key={s} className="text-xs bg-gold-500/10 text-gold-400 px-3 py-1 rounded-full border border-gold-500/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact quick bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {[
              { icon: FiPhone, label: 'Call', value: barber.phone, action: `tel:${barber.phone}` },
              { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat Now', action: `https://wa.me/${barber.phone?.replace(/\D/g, '')}` },
              { icon: FiMessageSquare, label: 'Message', value: 'via Booking', action: `/book/${barber.id}` },
              { icon: FiMapPin, label: 'Location', value: barber.location?.split(',')[0], action: '#' },
            ].map(({ icon: Icon, label, value, action }) => (
              <a key={label} href={action} className="card p-3 flex items-center gap-3 hover:border-gold-500/30 transition-colors">
                <div className="w-10 h-10 bg-gold-500/10 rounded-xl flex items-center justify-center shrink-0">
                  <Icon className="text-gold-400" />
                </div>
                <div>
                  <div className="text-xs text-dark-400">{label}</div>
                  <div className="text-white text-sm font-medium truncate max-w-20">{value}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-dark-800 mb-8 overflow-x-auto">
            {['services', 'gallery', 'availability', 'reviews', 'about'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium capitalize whitespace-nowrap border-b-2 transition-colors -mb-px ${
                  activeTab === tab ? 'border-gold-500 text-gold-400' : 'border-transparent text-dark-400 hover:text-dark-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="pb-16">
            {/* Services Tab */}
            {activeTab === 'services' && (
              <div className="grid md:grid-cols-2 gap-4">
                {barber.services?.length > 0 ? (
                  barber.services.map((service) => (
                    <div key={service.id} className="card p-5 flex items-center justify-between hover:border-gold-500/20 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="text-3xl">{service.icon}</div>
                        <div>
                          <div className="text-white font-medium">{service.name}</div>
                          <div className="text-dark-400 text-sm">{service.description}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <FiClock className="text-dark-500 text-xs" />
                            <span className="text-dark-400 text-xs">{service.duration} min</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-gold-400 font-bold">{formatPrice(service.price)}</div>
                        <Link href={`/book/${barber.id}?service=${service.id}`} className="mt-2 text-xs btn-primary px-3 py-1.5">
                          Book
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-12 text-dark-400">No services listed yet</div>
                )}
              </div>
            )}

            {/* Gallery Tab */}
            {activeTab === 'gallery' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {barber.gallery?.length > 0 ? (
                  barber.gallery.map((img, i) => (
                    <div key={i} className="aspect-square rounded-2xl overflow-hidden bg-dark-800">
                      <img src={img} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                  ))
                ) : (
                  <div className="col-span-3 text-center py-12 text-dark-400">
                    <FiImage className="text-4xl mx-auto mb-2" />
                    No gallery images yet
                  </div>
                )}
              </div>
            )}

            {/* Availability Tab */}
            {activeTab === 'availability' && (
              <div className="max-w-lg">
                <div className="card divide-y divide-dark-800">
                  {daysOrder.map((day) => {
                    const slot = barber.availability?.[day];
                    return (
                      <div key={day} className="flex items-center justify-between px-5 py-4">
                        <span className="text-dark-200 capitalize font-medium w-28">{day}</span>
                        {slot?.available ? (
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-400 rounded-full" />
                            <span className="text-dark-300 text-sm">{formatTime(slot.open)} - {formatTime(slot.close)}</span>
                          </div>
                        ) : (
                          <span className="text-dark-500 text-sm">Closed</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-display text-5xl font-bold text-white">{barber.rating}</span>
                      <div>
                        <StarDisplay rating={barber.rating} size="lg" />
                        <div className="text-dark-400 text-sm mt-0.5">{barber.reviewCount} reviews</div>
                      </div>
                    </div>
                  </div>
                  {user && user.role === 'client' && (
                    <button onClick={() => setShowReviewModal(true)} className="btn-outline">
                      <FiStar /> Write Review
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  {barber.reviews?.map((r) => (
                    <div key={r.id} className="card p-5">
                      <div className="flex items-start gap-3">
                        <img src={r.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${r.userId}`} alt="" className="w-10 h-10 rounded-xl object-cover" />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-white font-medium">{r.userName}</span>
                            <span className="text-dark-500 text-xs">{new Date(r.createdAt).toLocaleDateString()}</span>
                          </div>
                          <StarDisplay rating={r.rating} size="sm" />
                          <p className="text-dark-300 text-sm mt-2">{r.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {(!barber.reviews || barber.reviews.length === 0) && (
                    <div className="text-center py-12 text-dark-400">No reviews yet. Be the first!</div>
                  )}
                </div>
              </div>
            )}

            {/* About Tab */}
            {activeTab === 'about' && (
              <div className="max-w-2xl">
                <div className="card p-6 mb-6">
                  <h3 className="text-white font-semibold mb-3">About {barber.name}</h3>
                  <p className="text-dark-300 leading-relaxed">{barber.bio || 'No bio provided yet.'}</p>
                </div>
                <div className="card p-6">
                  <h3 className="text-white font-semibold mb-4">Specialties</h3>
                  <div className="flex flex-wrap gap-2">
                    {barber.specialties?.map((s) => (
                      <span key={s} className="bg-gold-500/10 text-gold-400 border border-gold-500/20 px-4 py-2 rounded-xl text-sm">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="card w-full max-w-md p-6 animate-fade-up">
            <h3 className="text-white font-semibold text-lg mb-4">Write a Review</h3>
            <div className="mb-4">
              <label className="label">Your Rating</label>
              <StarPicker value={review.rating} onChange={(r) => setReview({ ...review, rating: r })} />
            </div>
            <div className="mb-6">
              <label className="label">Your Review</label>
              <textarea
                placeholder="Share your experience with this barber..."
                value={review.comment}
                onChange={(e) => setReview({ ...review, comment: e.target.value })}
                className="input resize-none h-28"
              />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowReviewModal(false)} className="btn-ghost flex-1">Cancel</button>
              <button onClick={submitReview} className="btn-primary flex-1">Submit Review</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
