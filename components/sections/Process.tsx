import { Fragment } from "react";
import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { process } from "@/content/site";

/** 3. How we work — five steps from first sit-down to handoff. */
export function Process() {
  return (
    <section id="process" className="section" aria-labelledby="process-heading">
      <Container>
        <Grid>
          <div className="process__aside" data-reveal>
            <div className="process__intro">
              <SectionTag num="02">
                <span>{process.tag}</span>
              </SectionTag>
              <h2 id="process-heading" className="section-title">
                {process.title}
              </h2>
              <div className="process__flow-strip mono ltr" dir="ltr" aria-label={process.flowAriaLabel}>
                {process.flow.map((step, index) => (
                  <Fragment key={step}>
                    {index > 0 ? (
                      <span className="process__flow-arrow" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                    <span>{step}</span>
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Pose 2: mapping a clean workflow before coding */}
            <div className="process__figure" aria-hidden="true">
              <svg className="process__char" viewBox="0 0 218 236" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="84" cy="27" r="20.5" stroke="#FDF9EF" strokeWidth="10" />
                  <path d="M55 44C24 52 17 80 19 110C20 129 35 134 62 134" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="23" y1="120" x2="23" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="10" y1="224" x2="36" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="81" y1="136" x2="134" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="126" y1="224" x2="152" y2="224" stroke="#FDF9EF" strokeWidth="10" />
                  <line x1="60" y1="134" x2="112" y2="134" stroke="#FF700A" strokeWidth="10" />
                  <path d="M40 79C46 104 64 111 86 105L114 92" stroke="#FDF9EF" strokeWidth="10" />
                  <path d="M133 88H164V118H195" stroke="#FF700A" strokeWidth="6.5" />
                  <circle cx="133" cy="88" r="6" fill="#060606" stroke="#FF700A" strokeWidth="5" />
                  <circle cx="164" cy="118" r="6" fill="#060606" stroke="#FF700A" strokeWidth="5" />
                  <circle cx="199" cy="118" r="7" fill="#FF700A" />
                </g>
              </svg>
            </div>
          </div>

          <ol className="process__list">
            {process.steps.map((step, index) => (
              <li key={step.code} className="process__step" data-reveal>
                <span className="process__num">{String(index + 1).padStart(2, "0")}</span>
                <div className="process__body">
                  <span className="process__code ltr" dir="ltr">
                    {step.code}
                  </span>
                  <p className="process__desc">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Grid>
      </Container>
    </section>
  );
}
