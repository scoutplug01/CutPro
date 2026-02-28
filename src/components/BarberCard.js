import Link from 'next/link';
import { FiMapPin, FiStar, FiScissors, FiCheckCircle } from 'react-icons/fi';
import { StarDisplay } from './StarRating';
import { formatPrice } from '@/lib/data';

export default function BarberCard({ barber }) {
  const lowestPrice = barber.services?.length > 0
    ? Math.min(...barber.services.map((s) => s.price))
    : null;

  return (
    <div className="card group cursor-pointer hover:-translate-y-1 transition-all duration-300">
      {/* Header */}
      <div className="relative h-32 bg-gradient-to-br from-gold-600/20 to-dark-800 rounded-t-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 via-transparent to-dark-900/50" />
        {barber.gallery?.[0] && (
          <img src={barber.gallery[0]} alt="" className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity" />
        )}
        {barber.verified && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/30">
            <FiCheckCircle className="text-xs" /> Verified
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="relative px-5 -mt-10">
        <div className="relative inline-block">
          <img
            src={barber.avatar}
            alt={barber.name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-dark-900 shadow-xl"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-dark-900" />
        </div>
      </div>

      <div className="px-5 pb-5 pt-3">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-semibold text-white text-lg leading-tight">{barber.name}</h3>
          {lowestPrice && (
            <div className="text-right">
              <div className="text-xs text-dark-400">From</div>
              <div className="text-gold-400 font-bold text-sm">{formatPrice(lowestPrice)}</div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 mb-2">
          <StarDisplay rating={barber.rating} />
          <span className="text-gold-400 font-semibold text-sm">{barber.rating}</span>
          <span className="text-dark-400 text-xs">({barber.reviewCount} reviews)</span>
        </div>

        <div className="flex items-center gap-1 text-dark-400 text-sm mb-3">
          <FiMapPin className="text-xs" />
          <span className="truncate">{barber.location}</span>
        </div>

        <p className="text-dark-400 text-sm line-clamp-2 mb-4">{barber.bio}</p>

        {/* Specialties */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {barber.specialties?.slice(0, 3).map((s) => (
            <span key={s} className="text-xs bg-gold-500/10 text-gold-400 px-2 py-0.5 rounded-full border border-gold-500/20">
              {s}
            </span>
          ))}
          {barber.specialties?.length > 3 && (
            <span className="text-xs text-dark-400">+{barber.specialties.length - 3} more</span>
          )}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-dark-800">
          <div className="text-xs text-dark-400">
            <span className="text-dark-200 font-medium">{barber.totalBookings}</span> bookings
          </div>
          <Link
            href={`/barbers/${barber.id}`}
            className="btn-primary text-sm px-4 py-2"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
