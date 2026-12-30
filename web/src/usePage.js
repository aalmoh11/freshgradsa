import { useEffect } from "react";

const site = "https://freshgradsa.com";

function set(selector, attribute, value) {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

// Gives each page its own title, description and address for search engines and shared links.
export function usePage(title, description, path) {
  useEffect(() => {
    const full = path === "/" ? title : `${title} | خريج`;
    document.title = full;
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", full);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", site + path);
    set('link[rel="canonical"]', "href", site + path);
  }, [title, description, path]);
}
