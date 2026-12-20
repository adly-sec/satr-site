import { BrandLogo } from "./BrandLogo";
import { Container } from "./Container";
import { nav } from "@/content/site";

/** Sticky header: wordmark, quiet navigation, WhatsApp-free contact CTA. */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Container>
        <div className="site-header__inner">
          <a className="brand" href="#hero" aria-label={nav.brandAriaLabel}>
            <BrandLogo />
            <span className="brand__sep" aria-hidden="true" />
            <span className="brand__ar">سطر</span>
          </a>

          <nav className="nav" aria-label={nav.ariaLabel}>
            <ul className="nav__links">
              {nav.links.map((link) => (
                <li key={link.href} className={link.desktopOnly ? "nav__item--desktop" : undefined}>
                  <a className="nav__link" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="nav__cta" href={nav.cta.href}>
              <span className="nav__cta-dot" aria-hidden="true" />
              <span>{nav.cta.label}</span>
            </a>
          </nav>
        </div>
      </Container>
    </header>
  );
}
