import { ChevronDown, Search } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Header } from "../components/Header";
import { SearchBar, type SearchBarProps } from "../components/SearchBar";
import { TourCard } from "../components/TourCard";
import { tours } from "../data/tours";
import { daysCovered, formatRange, plural, readTrip, tripAddress, writeTrip } from "../lib";
import type { Tour, TripSearch } from "../types";

const DIFFICULTIES: Tour["difficulty"][] = ["Easy", "Moderate", "Challenging"];

const SORTS: Record<string, { label: string; compare: (a: Tour, b: Tour) => number }> = {
  price: { label: "Lowest price", compare: (a, b) => a.price - b.price },
  shortest: { label: "Shortest first", compare: (a, b) => a.days - b.days },
  longest: { label: "Longest first", compare: (a, b) => b.days - a.days },
};

/** True when every word typed appears somewhere in the tour's details. */
function matches(tour: Tour, query: string): boolean {
  const text = [tour.name, tour.region, tour.summary, ...tour.highlights, ...tour.itinerary.map((step) => step.title)]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function describe(trip: TripSearch, tour?: Tour): string {
  const dates = trip.start ? formatRange(trip.start, trip.end) : "Flexible dates";
  return `${tour?.name ?? "Anywhere in Nepal"}, ${dates}, ${plural(trip.persons, "person")}, ${plural(trip.rooms, "room")}`;
}

export function ToursPage({ search, onChange }: Omit<SearchBarProps, "onSearch">) {
  const navigate = useNavigate();
  // Kept in the address, so a filtered list survives Back and can be shared.
  const [params, setParams] = useSearchParams();
  const difficulty = DIFFICULTIES.find((level) => level === params.get("difficulty"));
  const sort = params.get("sort") ?? "";
  const query = params.get("q")?.trim() ?? "";
  const [text, setText] = useState(query);
  const trip = readTrip(params);
  const tripTour = tours.find((tour) => tour.id === trip?.tourId);
  const daysAvailable = trip?.start ? daysCovered(trip.start, trip.end) : Infinity;

  useEffect(() => {
    document.title = "All tours | GoAway";
  }, []);

  // The Tours link in the navbar clears the filters, so the box has to follow.
  useEffect(() => setText(query), [query]);

  // Keeps the search bar showing the same trip as the list below it.
  const tripKey = JSON.stringify(trip);
  const hadTrip = useRef(false);
  useEffect(() => {
    if (trip) onChange({ ...trip, tourId: tripTour?.id ?? "" });
    else onChange({ ...search, tourId: "", ...(hadTrip.current && { start: "", end: "" }) });
    hadTrip.current = trip !== null;
  }, [tripKey]);

  function searchTrips() {
    // A new trip search starts from the full list, but keeps the chosen order.
    const kept = new URLSearchParams(sort ? { sort } : {});
    navigate(tripAddress(search, kept), { replace: true });
  }

  function setParam(name: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true });
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    setParam("q", text.trim());
  }

  function changeText(value: string) {
    setText(value);
    // Emptying the box brings the full list back without pressing Search.
    if (!value) setParam("q", "");
  }

  function reset() {
    setText("");
    setParams({}, { replace: true });
  }

  const visible = tours.filter(
    (tour) =>
      // A tour picked by name always shows, even when it needs more days than were chosen.
      (tripTour ? tour === tripTour : tour.days <= daysAvailable) &&
      (!difficulty || tour.difficulty === difficulty) &&
      (!query || matches(tour, query)),
  );
  if (Object.hasOwn(SORTS, sort)) visible.sort(SORTS[sort].compare);

  return (
    <>
      <div className="cover cover-short">
        <img className="cover-image" src="/images/ama-dablam.jpg" alt="" />
        <Header />
        <div className="cover-copy">
          <h1>All tours</h1>
          <p>Every trip we run in Nepal, from a weekend to two weeks.</p>
          <SearchBar search={search} onChange={onChange} onSearch={searchTrips} />
        </div>
      </div>
      <main className="section" id="results">
        <div className="tour-tools">
          <form className="tour-search" role="search" onSubmit={submitSearch}>
            <Search aria-hidden />
            <input
              type="search"
              aria-label="Search tours"
              placeholder="Place or activity"
              value={text}
              onChange={(event) => changeText(event.target.value)}
            />
            <button type="submit" className="button">
              Search
            </button>
          </form>
          <label className="tour-sort">
            Sort by
            <span>
              <select value={Object.hasOwn(SORTS, sort) ? sort : ""} onChange={(event) => setParam("sort", event.target.value)}>
                <option value="">Recommended</option>
                {Object.entries(SORTS).map(([key, { label }]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
              <ChevronDown aria-hidden />
            </span>
          </label>
          <div className="chips" role="group" aria-label="Filter by difficulty">
            <button type="button" aria-pressed={!difficulty} onClick={() => setParam("difficulty", "")}>
              All
            </button>
            {DIFFICULTIES.map((level) => (
              <button key={level} type="button" aria-pressed={level === difficulty} onClick={() => setParam("difficulty", level)}>
                {level}
              </button>
            ))}
          </div>
          <p role="status">
            {plural(visible.length, "tour")}
            {query && ` for “${query}”`}
          </p>
        </div>
        {trip && (
          <div className="trip-summary">
            <p>{describe(trip, tripTour)}</p>
            <button type="button" className="text-button" onClick={() => setParams(writeTrip(params, null), { replace: true })}>
              Clear search
            </button>
          </div>
        )}
        {visible.length === 0 && (
          <div className="no-tours">
            <p className="empty">{tours.every((tour) => tour.days > daysAvailable) && !tripTour
                ? "Our shortest tour takes two days. Add a day to your dates to see what fits."
                : "No tours match. Try other dates, another word or another difficulty."}</p>
            <button type="button" className="button" onClick={reset}>
              Show all tours
            </button>
          </div>
        )}
        <ul className={trip && visible.length === 1 ? "cards cards-single" : "cards"}>
          {visible.map((tour) => (
            <TourCard key={tour.id} tour={tour} persons={trip?.persons} daysAvailable={daysAvailable} />
          ))}
        </ul>
      </main>
    </>
  );
}
