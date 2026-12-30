import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { tours } from "../data/tours";
import { formatPrice, plural } from "../lib";

const popular = tours.filter((tour) => tour.popular);

// The strip slides by half its width and restarts. Each half repeats the tours
// so that it stays wider than very large screens.
const COPIES = [0, 1, 2, 3];

export function PopularTours() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="popular" id="popular" aria-labelledby="popular-title">
      <div className="popular-head">
        <div className="popular-title">
          <h2 id="popular-title">Popular tours</h2>
          <p>Mountains, lakes, temples and jungle. Start with one of these.</p>
        </div>
        <button
          type="button"
          className="round-button"
          aria-label={paused ? "Play moving tours" : "Pause moving tours"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </button>
      </div>
      <div className="marquee">
        <div className={paused ? "marquee-track marquee-paused" : "marquee-track"}>
          {COPIES.map((copy) => (
            // Only the first copy is real content. The rest are there for looks.
            <ul key={copy} aria-hidden={copy > 0}>
              {popular.map((tour) => (
                <li key={tour.id}>
                  <Link className="popular-card" to={`/tours/${tour.id}`} tabIndex={copy > 0 ? -1 : undefined}>
                    <img src={tour.image} alt="" style={{ objectPosition: tour.imageFocus }} />
                    <span className="popular-name">{tour.name}</span>
                    <span>
                      {plural(tour.days, "day")}, from {formatPrice(tour.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
