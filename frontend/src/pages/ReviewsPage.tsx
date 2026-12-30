import { ChevronDown, Star } from "lucide-react";
import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import type { ContactState } from "../components/Contact";
import { Header } from "../components/Header";
import { ReviewCard } from "../components/ReviewCard";
import { reviews } from "../data/reviews";
import { tours } from "../data/tours";
import { plural } from "../lib";

const reviewedTours = tours.filter((tour) => reviews.some((review) => review.tourId === tour.id));

// Sample reviews never count towards the score.
const ratings = reviews.filter((review) => !review.isSample).map((review) => review.rating);
const average = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length;

const ownReview: ContactState = { message: "I have travelled with you and would like to share a review: " };

export function ReviewsPage() {
  // Kept in the address, so a tour can link straight to its own reviews.
  const [params, setParams] = useSearchParams();
  const tour = reviewedTours.find(({ id }) => id === params.get("tour"));
  const visible = tour ? reviews.filter((review) => review.tourId === tour.id) : reviews;

  useEffect(() => {
    document.title = "Reviews | GoAway";
  }, []);

  return (
    <>
      <div className="cover cover-short">
        <img className="cover-image" src="/images/mardi-himal-wide.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>Reviews</h1>
          <p>Stories from the trail, the lakeside and the jungle.</p>
        </div>
      </div>
      <main>
        <section className="section" aria-label="All reviews">
          <div className="review-tools">
            <label className="tour-sort">
              Tour
              <span>
                <select
                  value={tour?.id ?? ""}
                  onChange={({ target }) => setParams(target.value ? { tour: target.value } : {}, { replace: true })}
                >
                  <option value="">All tours</option>
                  {reviewedTours.map(({ id, name }) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronDown aria-hidden />
              </span>
            </label>
            {ratings.length > 0 && (
              <p className="review-score">
                <Star className="star star-on" aria-hidden />
                <strong>{average.toFixed(1)}</strong> out of 5, from {plural(ratings.length, "review")}
              </p>
            )}
            <p role="status">{plural(visible.length, "review")}</p>
          </div>
          <ul className="review-grid">
            {visible.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </ul>
        </section>
        <section className="section">
          <div className="article-cta about-cta">
            <h2>Travelled with us?</h2>
            <p>Tell us how it went. Your story helps the next traveller choose.</p>
            <div>
              <Link className="button" to="/contact" state={ownReview}>
                Share your review
              </Link>
              <Link to="/tours">See all tours</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
