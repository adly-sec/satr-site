import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { projects } from "@/content/site";

/** 4b. Our work — live portfolio proof. Links open in a new tab. */
export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <Container>
        <Grid>
          <div className="projects__header" data-reveal>
            <SectionTag num="04">
              <span>{projects.tag}</span>
            </SectionTag>
            <h2 id="projects-heading" className="section-title">
              {projects.title}
            </h2>
          </div>

          <div className="projects__grid">
            {projects.items.map((project) => (
              <a
                key={project.href}
                className="project-card"
                href={project.href}
                target="_blank"
                rel="noopener"
                data-reveal
              >
                <div className="project-card__shot">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                  />
                </div>
                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="ltr" dir="ltr">
                      {project.meta}
                    </span>
                    <span className="project-card__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__desc">{project.desc}</p>
                  <span className="project-card__link">{project.linkLabel}</span>
                </div>
              </a>
            ))}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
