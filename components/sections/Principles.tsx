import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { principles } from "@/content/site";

/** 6. How we operate — start with the question, not the code. */
export function Principles() {
  return (
    <section id="principles" className="section" aria-labelledby="principles-heading">
      <Container>
        <Grid>
          <div className="operate__aside" data-reveal>
            <SectionTag num="05">
              <span>{principles.tag}</span>
            </SectionTag>
            <h2 id="principles-heading" className="section-title">
              {principles.title}
            </h2>
          </div>

          <div className="operate__lines">
            {principles.lines.map((line) => (
              <p key={line} className="operate__line" data-reveal>
                {line}
              </p>
            ))}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
