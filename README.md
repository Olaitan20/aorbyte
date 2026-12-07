# Aorbyte Technologies — Website

Corporate website for Aorbyte Technologies, a Lagos-based NFC/RFID technology infrastructure company.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React. No other runtime dependencies.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript only
```

Node 20.9+ is required.

### Environment variables (optional)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and robots. Defaults to `https://aorbyte.vercel.app`. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | When set, "Contact Us" and "Talk to Our Team" become `mailto:` links. Otherwise they scroll to the contact section. |

## Structure

```
app/
  layout.tsx        Fonts (Geist), SEO metadata, JSON-LD, no-flash theme script
  page.tsx          Composes the homepage sections
  globals.css       Theme tokens (light + dark), brand palette, base styles
  sitemap.ts, robots.ts, icon.svg, not-found.tsx
components/
  Navbar.tsx        Floating glass nav (client): scroll states, dark-section detection, mobile menu
  ThemeToggle.tsx   Dark / light switch, saved to localStorage
  Logo.tsx          Mark + wordmark (swap in the official logo here)
  Providers.tsx     MotionConfig — honours prefers-reduced-motion everywhere
  motion/           Reveal (fade-up on scroll), RevealText (masked word stagger)
  ui/               Container, ButtonLink, Eyebrow, StatusBadge, NfcCard parts
  sections/         Hero, Intro, Capabilities, Infrastructure (+ animated diagram),
                    Ecosystem, AbioInAction, Industries, Vision, FinalCTA, Footer
lib/
  content.ts        All copy and product data in one place
  site.ts           Site name, URL, location, socials, contact email
```

Sections are server components; only the parts that need interactivity or scroll-linked
animation are client components (`Navbar`, `ThemeToggle`, `HeroVisual`, `InfrastructureDiagram`,
`AbioInAction`, `Vision`, and the motion wrappers).

## Theming

- Colours are CSS variables defined on `:root` (light) and `.dark` (dark) in `globals.css`, exposed to
  Tailwind as `bg-bg`, `bg-alt`, `bg-surface`, `text-fg`, `text-muted`, `border-line`, etc.
- Brand colours are fixed utilities: `brand` (#E32636), `sun` (#F5D547), `ink` (#080808), `charcoal`, `offwhite`, `grey`.
- The first visit follows the visitor's system preference (falling back to dark); the toggle then remembers their choice.
- The Vision section is always dark (`dark` class on the section). Sections marked `data-nav-dark` make the
  floating nav switch to dark glass while it passes over them.
- Yellow fails contrast as text on white, so in light mode yellow text tokens use a deep gold (`text-gold-text`).

## Before launch — please fill in

- [ ] **Logo:** replace the placeholder mark in `components/Logo.tsx` and `app/icon.svg` with the official files.
- [ ] **Contact:** set `NEXT_PUBLIC_CONTACT_EMAIL`, or wire the contact CTAs to a form/booking page.
- [ ] **Social links:** add *verified* accounts only, in `lib/site.ts → socials` (the footer hides the list while it's empty).
- [ ] **Product statuses** in `lib/content.ts`: Abio.site *Live*, Astore and Aedu *Available*, Awallet *In development*,
      SekuredRealEstate *Coming soon*. Correct any that are wrong.
- [ ] **Open Graph image:** add `app/opengraph-image.png` (1200×630) for link previews.
- [ ] **Product photography (optional):** the hero, Abio and phone visuals are pure CSS. If you shoot real product
      photos, drop them in `public/` and render them with `next/image`.
