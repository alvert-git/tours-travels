import type { TripSearch } from "./types";

const DAY_MS = 86_400_000;

function toIso(date: Date): string {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseIso(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(2000, month - 1, day);
  // setFullYear, because the Date constructor reads years 0 to 99 as 1900 to 1999.
  date.setFullYear(year, month - 1, day);
  return date;
}

export function addDays(iso: string, days: number): string {
  const date = parseIso(iso);
  date.setDate(date.getDate() + days);
  return toIso(date);
}

export const today = (): string => toIso(new Date());

/** Length of a stay counting both the first and the last day. */
export function daysCovered(start: string, end: string): number {
  // Rounding absorbs the hour gained or lost across daylight saving changes.
  return Math.round((parseIso(end).getTime() - parseIso(start).getTime()) / DAY_MS) + 1;
}

const rangeFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });

export const formatRange = (start: string, end: string): string =>
  rangeFormat.formatRange(parseIso(start), parseIso(end));

export const formatDate = (iso: string): string =>
  parseIso(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export function formatPrice(amount: number): string {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export const plural = (count: number, word: string): string => `${count} ${word}${count === 1 ? "" : "s"}`;

export function dateError({ start, end }: TripSearch): string {
  if (!start && !end) return "";
  if (!start || !end) return "Choose both a start and an end date.";
  if (start < today()) return "The start date has already passed.";
  if (end < start) return "The end date must be after the start date.";
  return "";
}

export const emptySearch: TripSearch = { tourId: "", start: "", end: "", persons: 2, rooms: 1 };

export const MAX_PERSONS = 12;

const TRIP_PARAMS = ["tour", "start", "end", "persons", "rooms"];

/** Puts a trip search in a page address. Null takes it out again. */
export function writeTrip(params: URLSearchParams, search: TripSearch | null): URLSearchParams {
  const next = new URLSearchParams(params);
  for (const name of TRIP_PARAMS) next.delete(name);
  if (!search) return next;
  if (search.tourId) next.set("tour", search.tourId);
  if (search.start && search.end) {
    next.set("start", search.start);
    next.set("end", search.end);
  }
  next.set("persons", String(search.persons));
  next.set("rooms", String(search.rooms));
  return next;
}

/** The tours page showing the results of a trip search. */
export function tripAddress(search: TripSearch, params = new URLSearchParams()): string {
  // On small screens the search fills the page, so go straight to the results.
  const hash = window.matchMedia("(max-width: 860px)").matches ? "#results" : "";
  return `/tours?${writeTrip(params, search)}${hash}`;
}

/** Reads a trip search back. Addresses can be edited or out of date, so bad values are dropped. */
export function readTrip(params: URLSearchParams): TripSearch | null {
  if (!TRIP_PARAMS.some((name) => params.has(name))) return null;
  const date = (name: string) => {
    const value = params.get(name) ?? "";
    return /^\d{4}-\d{2}-\d{2}$/.test(value) && addDays(value, 0) === value ? value : "";
  };
  const count = (name: string, fallback: number, max: number) => {
    const value = Number(params.get(name));
    return Number.isInteger(value) && value >= 1 ? Math.min(value, max) : Math.min(fallback, max);
  };
  const persons = count("persons", emptySearch.persons, MAX_PERSONS);
  const trip = {
    tourId: params.get("tour") ?? "",
    start: date("start"),
    end: date("end"),
    persons,
    rooms: count("rooms", emptySearch.rooms, persons),
  };
  return dateError(trip) ? { ...trip, start: "", end: "" } : trip;
}
