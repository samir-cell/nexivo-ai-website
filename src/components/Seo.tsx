import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyHead, getHeadData } from "../lib/seo";

/**
 * Keeps title, meta tags, canonical and structured data in sync after
 * client-side navigation. Initial page loads get the same tags from
 * the prerender step, so search engines see them without JavaScript.
 */
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    applyHead(getHeadData(pathname));
  }, [pathname]);

  return null;
}
