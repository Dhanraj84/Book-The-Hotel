import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const RatingStars = ({ rating = 0, size = 16, className = '' }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.4; // Shows half star for ratings like 4.4, 4.5, 4.6

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(
        <Star
          key={i}
          size={size}
          className={`fill-gold-500 text-gold-500 ${className}`}
        />
      );
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(
        <StarHalf
          key={i}
          size={size}
          className={`fill-gold-500 text-gold-500 ${className}`}
        />
      );
    } else {
      stars.push(
        <Star
          key={i}
          size={size}
          className={`text-slate-300 ${className}`}
        />
      );
    }
  }

  return <div className="flex items-center gap-0.5">{stars}</div>;
};

export default RatingStars;
