import { useEffect, useState } from "react";
import { Link } from "react-router";

interface ContentsProps {
  items: { id: string; title: string }[];
}

/** Pixels from the top of the window. A section counts as being read once it rises above this. */
const READING_LINE = 100;

/** Links to each part of a page, marking the one being read. */
export function Contents({ items }: ContentsProps) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    function update() {
      const passed = items.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= READING_LINE);
      setCurrent(passed.at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav className="contents" aria-labelledby="contents-title">
      <h2 id="contents-title">In this post</h2>
      <ol>
        {items.map(({ id, title }) => (
          <li key={id}>
            <Link to={`#${id}`} replace aria-current={id === current ? "location" : undefined}>
              {title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
