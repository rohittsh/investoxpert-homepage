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
  Hero.tsx         Headline and property search panel
  Developers.tsx   Trusted developer strip
  FeaturedProjects.tsx  Featured property cards
  Testimonials.tsx Client testimonial cards
  CTA.tsx          Closing call-to-action
  Footer.tsx       Links and legal text
```

## Implementation approach

**Component structure.** The page is split into one component per section, so each part can be read, tested, and changed on its own. `app/page.tsx` only composes them. Content lives in arrays at the top of each file, which keeps the markup easy to scan and makes it simple to swap in CMS or API data later.

**Rendering and the App Router.** This project uses the Next.js App Router. Components such as `page.tsx`, `Hero.tsx`, and `Footer.tsx` are Server Components by default, so Next.js renders their initial HTML on the server at build or request time. Because no dynamic data or request-specific logic is used, the homepage is statically prerendered during `next build`. Only `Navbar.tsx` is a Client Component because it uses `useState` for the mobile menu. Keeping client-side code limited reduces the JavaScript sent to the browser.

**Responsiveness.** The layout uses CSS Grid and Flexbox with `clamp()` for fluid typography and spacing. Breakpoints:
- **≤ 1024px (tablet):** 2-column card grids, adjusted footer.
- **≤ 860px:** navigation collapses into a hamburger menu; hero and split sections stack.
- **≤ 640px (mobile):** single-column layout, full-width buttons, reduced section padding.

**Styling.** Colors, radii, and spacing are CSS variables on `:root`, so the design system can be adjusted from one place.

## Notes

- Built from the InvestoXpert Figma file: dark hero with search panel, developer strip, featured projects grid, and consultation banner. Typeface: Poppins; primary color: red.
- Figma blocks automated access, so exact values (hex colors, sizes) were estimated from screenshots. Refine them in `app/globals.css`, where the design tokens live in `:root`.
- Developer names, project cards, and testimonials use placeholder content. Replace the hero photo and developer logos with exported assets from Figma.
