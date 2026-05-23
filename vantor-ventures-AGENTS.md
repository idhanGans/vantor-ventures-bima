# AGENTS.md — Vantor Ventures

> Persistent rules for every agent working in this repo. These are **standing
> constraints**, not a task. The per-task mission describes *what* to build;
> this file defines *how* it must always be built. When a mission conflicts
> with this file, follow this file and flag the conflict.

## Project

Premium, immersive marketing website for **Vantor Ventures**, a media-buying /
entertainment ecosystem company. Creative concept: a **futuristic stadium
environment** (scale, authority, energy, storytelling) that stays strictly
**conversion-focused**. Craft reference: `infracorp.global` (dark, editorial,
large geometric type, smooth scroll, restrained cinematic motion) — match the
polish level, do not clone it.

## Tech stack (do not deviate without asking)

- **Next.js** (latest, **App Router**) + **TypeScript** (strict). Prefer React
  Server Components; use Client Components only where interactivity/motion needs.
- **Tailwind CSS** + CSS variables for tokens. **No second styling system**, no
  other UI/component kit.
- **Motion:** **GSAP** + `@gsap/react` (`useGSAP`), **ScrollTrigger**, and
  **Lenis** for smooth scroll. No Framer Motion, no other animation lib.
- **CMS:** **Headless WordPress** via **WPGraphQL** (+ ACF Pro + WPGraphQL for
  ACF). Content is fetched, never hardcoded if the client should edit it.
- **Images:** `next/image` only; remote WP media via `images.remotePatterns`.
- **Forms:** React Hook Form + **zod**.
- **Deploy:** Vercel.
- Ask before adding ANY dependency outside this list. React Three Fiber / WebGL
  is **opt-in only** (default hero is layered parallax — see Motion rules).

## Commands

```
npm run dev     # local dev
npm run build   # production build (must pass before "done")
npm run lint    # eslint — must be clean
npm run start   # serve production build
```

A task is not complete until `build` and `lint` pass with no errors and no
hydration warnings.

## Design tokens (source of truth)

Define in `src/styles/globals.css` as CSS variables and mirror in
`tailwind.config.ts`. Never inline raw hex in components — use tokens.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#060709` | near-black base |
| `--bg-elev` | `#0D1014` | elevated panels/cards |
| `--ink` | `#F4F6F8` | primary text |
| `--ink-muted` | `#8A93A0` | secondary text |
| `--accent` | `#E4FF3A` | electric "stadium light" lime — primary CTA/highlight |
| `--accent-2` | `#2B6BFF` | spotlight blue — secondary accent |
| `--line` | `rgba(255,255,255,0.08)` | hairline borders |

- **Lighting** = radial gradients of `--accent` / `--accent-2` over `--bg`.
- **Type:** display = wide geometric sans (Clash Display / Satoshi / Eina-style);
  body/UI = neutral grotesque (Inter / General Sans). Self-host via `next/font`.
  Fluid sizing with `clamp()`. Tight tracking on display.
- **Layout:** 12-col grid, container max 1280–1440px, generous vertical rhythm
  (sections ~120–200px desktop), hairline dividers, scoreboard/HUD framing for
  stats.
- **Motion tokens:** durations `0.4 / 0.6 / 0.9s`; `power3.out` for reveals,
  `expo.out` for hero camera moves.

## Breakpoints

Design and QA at **1440 (desktop) / 768 (tablet) / 375 (mobile)**. Mobile-first
Tailwind. No layout breaks or horizontal scroll at any of these widths.

## File structure (keep to this)

```
src/
  app/(site)/        layout.tsx, page.tsx, audio/, ecommerce/, mobile-apps/,
                     casinos/, other/, about/, contact/
  app/api/contact/route.ts
  app/sitemap.ts  app/robots.ts
  components/layout/      Header, Footer, FloatingCTA
  components/sections/    Hero, StatScoreboard, ServiceCard, CaseStudyCard,
                          SectionHeading, CTASection
  components/motion/      SmoothScrollProvider, useSplitReveal, useParallax, CountUp
  components/vertical/    VerticalPage, Waveform, FloatingPhones, GeoPulse, ...
  lib/wp/                 client.ts, queries.ts, types.ts, mappers.ts
  lib/                    seo.ts, validation.ts
  styles/globals.css
```

## Conventions

- Components: `PascalCase.tsx`, one component per file, named exports.
- Hooks: `useThing.ts`, camelCase. Utilities: camelCase.
- Mark client components with `"use client"` only when required (motion, form,
  state). Keep data-fetching in Server Components.
- Co-locate component styles via Tailwind classes; shared primitives only in
  `globals.css`.
- Strong typing: no `any`. WP responses get explicit TS types in `lib/wp/types.ts`.
- Comments and all written output in **English**.

## Motion rules (non-negotiable)

- Register GSAP plugins once; wire **Lenis ↔ ScrollTrigger** in
  `SmoothScrollProvider` (`lenis.on('scroll', ScrollTrigger.update)` + gsap
  ticker; `lagSmoothing(0)`).
- Build motion as small composable hooks/components — no per-component ad-hoc
  GSAP scattered around.
- **Always `kill()` ScrollTriggers / revert `useGSAP` context on unmount &
  route change.** No leaked triggers.
- **Honor `prefers-reduced-motion`:** disable scrub/parallax/camera and fall
  back to simple fades. This is a hard requirement, test it.
- Never block first paint or LCP on motion JS. Motion-heavy client components
  load via `next/dynamic({ ssr: false })`.
- Motion hierarchy: hero camera > section reveals > micro-interactions. No
  gratuitous effects — motion serves storytelling and conversion.
- Default hero = **layered `next/image` + GSAP parallax** ("camera dolly" via
  scrub). Do NOT use 3D/WebGL unless the mission explicitly approves it.

## WordPress / data rules

- All client-editable content (copy, images, metrics, case studies, CTAs,
  contact info, SEO) comes from **WordPress via WPGraphQL** — **zero hardcoded
  marketing content**.
- Centralize the GraphQL client + queries + types in `src/lib/wp/`. Fetch in
  **Server Components** with **ISR** (`revalidate` 60–300s). No client-side
  fetching of editable content.
- Map every WP media field through `next/image`; add the WP host to
  `images.remotePatterns`. Always pass `alt` from WP.
- Content model: pages (ACF flexible content), CPTs `service`, `case_study`,
  `team_member`, `partner`, and an ACF Options `Global` (CTAs, booking URL,
  contact details, socials, default SEO).
- Read config from env — never commit URLs/keys:
  `NEXT_PUBLIC_WP_GRAPHQL_URL`, `WP_MEDIA_HOST`, `CONTACT_WEBHOOK_URL`,
  `BOOKING_URL`. Keep `.env.example` updated.

## Performance / SEO / A11y budget

- Lighthouse (mobile): **Perf ≥ 90, SEO 100, A11y ≥ 95.** Treat as acceptance.
- `priority` only on the hero LCP image; lazy-load everything below the fold.
- Per-route `metadata` (App Router) sourced from WP; OpenGraph + Twitter cards;
  `sitemap.ts` + `robots.ts`; Organization JSON-LD on home.
- Semantic landmarks, visible focus states, keyboard-navigable nav + forms,
  AA color contrast, alt text on all media.

## Definition of done (per task)

- Responsive at 1440 / 768 / 375 with no breaks.
- `build` + `lint` clean; no console errors; no hydration warnings.
- ScrollTriggers cleaned up on nav; reduced-motion path verified.
- Any new editable content is wired to WP (verify by changing a WP value and
  seeing it after revalidate).
- Lighthouse targets met on changed routes.

## Guardrails / never

- Never hardcode marketing copy, metrics, or case studies.
- Never add a dependency outside the stack without asking.
- Never introduce a second styling/animation system.
- Never add 3D/WebGL to the hero unless explicitly approved.
- Never commit secrets or environment-specific URLs.
- Never over-animate or ignore `prefers-reduced-motion`.

## Working style for agents

- Produce a **plan first** for non-trivial work and wait for review before
  large code changes.
- Work in the **phases** defined by the mission; verify each before continuing.
- Use the **browser tool** to open the dev server, scroll, and
  screenshot/record each section to self-verify motion and responsive layout.
- Keep changes scoped; don't refactor unrelated code.
