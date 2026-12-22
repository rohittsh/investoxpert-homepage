# InvestoXpert Homepage

A responsive homepage for InvestoXpert built with **Next.js (App Router)**, **TypeScript**, and plain CSS.

## Setup

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Project structure

```
app/
  layout.tsx       Root layout, fonts, metadata
  page.tsx         Homepage composition (Server Component)
  globals.css      Design tokens, base styles, responsive breakpoints
components/
  Navbar.tsx       Sticky header with mobile menu (Client Component)
  Hero.tsx         Headline, CTAs, portfolio preview card
  Stats.tsx        Key figures band
  Services.tsx     Service cards grid
  WhyChooseUs.tsx  Feature list with visual panel
  Testimonials.tsx Client testimonial cards
  CTA.tsx          Closing call-to-action
  Footer.tsx       Links and legal text
```

## Implementation approach

**Component structure.** The page is split into one component per section, so each part can be read, tested, and changed on its own. `app/page.tsx` only composes them. Content lives in arrays at the top of each file, which keeps the markup easy to scan and makes it simple to swap in CMS or API data later.

**Rendering (SSR and the App Router).** In the App Router, components are Server Components by default. `page.tsx` and every section component render on the server, so the HTML arrives fully formed, which helps first paint and SEO. Only `Navbar.tsx` is marked `"use client"` because it needs `useState` for the mobile menu. Keeping client code small reduces the JavaScript shipped to the browser. Metadata is exported from `layout.tsx` and is picked up by the server-rendered `<head>`.

**Responsiveness.** The layout uses CSS Grid and Flexbox with `clamp()` for fluid typography and spacing. Breakpoints:
- **≤ 1024px (tablet):** 2-column card grids, adjusted footer.
- **≤ 860px:** navigation collapses into a hamburger menu; hero and split sections stack.
- **≤ 640px (mobile):** single-column layout, full-width buttons, reduced section padding.

**Styling.** Colors, radii, and spacing are CSS variables on `:root`, so the design system can be adjusted from one place.

## Notes

- Built from the InvestoXpert Figma file: dark hero with search panel, developer strip, featured projects grid, and consultation banner. Typeface: Poppins; primary color: red.
- Figma blocks automated access, so exact values (hex colors, sizes) were estimated from screenshots. Refine them in `app/globals.css`, where the design tokens live in `:root`.
- Developer names, project cards, and testimonials use placeholder content. Replace the hero photo and developer logos with exported assets from Figma.
