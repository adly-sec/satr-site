"use client";

import { useEffect } from "react";

/**
 * Calm scroll reveal. Adds .js-ready to <html> (which is what activates the
 * fade-up transition in globals.css) and observes every [data-reveal] element.
 * With reduced motion, or without IntersectionObserver, everything is shown
 * immediately instead.
 */
export function ScrollReveal() {
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("js-ready");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealEls.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js-ready");
    };
  }, []);

  return null;
}
