'use client';
import { useState } from 'react';
import { FiStar } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

export function StarDisplay({ rating, size = 'sm', showCount, count }) {
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl' };
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FaStar
          key={star}
          className={`${sizes[size]} ${star <= Math.round(rating) ? 'text-gold-400' : 'text-dark-600'}`}
        />
      ))}
      {showCount && <span className="text-dark-400 text-xs ml-1">({count})</span>}
    </div>
  );
}

export function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110"
        >
          <FaStar className={`text-2xl ${star <= (hover || value) ? 'text-gold-400' : 'text-dark-600'}`} />
        </button>
      ))}
    </div>
  );
}
