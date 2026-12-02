import { Star } from 'lucide-react';
import type { ReviewTranslation } from '../../content/translations';
import { Card } from './Card';

export interface ReviewCardProps {
  review: ReviewTranslation;
  starsAriaLabel: string;
}

export function ReviewCard({ review, starsAriaLabel }: ReviewCardProps) {
  const starCount = Math.min(5, Math.max(1, Math.round(review.rating)));
  const initial = review.name.trim().charAt(0) || '★';

  return (
    <Card as="article" className="flex flex-col justify-between gap-4 h-full">
      <div>
        <div className="flex items-center gap-1" aria-label={starsAriaLabel}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              size={20}
              strokeWidth={1.75}
              className={
                idx < starCount
                  ? 'text-[#E8A317] fill-[#E8A317]'
                  : 'text-[#E5D4B3]'
              }
              aria-hidden="true"
            />
          ))}
        </div>

        <blockquote className="mt-3.5 text-[15px] md:text-[16px] text-[#2D1B10]">
          “{review.quote}”
        </blockquote>
      </div>

      <footer className="pt-3.5 border-t border-[#E5D4B3] flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-10 h-10 rounded-[2px] bg-[#7A2E1D] text-[#FFF6E5] flex items-center justify-center text-[16px] font-semibold shrink-0"
        >
          {initial}
        </div>
        <div>
          <div className="text-[15px] font-semibold text-[#7A2E1D]">
            {review.name}
          </div>
          <div className="text-[14px] text-[#6E4F33]">{review.city}</div>
        </div>
      </footer>
    </Card>
  );
}
