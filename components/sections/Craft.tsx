import { Container } from "../Container";
import { Grid } from "../Grid";
import { craft } from "@/content/site";

/** 5. Character block — the seated R-programmer drawing one clean orange line. */
export function Craft() {
  return (
    <section id="craft" className="section section--character" aria-label={craft.ariaLabel}>
      <Container>
        <Grid>
          <div className="character-stage">
            <div className="character-stage__art" data-reveal>
              <svg
                className="character-stage__svg"
                viewBox="0 0 256 236"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={craft.svgAriaLabel}
              >
                <g strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="80" cy="28" r="20.5" stroke="#FDF9EF" strokeWidth="10" />
                  <path d="M52 46C24 54 18 82 19 111C20 129 35 134 64 134" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="23" y1="120" x2="23" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="10" y1="224" x2="36" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="81" y1="136" x2="134" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="126" y1="224" x2="152" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <path d="M42 82C47 104 62 117 85 118H116" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="62" y1="134" x2="214" y2="134" stroke="#FF700A" strokeWidth="10.5" />
                  <circle cx="238" cy="134" r="8" fill="#FF700A" />
                </g>
              </svg>
            </div>

            <div className="character-stage__copy" data-reveal>
              <span className="character-stage__rule" aria-hidden="true" />
              <p className="character-stage__line">{craft.line}</p>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  );
}
