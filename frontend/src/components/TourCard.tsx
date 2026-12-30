import { Link } from "react-router";
import { formatPrice, plural } from "../lib";
import type { Tour } from "../types";

interface TourCardProps {
  tour: Tour;
  persons?: number;
  daysAvailable?: number;
}

export function TourCard({ tour, persons = 1, daysAvailable = Infinity }: TourCardProps) {
  return (
    <li className="card">
      <img src={tour.image} alt={tour.imageAlt} style={{ objectPosition: tour.imageFocus }} loading="lazy" />
      <div className="card-body">
        <h3>
          <Link to={`/tours/${tour.id}`}>{tour.name}</Link>
        </h3>
        <p className="card-meta">
          {tour.region}, {plural(tour.days, "day")}
        </p>
        <p>{tour.summary}</p>
        {tour.days > daysAvailable && (
          <p className="card-warning">
            This tour takes {tour.days} days. Your dates cover {daysAvailable}.
          </p>
        )}
        <div className="card-foot">
          <p>
            <strong>{formatPrice(tour.price * persons)}</strong> {persons > 1 ? `for ${persons} people` : "per person"}
          </p>
          <span className="card-more" aria-hidden>
            View tour
          </span>
        </div>
      </div>
    </li>
  );
}
