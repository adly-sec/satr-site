import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { problem } from "@/content/site";

/** 2. The problem — three lines about the loop and the lost time. */
export function Problem() {
  return (
    <section id="problem" className="section" aria-labelledby="problem-heading">
      <Container>
        <Grid>
          <div className="problem__aside" data-reveal>
            <SectionTag num="01">
              <span id="problem-heading">{problem.tag}</span>
            </SectionTag>
          </div>

          <ol className="problem__list">
            {problem.items.map((line, index) => (
              <li key={line} className="problem__item" data-reveal>
                <span className="problem__index">{String(index + 1).padStart(2, "0")}</span>
                <p className="problem__line">{line}</p>
              </li>
            ))}
          </ol>
        </Grid>
      </Container>
    </section>
  );
}
