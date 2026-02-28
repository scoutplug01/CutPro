'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BarberCard from '@/components/BarberCard';
import { SERVICES, SPECIALTIES, seedData } from '@/lib/data';
import { FiSearch, FiFilter, FiX, FiSliders } from 'react-icons/fi';

export default function BarbersPage() {
  const searchParams = useSearchParams();
  const [barbers, setBarbers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    query: searchParams.get('q') || '',
    specialty: '',
    minRating: 0,
    maxPrice: '',
    sortBy: 'rating',
  });

  useEffect(() => {
    seedData();
    const stored = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    setBarbers(stored);
    setLoading(false);
  }, []);

  useEffect(() => {
    let results = [...barbers];

    if (filters.query) {
      const q = filters.query.toLowerCase();
      results = results.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.location?.toLowerCase().includes(q) ||
          b.specialties?.some((s) => s.toLowerCase().includes(q)) ||
          b.bio?.toLowerCase().includes(q)
      );
    }

    if (filters.specialty) {
      results = results.filter((b) => b.specialties?.includes(filters.specialty));
    }

    if (filters.minRating > 0) {
      results = results.filter((b) => b.rating >= filters.minRating);
    }

    if (filters.maxPrice) {
      results = results.filter((b) => {
        const minServicePrice = b.services?.length > 0 ? Math.min(...b.services.map((s) => s.price)) : Infinity;
        return minServicePrice <= parseInt(filters.maxPrice);
      });
    }

    if (filters.sortBy === 'rating') {
      results.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'price') {
      results.sort((a, b) => {
        const aMin = a.services?.length > 0 ? Math.min(...a.services.map((s) => s.price)) : 0;
        const bMin = b.services?.length > 0 ? Math.min(...b.services.map((s) => s.price)) : 0;
        return aMin - bMin;
      });
    } else if (filters.sortBy === 'bookings') {
      results.sort((a, b) => b.totalBookings - a.totalBookings);
    }

    setFiltered(results);
  }, [barbers, filters]);

  const clearFilters = () => {
    setFilters({ query: '', specialty: '', minRating: 0, maxPrice: '', sortBy: 'rating' });
  };

  const hasActiveFilters = filters.specialty || filters.minRating > 0 || filters.maxPrice;

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-12 bg-dark-900/50 border-b border-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-white mb-2">
            Find Your <span className="gold-text">Barber</span>
          </h1>
          <p className="text-dark-400">{filtered.length} barbers available in Port Harcourt</p>

          {/* Search */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" />
              <input
                type="text"
                placeholder="Search by name, specialty, location..."
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                className="input pl-11 w-full"
              />
              {filters.query && (
                <button onClick={() => setFilters({ ...filters, query: '' })} className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-white">
                  <FiX />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl border transition-colors ${showFilters || hasActiveFilters ? 'border-gold-500 bg-gold-500/10 text-gold-400' : 'border-dark-700 bg-dark-800 text-dark-300 hover:border-dark-600'}`}
            >
              <FiSliders />
              Filters
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-gold-500 rounded-full text-dark-950 text-xs font-bold flex items-center justify-center">!</span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="w-72 shrink-0">
              <div className="card p-5 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold">Filter Barbers</h3>
                  {hasActiveFilters && (
                    <button onClick={clearFilters} className="text-xs text-gold-400 hover:text-gold-300">Clear all</button>
                  )}
                </div>

                {/* Sort */}
                <div className="mb-5">
                  <label className="label">Sort By</label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                    className="input"
                  >
                    <option value="rating">Top Rated</option>
                    <option value="price">Lowest Price</option>
                    <option value="bookings">Most Booked</option>
                  </select>
                </div>

                {/* Specialty */}
                <div className="mb-5">
                  <label className="label">Specialty</label>
                  <div className="flex flex-wrap gap-1.5">
                    {SPECIALTIES.map((s) => (
                      <button
                        key={s}
                        onClick={() => setFilters({ ...filters, specialty: filters.specialty === s ? '' : s })}
                        className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                          filters.specialty === s
                            ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                            : 'bg-dark-800 text-dark-400 border-dark-700 hover:border-dark-500'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Min Rating */}
                <div className="mb-5">
                  <label className="label">Minimum Rating</label>
                  <div className="flex gap-2">
                    {[0, 3, 4, 4.5].map((r) => (
                      <button
                        key={r}
                        onClick={() => setFilters({ ...filters, minRating: r })}
                        className={`flex-1 text-xs py-2 rounded-lg border transition-all ${
                          filters.minRating === r
                            ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                            : 'bg-dark-800 text-dark-400 border-dark-700'
                        }`}
                      >
                        {r === 0 ? 'Any' : `${r}+`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Max Price */}
                <div>
                  <label className="label">Max Service Price (₦)</label>
                  <input
                    type="number"
                    placeholder="e.g. 5000"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                    className="input"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Results */}
          <div className="flex-1">
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="card h-80 shimmer" />
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <div className={`grid gap-6 ${showFilters ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'}`}>
                {filtered.map((b) => <BarberCard key={b.id} barber={b} />)}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">✂️</div>
                <h3 className="text-white text-xl font-semibold mb-2">No barbers found</h3>
                <p className="text-dark-400 mb-6">Try adjusting your search or filters</p>
                <button onClick={clearFilters} className="btn-outline">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
