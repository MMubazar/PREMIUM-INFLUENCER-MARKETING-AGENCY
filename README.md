# Hearsay — influencer marketing agency site

A production-quality, **frontend-only** agency site: Next.js App Router, TypeScript (strict),
Tailwind v4, GSAP + ScrollTrigger, Lenis, Motion, and a small React Three Fiber field in the hero.

There is no backend, database, CMS or auth anywhere in this project — by design. Every
interaction, including the contact form, resolves on the client.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 42 static pages
npm start
```

---

## Art direction

| Token | Value | Role |
|---|---|---|
| `--ink` | `#000000` | page black, the broadcast surface |
| `--bone` | `#edeae3` | warm off-white, the paper surface |
| `--grey` | `#7a7a80` | quiet text |
| `--signal` | `#ff1f5a` | the single accent — live data, active state, cursor |
| `--panel` | `#101012` | raised black |

**Type is one family in two widths.** Archivo carries everything: `font-stretch: 118%` at
weight 800 for display mass, normal width for body. Instrument Serif italic appears only on
statement lines (the manifesto, pull quotes, testimonials) — never as decoration.

**Everything lives in `src/app/globals.css`.** Change those five hex values and the whole site
re-skins, generated artwork included.

### Generated imagery

There are no stock photographs in this project, deliberately. The creators, campaigns and team
are fictional, and dressing invented people in real faces would misrepresent them. Instead two
components draw deterministic artwork from a seed:

- **`Portrait`** — flash-lit silhouettes with a chromatic rim. Head, hair, build, crop, jewellery
  and tilt are all seeded, so the roster varies in silhouette as well as colour.
- **`Plate`** — photograms: a near-black field, one hue, hard-edged geometry, a halftone screen
  and grain.

`src/lib/palette.ts` snaps every hue in the content files onto six allowed stops, so thirty
generated images still read as one art direction. Retune that file to change the whole library.

**To use real assets instead**, pass `src` (image) or `video` to either component and it steps
aside completely — no layout changes. `Creator.image`, `Campaign.image` and `Campaign.video`
already exist on the data types for exactly this.

---

## Replacing the demo content

All copy and data is separated from the components:

| File | Holds |
|---|---|
| `src/data/site.ts` | agency name, tagline, contact, navigation, socials, placeholder brands |
| `src/data/creators.ts` | the roster (18) |
| `src/data/campaigns.ts` | portfolio and full case-study bodies (8) |
| `src/data/services.ts` | services (8) |
| `src/data/process.ts` | the six-stage process |
| `src/data/results.ts` | headline statistics |
| `src/data/testimonials.ts`, `team.ts`, `insights.ts`, `social.ts`, `locations.ts` | the rest |

Replacing these files is enough to relaunch the site for a real agency. Nothing in
`src/components` hardcodes content.

> **Everything shipped here is fictional** — creators, campaigns, clients, testimonials, team
> and every figure. The site labels them as sample data in the UI. Swap in audited numbers
> before it goes anywhere near a client.

---

## Architecture

```
src/
  app/            routes: /, /work, /work/[slug], /creators, /creators/[slug],
                  /services, /about, /insights, /insights/[slug], /contact, not-found
  components/
    layout/       Navbar, Footer, Chrome, SmoothScroll, PageTransition, Loader,
                  ScrollProgress, PageHeader
    hero/         Hero, FloatingCard, HeroObject (R3F, dynamically imported)
    sections/     Marquee, Brands, Manifesto, Services, Results, Process, SocialWall,
                  CreatorMap, Testimonials, Team, InsightsTeaser, InsightsIndex, ContactForm
    creators/     CreatorCard, CreatorGrid, CreatorFilters, CreatorModal
    campaigns/    CampaignCard, CampaignShowcase, WorkIndex
    animations/   Reveal, TextReveal, MagneticButton, Parallax, Counter, CustomCursor
    ui/           Button, Modal, Badge
    visual/       Portrait, Plate, Logo, PlatformIcon
  data/           all demo content
  lib/            utils, palette, motion (GSAP setup), hooks
```

---

## Things worth knowing before you edit

Four non-obvious constraints are load-bearing. Each is commented at the site of the code.

1. **Custom CSS must stay inside `@layer base` / `@layer components`.** Tailwind v4 puts its
   utilities in `@layer utilities`; unlayered CSS beats *any* layered CSS regardless of
   specificity. An unlayered `a { color: inherit }` silently kills every text-colour utility on
   every link.

2. **Write `text-[color:var(--x)]`, not `text-[var(--x)]`.** Tailwind v4 cannot tell whether a
   bare `var()` is a colour or a font size, and drops the declaration. `bg-` and `border-` are
   unambiguous and are fine as-is.

3. **`Reveal` observes an outer node and animates an inner one.** A `clip-path: inset(100%)`
   collapses an element's intersection rectangle to zero, so an IntersectionObserver watching
   the clipped node can never fire — the reveal would deadlock permanently.

4. **`PageTransition` animates opacity only.** A transform on that wrapper — even an identity
   one — makes it the containing block for every `position: fixed` descendant, which breaks
   every ScrollTrigger pin on the page. For the same reason the scroller must not carry a
   non-visible `overflow`, or ScrollTrigger falls back to transform-pinning and mis-measures.

---

## Motion

Lenis drives smooth scrolling and is wired into GSAP's ticker so ScrollTrigger stays in step.
One orchestrated page-load sequence plays in the hero; everything else is either a scroll
reveal or a response to something the visitor did.

`prefers-reduced-motion: reduce` is honoured throughout: Lenis does not initialise, the custom
cursor never mounts, the 3D field is not rendered, pinned horizontal scrolling becomes a normal
swipe carousel, parallax is disabled, and every reveal renders in its final state.

The custom cursor, magnetic buttons, pointer parallax and the hero's WebGL field are all gated
on `(hover: hover) and (pointer: fine)` and never load on touch devices.

## Accessibility

Semantic landmarks and heading order, a skip link, visible 2px focus rings, labelled form
fields with inline errors and `aria-invalid`, focus-trapped modals that close on Escape and
restore focus, `aria-pressed` filters with live result counts, alt text on generated artwork,
and reduced-motion support. Verified at 320 → 1920px with no horizontal overflow on any route.
