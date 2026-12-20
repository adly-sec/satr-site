# SATR. / سطر — website

Next.js (App Router) + Tailwind port of the approved single-file design. The visual
output is unchanged: same layout, colours, type scale, spacing, RTL behaviour, reveal
animation and mobile breakpoints.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build the static site

```bash
npm run build        # writes ./out (pure static HTML/CSS/JS)
npx serve out        # preview the built output locally
```

`next.config.mjs` sets `output: "export"`, so there is no server runtime and no database.
On Vercel, import the repo and deploy: the framework preset builds it for free.

## Site URL

Every canonical / Open Graph / Twitter URL comes from one value:

```
NEXT_PUBLIC_SITE_URL=https://satr.eg
```

Copy `.env.example` to `.env.local` for local work, or set it in Vercel →
Project → Settings → Environment Variables. Unset, it falls back to `https://satr.eg`.
The domain is never hardcoded anywhere else.

## Structure

```
app/
  layout.tsx          <html lang="ar" dir="rtl">, fonts, metadata, header + footer
  page.tsx            section order
  globals.css         design system (tokens come from tailwind.config.ts)
  icon.svg            favicon
components/
  Container.tsx       1280px container with the responsive inline padding
  Grid.tsx            the 12-column editorial grid
  SectionTag.tsx      the orange index + rule + label that opens each section
  ScrollReveal.tsx    IntersectionObserver reveal (adds .js-ready / .is-visible)
  BrandLogo.tsx       SATR. wordmark SVG
  SiteHeader.tsx      sticky header + nav
  SiteFooter.tsx
  sections/           Hero, Problem, Process, Work, Projects, Craft, Principles, Contact
content/
  site.ts             every string and both project cards — edit copy here only
lib/
  site-url.ts         the single place the domain is read from
public/               project-eduschedule.jpg, project-miaad.jpg, og.png
```

## Editing copy

All text lives in `content/site.ts`. Layout components read from it and never hardcode
strings, so wording changes never touch markup.

## Design tokens

`tailwind.config.ts` holds the palette (`bg` #060606, `ink` #FDF9EF, `accent` #FF700A and
the `ink-75 / 55 / 24 / 14 / 05` opacities), both font stacks, the container/gutter/
section spacing, the radius, the `calm` easing and the `fast / base / reveal` durations,
plus the four breakpoints the design uses (640 / 768 / 860 / 1024).

`app/globals.css` references those tokens through `theme()` and keeps the component
classes 1:1 with the approved CSS, because several values are fluid `clamp()` rules and
`::after` details that utilities cannot express without changing the rendering.

## Behaviour kept from the original

- Sticky header, mobile nav showing three items, desktop-only items at 860px and up.
- Calm scroll reveal, disabled under `prefers-reduced-motion`.
- Hero CTA scrolls to the form and focuses the first field.
- Copy-email button with the 2 second "اتنسخ ✓" confirmation.
- Short form: inline validation, `aria-invalid`, submit state, then the confirmation
  panel with the submitted summary. Posts JSON to the same FormSubmit endpoint.
- Both project cards link to https://omar-tech1.github.io/EduSchedule/ and
  https://miaad-rouge.vercel.app/ and open in a new tab.
