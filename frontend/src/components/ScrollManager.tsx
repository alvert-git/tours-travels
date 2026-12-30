import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

/** Scrolls to the #section in the address, or to the top of a newly opened page. */
export function ScrollManager() {
  const { pathname, search, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);
  const previousSearch = useRef(search);

  useLayoutEffect(() => {
    const firstLoad = previousPath.current === null;
    const samePage = previousPath.current === pathname;
    const filtersChanged = samePage && previousSearch.current !== search;
    previousPath.current = pathname;
    previousSearch.current = search;

    // Back and forward keep the position the browser remembers.
    if (navigationType === "POP" && !(firstLoad && hash)) return;

    // Changing a filter should not move the page.
    if (filtersChanged && navigationType === "REPLACE" && !hash) return;

    const behavior = samePage ? "auto" : "instant";
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, search, hash, key, navigationType]);

  return null;
}
