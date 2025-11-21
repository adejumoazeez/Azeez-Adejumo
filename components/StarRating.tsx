import React from 'react';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  onRate?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
}

const StarIcon: React.FC<{ filled: boolean; className?: string }> = ({ filled, className }) => (
  <svg
    className={`w-full h-full ${filled ? 'text-yellow-400' : 'text-gray-300'} ${className}`}
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const StarRating: React.FC<StarRatingProps> = ({ rating, totalStars = 5, onRate, size = 'md' }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-8 w-8',
  };
  const sizeClass = sizeClasses[size];

  return (
    <div className={`flex items-center ${onRate ? 'cursor-pointer' : ''}`}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;

        if (onRate) {
          return (
            <button
              key={index}
              onClick={() => onRate(starValue)}
              className={`p-1 focus:outline-none focus:ring-2 focus:ring-brand-accent rounded-full transition-transform transform hover:scale-110 ${sizeClass}`}
              aria-label={`Rate ${starValue} stars`}
            >
              <StarIcon filled={isFilled} />
            </button>
          );
        }

        return (
          <div key={index} className={sizeClass}>
            <StarIcon filled={isFilled} />
          </div>
        );
      })}
    </div>
  );
};

export default StarRating;
