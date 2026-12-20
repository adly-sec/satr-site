"use client";

import { useEffect } from "react";
import { Container } from "../Container";
import { Grid } from "../Grid";
import { hero, site } from "@/content/site";

/** 1. Hero — statement, two routes in, and the seated R-programmer. */
export function Hero() {
  // The primary CTA scrolls to the form, then hands focus to the first field.
  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    if (!heroCta) return;

    const onClick = () => {
      window.setTimeout(() => {
        const input = document.getElementById("field-name") as HTMLInputElement | null;
        if (input && !input.closest("[hidden]")) input.focus({ preventScroll: true });
      }, 420);
    };

    heroCta.addEventListener("click", onClick);
    return () => heroCta.removeEventListener("click", onClick);
  }, []);

  return (
    <section id="hero" className="section section--hero" aria-labelledby="hero-heading">
      <Container>
        <Grid>
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-rule" aria-hidden="true" />
              <span>{hero.eyebrow}</span>
              <span aria-hidden="true">·</span>
              <span className="mono ltr" dir="ltr">
                {hero.city}
              </span>
            </p>

            <h1 id="hero-heading" className="hero__title">
              {hero.title}
              <span className="hero__title-dot">{hero.titleDot}</span>
            </h1>

            <p className="hero__lead">{hero.lead}</p>

            <div className="hero__actions">
              <a className="btn" href="#contact" id="hero-cta">
                <span>{hero.ctaLabel}</span>
                <span className="btn__arrow" aria-hidden="true">
                  ←
                </span>
              </a>
              <a className="btn btn--outline" href={site.whatsappUrl} target="_blank" rel="noopener">
                <span>{site.whatsappLabel}</span>
              </a>
              <a className="hero__email-link mono ltr" dir="ltr" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </div>
          </div>

          {/* Pose 1: seated R-programmer typing on an orange laptop */}
          <div className="hero__figure" aria-hidden="true">
            <svg className="hero__char" viewBox="0 0 164 236" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g strokeLinecap="round" strokeLinejoin="round">
                <circle cx="99" cy="30" r="20.5" stroke="#FDF9EF" strokeWidth="10" />
                <path d="M68 46C34 49 18 76 19 108C20 128 34 134 56 134" stroke="#FDF9EF" strokeWidth="10" />
                <line x1="23" y1="120" x2="23" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                <line x1="10" y1="224" x2="36" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                <line x1="81" y1="138" x2="134" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                <line x1="126" y1="224" x2="152" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                <path d="M41 80C44 102 58 114 78 114C89 114 96 117 96 125" stroke="#FDF9EF" strokeWidth="10" />
                <line x1="111" y1="71" x2="118" y2="83" stroke="#FDF9EF" strokeWidth="7.5" />
                <line x1="99" y1="90" x2="111" y2="95" stroke="#FDF9EF" strokeWidth="7.5" />
                <path d="M56 134H122L144 88" stroke="#FF700A" strokeWidth="10.5" />
              </g>
            </svg>
            <div className="hero__figure-meta mono ltr" dir="ltr">
              <span>{hero.figureMeta.left}</span>
              <span>{hero.figureMeta.right}</span>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  );
}
