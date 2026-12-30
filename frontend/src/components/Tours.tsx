import { Link } from "react-router";
import { tours } from "../data/tours";
import { TourCard } from "./TourCard";

/** The rest are on the tours page. */
const HOME_LIMIT = 6;

export function Tours() {
  return (
    <section className="section" id="tours" aria-labelledby="tours-title">
      <div className="section-head">
        <h2 id="tours-title">Tours across Nepal</h2>
        <p>From two quiet days in the hills to two weeks under Everest.</p>
      </div>
      <ul className="cards">
        {tours.slice(0, HOME_LIMIT).map((tour) => (
          <TourCard key={tour.id} tour={tour} />
        ))}
      </ul>
      <Link className="button section-more" to="/tours">
        View all tours
      </Link>
    </section>
  );
}
