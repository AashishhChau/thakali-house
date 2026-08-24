import { starArray, formatReviewDate } from "../utils/format";
import { IconStar } from "./Icons";

export default function ReviewCard({ review }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3">
        {review.avatar ? (
          <img src={review.avatar} alt={review.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-marigold/30 font-display font-semibold text-ink">
            {review.name.charAt(0)}
          </div>
        )}
        <div>
          <p className="font-semibold leading-snug">{review.name}</p>
          <p className="text-xs text-ink-soft">{formatReviewDate(review.date)}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
        {starArray(review.rating).map((filled, i) => (
          <IconStar key={i} filled={filled} className="h-4 w-4" />
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-soft">{review.comment}</p>
    </div>
  );
}
