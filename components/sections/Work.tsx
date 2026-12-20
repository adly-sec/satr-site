import { Container } from "../Container";
import { Grid } from "../Grid";
import { SectionTag } from "../SectionTag";
import { work } from "@/content/site";

const icons = [
  // Websites
  <>
    <rect x="3" y="5" width="26" height="22" stroke="#FDF9EF" strokeWidth="1.75" />
    <line x1="3" y1="11" x2="29" y2="11" stroke="#FDF9EF" strokeWidth="1.5" />
    <line x1="8" y1="17" x2="20" y2="17" stroke="#FF700A" strokeWidth="1.75" />
    <line x1="8" y1="21.5" x2="24" y2="21.5" stroke="#FDF9EF" strokeWidth="1.5" />
  </>,
  // Portals
  <>
    <rect x="3" y="5" width="26" height="22" stroke="#FDF9EF" strokeWidth="1.75" />
    <line x1="12" y1="5" x2="12" y2="27" stroke="#FDF9EF" strokeWidth="1.5" />
    <circle cx="17" cy="13" r="1.75" fill="#FF700A" />
    <line x1="21" y1="13" x2="25" y2="13" stroke="#FDF9EF" strokeWidth="1.5" />
    <line x1="16" y1="19" x2="25" y2="19" stroke="#FDF9EF" strokeWidth="1.5" />
  </>,
  // Internal tools
  <>
    <rect x="4" y="6" width="9" height="8" stroke="#FDF9EF" strokeWidth="1.75" />
    <rect x="19" y="18" width="9" height="8" stroke="#FDF9EF" strokeWidth="1.75" />
    <path d="M13 10H23.5V18" stroke="#FF700A" strokeWidth="1.75" />
    <path d="M8.5 14V22H19" stroke="#FDF9EF" strokeWidth="1.5" />
  </>,
];

/** 4. What we build — websites, portals, internal tools. */
export function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <Container>
        <Grid>
          <div className="work__header" data-reveal>
            <SectionTag num="03">
              <span>{work.tag}</span>
            </SectionTag>
            <h2 id="work-heading" className="section-title">
              {work.title}
            </h2>
          </div>

          <div className="work__cards">
            {work.cards.map((card, index) => (
              <article key={card.num} className="work-card" data-reveal>
                <div>
                  <div className="work-card__top">
                    <div className="work-card__meta">
                      <span className="work-card__num">{card.num}</span>
                      <span className="ltr" dir="ltr">
                        {card.tag}
                      </span>
                    </div>
                    <svg className="work-card__icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      {icons[index]}
                    </svg>
                  </div>
                  <h3 className="work-card__title">{card.title}</h3>
                  <p className="work-card__desc">{card.desc}</p>
                </div>
                <div className="work-card__foot">{card.foot}</div>
              </article>
            ))}
          </div>
        </Grid>
      </Container>
    </section>
  );
}
