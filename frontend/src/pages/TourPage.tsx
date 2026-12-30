import { ArrowLeft, Check, X } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { BookingCard } from "../components/BookingCard";
import { Header } from "../components/Header";
import { TourCard } from "../components/TourCard";
import { tours } from "../data/tours";
import { plural } from "../lib";
import type { TripSearch } from "../types";
import { NotFoundPage } from "./NotFoundPage";

interface TourPageProps {
  search: TripSearch;
  onChange: (search: TripSearch) => void;
}

const RELATED_COUNT = 3;

export function TourPage({ search, onChange }: TourPageProps) {
  const { tourId } = useParams();
  const index = tours.findIndex(({ id }) => id === tourId);
  const tour = tours[index];

  useEffect(() => {
    if (tour) document.title = `${tour.name} | GoAway`;
  }, [tour]);

  if (!tour) return <NotFoundPage />;

  const facts = [
    ["Duration", plural(tour.days, "day")],
    ["Difficulty", tour.difficulty],
    ["Highest point", `${tour.maxAltitude.toLocaleString("en-US")} m`],
    ["Best season", tour.season],
  ];
  // The tours that follow this one in the list, wrapping round at the end.
  const related = [...tours.slice(index + 1), ...tours.slice(0, index)].slice(0, RELATED_COUNT);

  return (
    <>
      <div className="cover">
        <img className="cover-image" src={tour.cover} alt={tour.imageAlt} />
        <Header />
        <div className="cover-copy">
          <Link className="back-link" to="/tours">
            <ArrowLeft aria-hidden /> All tours
          </Link>
          <h1>{tour.name}</h1>
          <p>{tour.region}</p>
        </div>
      </div>
      <main>
        <dl className="facts">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="tour-layout">
          <div className="tour-content">
            <section aria-label="Overview">
              <p className="lead">{tour.overview}</p>
            </section>
            <section>
              <h2>Highlights</h2>
              <ul className="highlights">
                {tour.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Day by day</h2>
              <ol className="itinerary">
                {tour.itinerary.map((step) => (
                  <li key={step.day}>
                    <span className="itinerary-day">Day {step.day}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
            <section>
              <h2>What the price covers</h2>
              <div className="covers">
                <div>
                  <h3>Included</h3>
                  <ul>
                    {tour.included.map((item) => (
                      <li key={item}>
                        <Check aria-hidden /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Not included</h3>
                  <ul>
                    {tour.notIncluded.map((item) => (
                      <li key={item}>
                        <X aria-hidden /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>
          <aside>
            <BookingCard tour={tour} search={search} onChange={onChange} />
          </aside>
        </div>
        <section className="section related" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title">More ways to see Nepal</h2>
          </div>
          <ul className="cards">
            {related.map((other) => (
              <TourCard key={other.id} tour={other} />
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
