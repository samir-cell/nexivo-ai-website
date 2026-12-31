import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Handles scroll position on navigation:
 * - New page: jumps to the top.
 * - In-page anchor (for example /services/#lead-sales-automation): scrolls to it.
 * - Respects reduced-motion preferences.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hash) {
      const targetId = hash.slice(1);
      const behavior: ScrollBehavior = reduceMotion || firstRender.current ? "auto" : "smooth";
      const timer = window.setTimeout(
        () => {
          const target = document.getElementById(targetId);
          if (target) target.scrollIntoView({ behavior, block: "start" });
        },
        firstRender.current ? 60 : 100,
      );
      firstRender.current = false;
      return () => window.clearTimeout(timer);
    }

    if (!firstRender.current) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
    firstRender.current = false;
    return undefined;
  }, [pathname, hash]);

  return null;
}
