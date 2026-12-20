import { BrandLogo } from "./BrandLogo";
import { Container } from "./Container";
import { footer, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="#hero" aria-label={footer.brandAriaLabel}>
              <BrandLogo />
              <span className="brand__sep" aria-hidden="true" />
              <span className="brand__ar">سطر</span>
            </a>
            <p className="footer__tagline">{footer.tagline}</p>
          </div>

          <ul className="footer__links" aria-label={footer.linksAriaLabel}>
            {footer.links.map((link) => (
              <li key={link.href}>
                <a className="footer__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a className="footer__link mono ltr" dir="ltr" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="footer__bottom">
          <span className="mono ltr" dir="ltr">
            {footer.copyright}
          </span>
          <span>{footer.location}</span>
        </div>
      </Container>
    </footer>
  );
}
