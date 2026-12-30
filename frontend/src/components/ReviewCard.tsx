import { Star, UserRound } from "lucide-react";
import { Link } from "react-router";
import { tours } from "../data/tours";
import type { Review } from "../data/reviews";

const STARS = [1, 2, 3, 4, 5];

export function ReviewCard({ review }: { review: Review }) {
  const tour = tours.find(({ id }) => id === review.tourId);

  return (
    <li className="review">
      <div className="review-top">
        <span className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {STARS.map((star) => (
            <Star key={star} className={star <= review.rating ? "star star-on" : "star"} aria-hidden />
          ))}
        </span>
        {review.isSample && <span className="sample-tag">Sample review</span>}
        <span className="review-date">{review.date}</span>
      </div>
      <blockquote>{review.quote}</blockquote>
      <div className="review-author">
        {review.photo ? (
          <img src={review.photo} alt="" loading="lazy" />
        ) : (
          <span className="review-avatar">
            <UserRound aria-hidden />
          </span>
        )}
        <div>
          <strong>
            {review.author}, {review.country}
          </strong>
          {tour && <Link to={`/tours/${tour.id}`}>{tour.name}</Link>}
        </div>
      </div>
    </li>
  );
}
