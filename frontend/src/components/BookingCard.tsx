import type { FormEvent } from "react";
import { useNavigate } from "react-router";
import { addDays, formatDate, formatPrice, MAX_PERSONS, plural, today } from "../lib";
import type { Tour, TripSearch } from "../types";
import type { ContactState } from "./Contact";
import { Stepper } from "./Stepper";

interface BookingCardProps {
  tour: Tour;
  search: TripSearch;
  onChange: (search: TripSearch) => void;
}

export function BookingCard({ tour, search, onChange }: BookingCardProps) {
  const navigate = useNavigate();
  const { start, persons } = search;
  const lastDay = start && addDays(start, tour.days - 1);

  function request(event: FormEvent) {
    event.preventDefault();
    const state: ContactState = {
      message: `I would like to book the ${tour.name}.${start ? "" : " My dates are flexible."}`,
      tourId: tour.id,
      start,
      persons,
    };
    navigate("/contact", { state });
  }

  return (
    <form className="booking-card" onSubmit={request} aria-label={`Book ${tour.name}`}>
      <p className="booking-price">
        <strong>{formatPrice(tour.price)}</strong> per person
      </p>
      <label>
        Start date
        <input
          type="date"
          min={today()}
          value={start}
          onChange={(event) => {
            const value = event.target.value;
            onChange({ ...search, start: value, end: value && addDays(value, tour.days - 1) });
          }}
        />
      </label>
      <p className="booking-note" role="status">
        {start ? `${plural(tour.days, "day")}, ending ${formatDate(lastDay)}` : "Leave empty if your dates are flexible."}
      </p>
      <Stepper
        label="Persons"
        value={persons}
        max={MAX_PERSONS}
        onChange={(value) => onChange({ ...search, persons: value, rooms: Math.min(search.rooms, value) })}
      />
      <p className="booking-total">
        <span>Total</span>
        <strong>{formatPrice(tour.price * persons)}</strong>
      </p>
      <button type="submit" className="button">
        Request this trip
      </button>
      <p className="booking-note">No payment now. We confirm dates with you first.</p>
    </form>
  );
}
