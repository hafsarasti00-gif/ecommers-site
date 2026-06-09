import React from 'react';

const StarRating = ({ rating = 0, reviewCount = 0, size = 'sm' }) => {
  const num = Math.max(0, Math.min(5, Number(rating) || 0));
  const full = Math.floor(num);
  const half = num - full >= 0.25 && num - full < 0.85;
  const textSize = size === 'lg' ? 'text-base' : 'text-sm';

  return (
    <div className={`flex items-center gap-1.5 flex-wrap ${textSize}`}>
      <div className="flex items-center gap-0.5 leading-none">
        {[1, 2, 3, 4, 5].map((i) => {
          if (i <= full) {
            return (
              <span key={i} className="text-[#FFB800]" aria-hidden>
                ★
              </span>
            );
          }
          if (i === full + 1 && half) {
            return (
              <span key={i} className="text-[#FFB800] opacity-70" aria-hidden>
                ★
              </span>
            );
          }
          return (
            <span key={i} className="text-[#ddd]" aria-hidden>
              ☆
            </span>
          );
        })}
      </div>
      <span className="text-[var(--text-light)] font-body text-xs">
        {num > 0 ? num.toFixed(1) : '0.0'}
        {reviewCount > 0 && ` (${reviewCount} reviews)`}
      </span>
    </div>
  );
};

export default StarRating;
