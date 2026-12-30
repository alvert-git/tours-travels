import { ChevronLeft, ChevronRight } from "lucide-react";
import { type FocusEvent, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { reviews } from "../data/reviews";
import { ReviewCard } from "./ReviewCard";

/** How long each review stays still before the list moves on */
const REST_MS = 4000;
const AUTO_SLIDE_MS = 1800;
const ARROW_SLIDE_MS = 600;

const easeInOut = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Reviews() {
  const list = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const direction = useRef<1 | -1>(1);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const everythingFits = atStart && atEnd;

  const updateArrows = useCallback(() => {
    const element = list.current;
    if (!element) return;
    // A pixel of slack, because scroll positions can be fractional.
    setAtStart(element.scrollLeft <= 1);
    setAtEnd(element.scrollLeft + element.clientWidth >= element.scrollWidth - 1);
  }, []);

  const stopSliding = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (list.current) list.current.style.scrollSnapType = "";
  }, []);

  /** Slides by one card. Browsers do not let us slow down their own smooth scrolling. */
  const slide = useCallback(
    (step: 1 | -1, duration: number) => {
      const element = list.current;
      const [first, second] = element?.children ?? [];
      if (!element || !first || !second) return;
      stopSliding();

      const cardWidth = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      const from = element.scrollLeft;
      const furthest = element.scrollWidth - element.clientWidth;
      const to = Math.min(Math.max((Math.round(from / cardWidth) + step) * cardWidth, 0), furthest);
      if (prefersReducedMotion()) {
        element.scrollLeft = to;
        return;
      }

      // Snapping would fight the animation, so it is off until the slide ends.
      element.style.scrollSnapType = "none";
      const startTime = performance.now();
      const draw = (now: number) => {
        const progress = Math.min(Math.max((now - startTime) / duration, 0), 1);
        element.scrollLeft = from + (to - from) * easeInOut(progress);
        if (progress < 1) frame.current = requestAnimationFrame(draw);
        else stopSliding();
      };
      frame.current = requestAnimationFrame(draw);
    },
    [stopSliding],
  );

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  useEffect(() => {
    if (hovered || focused || everythingFits || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      const element = list.current;
      if (!element) return;
      // Turn round at either end instead of rushing back to the first review.
      if (element.scrollLeft <= 1) direction.current = 1;
      else if (element.scrollLeft + element.clientWidth >= element.scrollWidth - 1) direction.current = -1;
      slide(direction.current, AUTO_SLIDE_MS);
    }, REST_MS + AUTO_SLIDE_MS);
    return () => {
      clearInterval(timer);
      stopSliding();
    };
  }, [hovered, focused, everythingFits, slide, stopSliding]);

  function trackFocus(event: FocusEvent) {
    // Only keyboard focus pauses. A clicked arrow keeps focus after the mouse has left.
    setFocused(event.target.matches(":focus-visible"));
  }

  return (
    <section className="section" id="reviews" aria-labelledby="reviews-title">
      <div className="section-head">
        <h2 id="reviews-title">What people think about us</h2>
        <p>Stories from the trail, the lakeside and the jungle.</p>
      </div>
      <div
        className="review-slider"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={trackFocus}
        onBlur={() => setFocused(false)}
      >
        <ul
          ref={list}
          className="review-list"
          onScroll={updateArrows}
          onPointerDown={stopSliding}
          onWheel={stopSliding}
          tabIndex={everythingFits ? undefined : 0}
          aria-label="Reviews"
        >
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </ul>
        {!everythingFits && (
          <>
            <button
              type="button"
              className="round-button review-previous"
              aria-label="Previous review"
              disabled={atStart}
              onClick={() => slide(-1, ARROW_SLIDE_MS)}
            >
              <ChevronLeft aria-hidden />
            </button>
            <button
              type="button"
              className="round-button review-next"
              aria-label="Next review"
              disabled={atEnd}
              onClick={() => slide(1, ARROW_SLIDE_MS)}
            >
              <ChevronRight aria-hidden />
            </button>
          </>
        )}
      </div>
      <Link className="button section-more" to="/reviews">
        View all reviews
      </Link>
    </section>
  );
}
