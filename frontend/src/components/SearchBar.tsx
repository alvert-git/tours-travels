import { CalendarDays, Check, MapPin, UserRound } from "lucide-react";
import { type FormEvent, useState } from "react";
import { tours } from "../data/tours";
import { addDays, dateError, formatRange, MAX_PERSONS, plural, today } from "../lib";
import type { TripSearch } from "../types";
import { SearchField } from "./SearchField";
import { Stepper } from "./Stepper";

export interface SearchBarProps {
  search: TripSearch;
  onChange: (search: TripSearch) => void;
  onSearch: () => void;
}

type FieldName = "place" | "dates" | "guests";

const DEFAULT_TRIP_DAYS = 7;

export function SearchBar({ search, onChange, onSearch }: SearchBarProps) {
  const [openField, setOpenField] = useState<FieldName | null>(null);
  const selected = tours.find((tour) => tour.id === search.tourId);
  const error = dateError(search);

  const fieldState = (name: FieldName) => ({
    open: openField === name,
    onOpenChange: (open: boolean) => setOpenField(open ? name : null),
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    if (error) {
      setOpenField("dates");
      return;
    }
    setOpenField(null);
    onSearch();
  }

  function choosePlace(tourId: string) {
    onChange({ ...search, tourId });
    setOpenField(null);
    document.getElementById("place-trigger")?.focus();
  }

  function changeStart(start: string) {
    if (!start) {
      onChange({ ...search, start: "", end: "" });
      return;
    }
    const end = search.end > start ? search.end : addDays(start, (selected?.days ?? DEFAULT_TRIP_DAYS) - 1);
    onChange({ ...search, start, end });
  }

  return (
    <form className="search" onSubmit={submit} aria-label="Find a tour">
      <SearchField id="place" icon={MapPin} label="Destination" value={selected?.name ?? "Where to next"} {...fieldState("place")}>
        {[{ id: "", name: "Anywhere in Nepal", region: "Show every tour" }, ...tours].map((option) => (
          <button
            key={option.id}
            type="button"
            className="place-option"
            aria-pressed={option.id === search.tourId}
            onClick={() => choosePlace(option.id)}
          >
            <span>
              {option.name}
              <small>{option.region}</small>
            </span>
            {option.id === search.tourId && <Check aria-hidden />}
          </button>
        ))}
      </SearchField>

      <SearchField
        id="dates"
        icon={CalendarDays}
        label="Dates"
        value={search.start && search.end ? formatRange(search.start, search.end) : "Pick your dates"}
        {...fieldState("dates")}
      >
        <div className="date-inputs">
          <label>
            Start
            <input type="date" min={today()} value={search.start} onChange={(event) => changeStart(event.target.value)} />
          </label>
          <label>
            End
            <input
              type="date"
              min={search.start || today()}
              value={search.end}
              onChange={(event) => onChange({ ...search, end: event.target.value })}
            />
          </label>
        </div>
        <p className={error ? "panel-note panel-error" : "panel-note"} role="status">
          {error || "Leave empty if your dates are flexible."}
        </p>
      </SearchField>

      <SearchField
        id="guests"
        icon={UserRound}
        label="Travellers"
        value={`${plural(search.persons, "Person")}, ${plural(search.rooms, "Room")}`}
        {...fieldState("guests")}
      >
        <Stepper
          label="Persons"
          value={search.persons}
          max={MAX_PERSONS}
          onChange={(persons) => onChange({ ...search, persons, rooms: Math.min(search.rooms, persons) })}
        />
        <Stepper label="Rooms" value={search.rooms} max={search.persons} onChange={(rooms) => onChange({ ...search, rooms })} />
      </SearchField>

      <button type="submit" className="search-submit">
        Find my trip
      </button>
    </form>
  );
}
