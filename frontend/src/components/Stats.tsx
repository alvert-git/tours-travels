import { useEffect, useRef, useState } from "react";
import { stats } from "../data/stats";

const COUNT_MS = 2000;

/** Fast at first, then settling gently on the final number */
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/** Company numbers that count up from zero the first time they come into view. */
export function Stats() {
  const list = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!list.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const startTime = performance.now();
        const draw = (now: number) => {
          const elapsed = Math.min(Math.max((now - startTime) / COUNT_MS, 0), 1);
          setProgress(easeOut(elapsed));
          if (elapsed < 1) frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
      },
      { threshold: 0.3 },
    );
    observer.observe(list.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ul className="stats" ref={list} aria-label="Our company in numbers">
      {stats.map(({ icon: Icon, value, suffix = "", label }) => (
        <li key={label}>
          <span className="stat-icon">
            <Icon aria-hidden />
          </span>
          {/* Screen readers get the final number, not every step of the count */}
          <strong aria-hidden>
            {Math.round(value * progress).toLocaleString("en-US")}
            {suffix}
          </strong>
          <span className="visually-hidden">
            {value.toLocaleString("en-US")}
            {suffix}{" "}
          </span>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}
