# Vantor Ventures — Master Build Prompt

> **How to use this document**: Copy each numbered prompt below into Antigravity **one at a time, in order**. Wait for each phase to complete before pasting the next. Each prompt is self-contained and builds on the previous phase.
>
> **Reference site**: https://infracorp.global/ — Study this for the dark cinematic aesthetic, scroll-driven storytelling, layered depth, and premium motion design we're replicating.

---

## Antigravity Agents & Skills Reference

Use these skills at the indicated phases for best results:

| Skill | When to Use | How to Trigger |
|---|---|---|
| `senior-frontend` | Phases 1–9 — React/Next.js component work | Auto-triggered during frontend coding |
| `modern-web-guidance` | Phases 2–6 — Before implementing scroll animations, glassmorphism, image optimization | Auto-triggered for CSS/JS tasks |
| `a11y-audit` | After Phase 9 — Audit WCAG 2.2 Level AA compliance | Type: "Run an accessibility audit on the project" |
| `seo-audit` | After Phase 10 — Validate SEO structure and meta tags | Type: "Run an SEO audit on all pages" |
| `performance-profiler` | After Phase 10 — Check Core Web Vitals | Type: "Profile performance and check Lighthouse scores" |
| `code-reviewer` | After each phase — Review code quality | Type: "Review the code changes in this phase" |
| `copywriting` | Phase 4–8 — Generate headline copy and CTAs | Type: "Write premium copy for the [page] section" |
| `form-cro` | Phase 9 — Optimize the contact form | Type: "Optimize the contact form for conversions" |
| `page-cro` | After Phase 10 — Optimize page conversion rates | Type: "Audit conversion rate optimization for homepage" |
| `schema-markup` | Phase 10 — Add JSON-LD structured data | Type: "Add schema markup for Organization and Services" |
| `senior-devops` | Phase 12 — CI/CD and deployment | Type: "Set up deployment pipeline for this Next.js project" |
| `env-secrets-manager` | Phase 11 — Manage WordPress API keys | Type: "Set up environment variables securely" |
| `tdd-guide` | Any phase — Write tests for critical components | Type: "Write tests for the WordPress data fetching layer" |
| `adversarial-reviewer` | Final review — Critical code review before launch | Type: "Do an adversarial review of the entire codebase" |

---

## PROMPT 1 — Project Scaffolding & Dependencies

```
Create a new Next.js 15 project called "vantor-ventures" using the App Router with TypeScript, ESLint, and src directory. Do NOT use Tailwind CSS — we will use vanilla CSS.

After scaffolding, install these dependencies:
- gsap (animation engine)
- @gsap/react (React GSAP hooks)
- graphql (GraphQL core)
- graphql-request (lightweight GraphQL client)
- lenis (smooth scroll — formerly @studio-freight/lenis)
- react-hook-form (form handling)

Create this file structure inside src/:
  src/
  ├── app/
  │   ├── layout.tsx
  │   ├── page.tsx
  │   ├── loading.tsx
  │   ├── not-found.tsx
  │   ├── sitemap.ts
  │   ├── robots.ts
  │   ├── audio/page.tsx
  │   ├── ecommerce/page.tsx
  │   ├── mobile-apps/page.tsx
  │   ├── casinos/page.tsx
  │   ├── other/page.tsx
  │   ├── about/page.tsx
  │   └── contact/page.tsx
  ├── components/
  │   ├── layout/
  │   ├── ui/
  │   ├── homepage/
  │   ├── verticals/
  │   ├── about/
  │   └── contact/
  ├── hooks/
  ├── lib/
  ├── styles/
  └── types/

Each page.tsx should export a minimal placeholder component with the page name as an h1 so we can verify routing works. 

In next.config.ts, add:
- Remote image patterns for WordPress (use placeholder domain "cms.vantorventures.com" for now)
- Enable experimental optimizeCss if available

Create a .env.local file with:
  NEXT_PUBLIC_WORDPRESS_URL=https://cms.vantorventures.com
  WORDPRESS_GRAPHQL_URL=https://cms.vantorventures.com/graphql

Verify the project builds and runs with npm run dev.
```

---

## PROMPT 2 — Design System & Global Styles

```
Create the complete design system for Vantor Ventures in src/styles/globals.css.

DESIGN DIRECTION: Premium dark immersive stadium environment. Think futuristic sports arena meets high-end media agency. Reference: https://infracorp.global/

COLOR PALETTE (CSS custom properties on :root):
- --bg-primary: #0a0e17 (deep space black — main background)
- --bg-secondary: #101b28 (dark navy — section backgrounds)
- --bg-tertiary: #151f2e (elevated surfaces)
- --bg-card: rgba(21, 31, 46, 0.6) (glassmorphism cards)
- --accent-primary: #00d4ff (electric cyan — primary actions)
- --accent-secondary: #ff6b35 (stadium orange — secondary actions)
- --accent-gold: #f0c040 (premium gold — highlights)
- --accent-glow: rgba(0, 212, 255, 0.15) (cyan glow)
- --text-primary: #f0f4f8 (headings, body)
- --text-secondary: #8899aa (subdued text)
- --text-muted: #556677 (captions, labels)
- --border-subtle: rgba(255, 255, 255, 0.06)
- --border-glow: rgba(0, 212, 255, 0.3)
- --gradient-hero: linear-gradient(135deg, #0a0e17 0%, #1a1040 40%, #0a1628 100%)
- --gradient-section: linear-gradient(180deg, #0a0e17 0%, #101b28 100%)
- --gradient-accent: linear-gradient(135deg, #00d4ff, #0088cc)
- --gradient-gold: linear-gradient(135deg, #f0c040, #e6a010)

TYPOGRAPHY (use Google Fonts — Inter for body, Outfit for headings):
- --font-heading: 'Outfit', sans-serif
- --font-body: 'Inter', sans-serif
- --text-hero: clamp(3rem, 8vw, 7rem) — weight 300, line-height 0.9
- --text-h1: clamp(2.5rem, 5vw, 4.5rem) — weight 300, line-height 0.9
- --text-h2: clamp(1.8rem, 3.5vw, 3rem) — weight 400, line-height 1.0
- --text-h3: clamp(1.2rem, 2vw, 1.8rem) — weight 500, line-height 1.2
- --text-body: clamp(1rem, 1.2vw, 1.25rem) — weight 300, line-height 1.7
- --text-body-sm: clamp(0.875rem, 1vw, 1rem) — weight 300
- --text-caption: 0.75rem — weight 400, letter-spacing 0.1em, uppercase

SPACING (8px base grid):
- --space-xs: 0.5rem
- --space-sm: 1rem
- --space-md: 2rem
- --space-lg: 4rem
- --space-xl: 6rem
- --space-2xl: 8rem
- --space-3xl: 12rem

LAYOUT:
- --max-width: 1400px
- --page-padding: clamp(1.5rem, 5vw, 5.5rem)
- --section-padding: clamp(4rem, 10vh, 8rem) 0

EFFECTS:
- --glass-bg: rgba(16, 27, 40, 0.7)
- --glass-border: rgba(255, 255, 255, 0.08)
- --glass-blur: blur(20px)
- --shadow-card: 0 8px 32px rgba(0, 0, 0, 0.4)
- --shadow-glow: 0 0 40px rgba(0, 212, 255, 0.1)
- --radius-sm: 8px
- --radius-md: 12px
- --radius-lg: 20px
- --radius-xl: 32px
- --radius-full: 9999px

TRANSITIONS:
- --transition-fast: 150ms ease
- --transition-base: 300ms ease
- --transition-smooth: 500ms cubic-bezier(0.25, 0.1, 0.25, 1)
- --transition-spring: 600ms cubic-bezier(0.34, 1.56, 0.64, 1)

GLOBAL STYLES:
- Set html, body background to var(--bg-primary), color to var(--text-primary)
- Apply font-body to body, font-heading to h1-h6
- Reset margins, paddings, box-sizing: border-box
- Smooth scrolling on html
- Selection color with accent-primary
- Custom scrollbar (thin, dark track with cyan thumb)
- Focus-visible outlines using accent-primary
- Responsive images (max-width: 100%, height: auto)
- Remove default link underlines, set link color to inherit

Also create src/styles/animations.css with:
- @keyframes fadeInUp (opacity 0→1, translateY 30px→0)
- @keyframes fadeIn (opacity 0→1)
- @keyframes slideInLeft/slideInRight
- @keyframes pulseGlow (box-shadow pulse with accent-glow)
- @keyframes float (subtle up-down hover, 6s infinite)
- @keyframes shimmer (gradient shimmer for loading states)
- @keyframes countUp (for number animations)
- @media (prefers-reduced-motion: reduce) — disable all animations

Import both files in the root layout.

Verify the dev server shows a dark-themed page with correct fonts.
```

---

## PROMPT 3 — Layout Components (Header, Footer, Smooth Scroll)

```
Build the global layout components for Vantor Ventures.

REFERENCE: https://infracorp.global/ — Study the header behavior (transparent → frosted glass), navigation style, and footer design.

=== src/components/layout/SmoothScroll.tsx ===

"use client" component that wraps children with Lenis smooth scrolling.
- Initialize Lenis with: duration 1.2, easing using cubic-bezier, smooth wheel
- Use requestAnimationFrame loop for Lenis
- Clean up on unmount
- Provide a LenisContext so other components can access the lenis instance
- Export a useLenis hook

=== src/components/layout/Header.tsx ===

"use client" premium sticky navigation bar.

DESKTOP (>1200px):
- Position: fixed, top 0, full width, z-index 100
- Height: ~80px, padding: 0 var(--page-padding)
- Grid layout: logo (left) | nav links (center) | CTA button (right)
- Background: transparent initially, transitions to glassmorphism (var(--glass-bg), var(--glass-blur), var(--glass-border) bottom border) after scrolling 100px
- Logo: "VANTOR" in Outfit font, weight 700, letter-spacing 0.15em, font-size 1.5rem. "VENTURES" below in smaller text (0.65rem, letter-spacing 0.3em, text-secondary color)

NAV LINKS:
- Items: Home, Audio, eCommerce, Mobile Apps, Casinos, Other, About, Contact
- Style: text-body-sm, text-secondary color, transitions to text-primary on hover
- Active page indicator: small dot below active link (accent-primary)
- Each link has a subtle underline grow animation on hover (pseudo-element)
- Use Next.js Link component with proper href

CTA BUTTON (right side):
- Text: "Get Started"
- Style: pill shape (radius-full), border 1px solid accent-primary, text accent-primary
- Hover: background fills with accent-primary, text turns bg-primary
- Small arrow icon (→) that rotates 45° on hover

MOBILE (<1200px):
- Show only logo (left) and hamburger toggle (right)
- Hamburger: 2 lines (::before, ::after pseudo-elements), animate to X on open
- When open, show full-screen overlay nav:
  - Background: var(--bg-primary) with 95% opacity
  - Nav links stacked vertically, centered, large font (text-h3)
  - Staggered entrance animation (each link fades in with 50ms delay)
  - CTA button at bottom

SCROLL BEHAVIOR:
- Hide header when scrolling down past 300px, show when scrolling up
- Use transform translateY(-100%) for hide, translateY(0) for show
- Smooth transition (var(--transition-smooth))

=== src/components/layout/Footer.tsx ===

Full-width footer with dark background (var(--bg-secondary)).

Structure:
- Top section: 4-column grid (Company info, Navigation, Services, Contact)
  - Company: Logo, one-line tagline, social icons (LinkedIn, Twitter, Instagram)
  - Navigation: Links to all pages
  - Services: Audio, eCommerce, Mobile Apps, Casinos, Other
  - Contact: Email, phone placeholder
- Bottom section: horizontal rule (border-subtle), copyright text, legal links
- Subtle fade-in animation when scrolled into view

=== src/app/layout.tsx ===

Root layout:
- Import Google Fonts (Inter 300/400/500/600, Outfit 300/400/500/600/700) via next/font/google
- Apply font variables to html element
- Import globals.css and animations.css
- Wrap children with SmoothScroll
- Include Header and Footer
- Set metadata: title template "%s | Vantor Ventures", default title "Vantor Ventures | Premium Media Buying & Entertainment Ecosystem"
- Meta description: "Vantor Ventures delivers immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals with data-driven performance marketing."

Verify: Navigation works between all pages, header glass effect activates on scroll, mobile menu opens/closes, footer renders at bottom.
```

---

## PROMPT 4 — Shared UI Components

```
Build the reusable UI components for Vantor Ventures. Each component should be in src/components/ui/ with its own CSS module file.

=== Button.tsx ===
Variants: "primary" | "secondary" | "outline" | "ghost"
Props: variant, size ("sm"|"md"|"lg"), href (optional — renders as Link), icon, children, className, onClick
- Primary: gradient background (accent-primary), white text, glow shadow on hover
- Secondary: accent-secondary background
- Outline: transparent bg, 1px border accent-primary, text accent-primary, fills on hover
- Ghost: no border, text-secondary, hover text-primary
- All have arrow icon (→) that animates on hover (translateX +4px)
- Pill shape (radius-full)
- Smooth hover transitions (scale 1.02, shadow increase)

=== SectionHeading.tsx ===
Props: label (small uppercase caption above heading), title, description, align ("left"|"center"), className
- Label: text-caption style, accent-primary color, letter-spacing 0.15em
- Title: text-h2 style, text-primary, max-width 800px
- Description: text-body, text-secondary, max-width 600px
- Support gradient text on title via prop (background-clip: text)
- Each element should have data-animate attribute for GSAP targeting

=== StatCard.tsx ===
Props: value (string like "250M+"), label, icon (optional React node), suffix, delay
- Stadium scoreboard inspired card
- Background: var(--bg-card) with glassmorphism
- Border: 1px solid var(--border-subtle), hover → var(--border-glow)
- Large value number: text-h1 size, accent-primary gradient text
- Label below: text-body-sm, text-secondary
- Subtle glow on hover (box-shadow with accent-glow)
- The value should have a data-value attribute for GSAP countUp targeting
- Responsive: full width on mobile, grid on desktop

=== MetricRow.tsx ===
Props: metrics array of {label, value, maxValue}
- Horizontal bar metrics with animated fill
- Each metric: label on left, animated progress bar in middle, value on right
- Progress bar: rounded, bg-tertiary track, accent gradient fill
- Fill width animates from 0% to calculated % on scroll

=== CaseStudyCard.tsx ===
Props: title, client, image, metrics [{label, value}], slug, category
- Large card with image top (16:9 aspect ratio), content bottom
- Image has parallax hover effect (slight scale + translateY on mouse move)
- Category badge (top-left of image): glassmorphism pill
- Title: text-h3, bold
- Client name: text-body-sm, text-secondary
- Metrics row at bottom: 2-3 inline stats
- Entire card has subtle lift on hover (translateY -4px, shadow increase)
- Links to case study detail or section

=== ServiceCard.tsx ===
Props: title, description, icon, href, accentColor (optional)
- Square-ish card with icon top, title, short description
- Background: var(--bg-card) with glassmorphism
- Icon: 48px, rendered in accent color with glow behind it
- Border: subtle, animates to accent glow on hover
- Arrow indicator at bottom-right
- Scale 1.02 on hover
- Custom accent color per card (Audio=cyan, eCommerce=orange, Mobile=green, Casino=gold, Other=purple)

=== FloatingCTA.tsx ===
"use client" component
- Fixed position bottom-right, z-index 90
- Only appears after scrolling past 100vh (use scroll listener)
- Animated entrance: slide up from bottom + fade in
- Pill button with "Get Started →" text
- Glassmorphism background with accent border
- Pulse animation on the border (subtle)
- Close/dismiss button (X) top-right corner
- Respects prefers-reduced-motion

=== TextReveal.tsx ===
"use client" component
Props: children (text content), tag ("h1"|"h2"|"h3"|"p"), className, delay
- Wraps text and adds data-text-reveal attribute
- On mount, splits text into spans (word-by-word)
- Each word starts with opacity 0, translateY 20px
- GSAP ScrollTrigger animates words sequentially on scroll
- Stagger: 0.03s between words
- Clean up GSAP on unmount

=== ParallaxImage.tsx ===
"use client" component
Props: src, alt, speed (0.1-0.5), className, priority
- Wrapper div with overflow hidden
- Inner Image (next/image) with scale 1.2 to allow parallax room
- GSAP ScrollTrigger moves image Y based on speed prop
- Supports priority prop for LCP images

=== GlowCard.tsx ===
Props: children, className, glowColor
- Card container with mouse-tracking glow effect
- On mousemove, a radial gradient follows the cursor position
- Glassmorphism background
- Border that brightens near cursor
- Uses CSS custom properties updated via JS for cursor position

Verify: Import and render each component on the homepage placeholder to confirm they work and look correct.
```

---

## PROMPT 5 — GSAP Motion System & Hooks

```
Build the GSAP animation system and custom React hooks for Vantor Ventures.

=== src/lib/animations.ts ===

Export animation configuration constants and utility functions:

GSAP DEFAULTS:
- Default ease: "power3.out"
- Default duration: 1
- Default stagger: 0.1
- ScrollTrigger default: start "top 85%", end "bottom 20%", toggleActions "play none none none"

PRESETS OBJECT (export as named constants):
- FADE_UP: { opacity: 0, y: 40, duration: 0.8, ease: "power3.out" }
- FADE_DOWN: { opacity: 0, y: -40, duration: 0.8, ease: "power3.out" }
- FADE_LEFT: { opacity: 0, x: -60, duration: 0.8, ease: "power3.out" }
- FADE_RIGHT: { opacity: 0, x: 60, duration: 0.8, ease: "power3.out" }
- SCALE_IN: { opacity: 0, scale: 0.9, duration: 0.8, ease: "power3.out" }
- TEXT_REVEAL: { opacity: 0, y: 20, duration: 0.5, stagger: 0.03, ease: "power2.out" }
- PARALLAX_SLOW: { yPercent: -10, ease: "none" }
- PARALLAX_MEDIUM: { yPercent: -20, ease: "none" }
- PARALLAX_FAST: { yPercent: -30, ease: "none" }

UTILITY FUNCTIONS:
- createScrollTimeline(trigger, options?) — returns a GSAP timeline with ScrollTrigger
- createCountUpAnimation(element, endValue, duration?, suffix?) — animates number from 0 to endValue
- createTextReveal(element, options?) — splits text and animates word-by-word
- createParallax(element, speed?) — applies parallax movement
- createStaggeredEntrance(elements, fromVars?, stagger?) — staggered fade-in for multiple elements

=== src/hooks/useScrollAnimation.ts ===

"use client" hook: useScrollAnimation(ref, animationVars, scrollTriggerOptions?)
- Takes a React ref, GSAP from-vars, optional ScrollTrigger config
- Registers GSAP ScrollTrigger plugin on mount
- Creates gsap.from() animation with ScrollTrigger
- Returns cleanup function
- Uses useGSAP from @gsap/react for proper context cleanup
- Example usage:
  const ref = useRef(null);
  useScrollAnimation(ref, PRESETS.FADE_UP, { start: "top 80%" });

=== src/hooks/useTextReveal.ts ===

"use client" hook: useTextReveal(ref, options?)
- Splits the text content of the ref element into word spans
- Applies GSAP staggered animation on ScrollTrigger
- Options: stagger (default 0.03), delay, ease, trigger start
- Cleans up on unmount, restores original text

=== src/hooks/useParallax.ts ===

"use client" hook: useParallax(ref, speed?)
- Applies GSAP ScrollTrigger-based parallax
- Speed parameter controls intensity (default 0.2)
- Uses scrub: true for smooth scroll-linked movement
- Respects prefers-reduced-motion

=== src/hooks/useCountUp.ts ===

"use client" hook: useCountUp(ref, endValue, options?)
- Animates a number from 0 (or startValue) to endValue
- Options: duration (default 2s), suffix ("+", "M", "%"), decimals, separator
- Triggered by ScrollTrigger (once, when element enters viewport)
- Formats number with thousands separator
- Returns { displayValue, isAnimating }

=== src/hooks/useMouseGlow.ts ===

"use client" hook: useMouseGlow(ref)
- Tracks mouse position relative to the element
- Updates CSS custom properties --mouse-x, --mouse-y on the element
- Used by GlowCard for cursor-following gradient
- Throttled to 60fps
- Returns { isHovering }

Register GSAP plugins globally in the root layout or a provider:
- ScrollTrigger

Important GSAP notes:
- Always use useGSAP or manual gsap.context() for React cleanup
- Use will-change: transform on animated elements
- Use translateZ(0) to force GPU acceleration
- Respect prefers-reduced-motion media query
- Don't animate layout properties (width, height, top, left) — only transform and opacity

Verify: Add a test section to the homepage with a few animated elements (a heading with text reveal, a stat card with count-up, a parallax image) to confirm the motion system works.
```

---

## PROMPT 6 — Homepage (All 7 Sections)

```
Build the complete Vantor Ventures homepage with 7 scroll-driven sections.

REFERENCE: https://infracorp.global/ — Match the cinematic scale, dark atmosphere, progressive storytelling, and scroll-triggered animations.

=== src/app/page.tsx ===

Import and compose all 7 section components. Each section is full-viewport height minimum. Use the GSAP motion system we built.

=== src/components/homepage/HeroSection.tsx ===

VISUAL: Full viewport (100dvh) cinematic stadium-inspired environment.
- Background: Multi-layer composition:
  - Base: var(--gradient-hero)
  - Middle: CSS radial gradients simulating stadium floodlights (subtle cyan/gold spots at top corners, 10-15% opacity)
  - Top: Animated subtle noise/grain texture overlay (CSS background-image with tiny repeating pattern, very low opacity)
  - Optional: Floating particle effect using small absolute-positioned divs with float animation
- Content (centered):
  - Small label: "PREMIUM MEDIA BUYING ECOSYSTEM" — text-caption, accent-primary
  - Main headline: "Where Performance Meets Spectacle" — text-hero size, Outfit font, weight 300
  - Use TextReveal component for the headline animation
  - Subtext: "Delivering immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals" — text-body, text-secondary, max-width 600px
  - CTA Button: "Explore Our Ecosystem →" using Button component (primary variant, large)
- Scroll indicator at bottom: animated bouncing chevron (↓) with "Scroll to explore" text
- Depth parallax: background layers move at different speeds on scroll

=== src/components/homepage/PositioningSection.tsx ===

VISUAL: Split layout section with strong brand statement.
- Left side (60%): 
  - Label: "WHO WE ARE"
  - Headline: "Strategic by Scale, Precise by Nature" — text-h1
  - Paragraph: "We are a full-spectrum media buying powerhouse..." — text-body, text-secondary
  - Use TextReveal for headline
  - Fade-up animation for paragraph (0.3s delay after headline)
- Right side (40%):
  - Glassmorphism card with key brand pillars:
    - "Data-Driven" with small icon
    - "Full-Funnel" with small icon
    - "Multi-Vertical" with small icon
  - Card has GlowCard effect
  - Staggered entrance animation
- Responsive: stacks vertically on mobile (content first, card below)

=== src/components/homepage/StatsSection.tsx ===

VISUAL: Stadium scoreboard inspired statistics grid.
- Full-width section with var(--bg-secondary) background
- Subtle top/bottom gradient borders (accent-primary at 5% opacity)
- Label: "BY THE NUMBERS"
- Grid of 4-6 StatCards:
  - "250M+" — Monthly Impressions
  - "12K+" — Campaigns Delivered
  - "98%" — Client Retention Rate
  - "45+" — Markets Reached
  - "3.2x" — Average ROAS
  - "$180M" — Media Spend Managed
- Each StatCard uses useCountUp for animated numbers
- Staggered entrance (100ms between each card)
- On mobile: 2-column grid

=== src/components/homepage/ServicesSection.tsx ===

VISUAL: Service ecosystem preview — orbital/hexagonal grid of service cards.
- Label: "OUR ECOSYSTEM"
- Headline: "Five Verticals, One Vision"
- Grid of 5 ServiceCards:
  1. Audio — icon: 🎵 or waveform SVG — accent cyan — href: /audio
  2. eCommerce — icon: 🛒 or cart SVG — accent orange — href: /ecommerce
  3. Mobile Apps — icon: 📱 or phone SVG — accent green (#00e88f) — href: /mobile-apps
  4. Casinos — icon: 🎰 or diamond SVG — accent gold — href: /casinos
  5. Other / Clipping — icon: 📡 or grid SVG — accent purple (#a855f7) — href: /other
- Cards arranged in a grid (3 top, 2 bottom centered on desktop)
- Each card has unique accent color for icon and hover border
- Staggered entrance on scroll
- On mobile: single column

=== src/components/homepage/FeaturedMetricsSection.tsx ===

VISUAL: Data visualization feel — horizontal metrics with progress bars.
- Dark background with subtle grid pattern overlay
- Label: "PERFORMANCE METRICS"
- Headline: "Numbers That Define Excellence"
- 4 MetricRow components:
  - Click-through Rate: 4.2% (maxValue 10)
  - Conversion Rate: 12.8% (maxValue 20)
  - Cost Per Acquisition: -34% vs industry (show as improvement)
  - Return on Ad Spend: 3.2x (maxValue 5)
- Each bar animates fill from left on scroll
- Staggered timing

=== src/components/homepage/CaseStudySection.tsx ===

VISUAL: 1-2 featured case study preview cards.
- Label: "PROVEN RESULTS"
- Headline: "Case Studies"
- Two large CaseStudyCards side by side:
  1. "Audio Campaign — Streaming Platform Launch"
     - Metrics: "+340% Reach", "2.1M Impressions", "$0.03 CPV"
  2. "eCommerce — Fashion Brand ROAS Boost"
     - Metrics: "4.8x ROAS", "+127% Revenue", "62% Lower CPA"
- Use placeholder gradient backgrounds for images (since we don't have real images yet — will come from WordPress)
- Cards have hover parallax effect on the image
- On mobile: stack vertically

=== src/components/homepage/CTASection.tsx ===

VISUAL: Full-viewport closing section with stadium floodlight ambiance.
- Background: Dark with radial gradient "spotlight" from center-top (accent-primary at 10% opacity)
- Floating subtle particles or light streaks
- Centered content:
  - Headline: "Ready to Fill the Stadium?" — text-h1, gradient text (accent-primary to accent-gold)
  - Subtext: "Let's build your next high-performance campaign together" — text-body
  - Two buttons:
    - "Start a Project →" (primary, large)
    - "View Our Work →" (outline, large)
- Text reveal animation on headline
- Fade up on subtext and buttons

Verify: Scroll through the entire homepage. All 7 sections should render, animations should fire on scroll, responsive layouts should work. Test on mobile viewport (375px) and desktop (1440px).
```

---

## PROMPT 7 — Vertical Pages (Audio, eCommerce, Mobile Apps)

```
Build the first 3 vertical pages for Vantor Ventures. Each page shares a common structure but has a UNIQUE visual theme.

=== SHARED COMPONENT: src/components/verticals/VerticalHero.tsx ===

Reusable hero for vertical pages.
Props: 
  - label (string — e.g., "AUDIO ADVERTISING")
  - headline (string)
  - description (string)
  - accentColor (CSS color string)
  - backgroundEffect (React node — unique visual per page)
  - ctaText (string, default "Get Started")
  - ctaHref (string, default "/contact")

Structure:
- Full viewport height (100dvh)
- Background: var(--bg-primary) with custom backgroundEffect overlay
- Accent color applied to label, CTA border, and subtle ambient glow
- Content aligned left (60% width on desktop), with visual area on right (40%)
- TextReveal on headline, fade-up on description
- Responsive: full width, centered on mobile

=== SHARED COMPONENT: src/components/verticals/ProcessFlow.tsx ===

Props: steps[] = { number, title, description, icon? }
- Vertical timeline layout with connecting line
- Each step: number circle (accent color) → title → description
- Connecting line: thin vertical line with gradient (accent to transparent)
- Steps animate in sequentially on scroll (staggered fade-in-left)
- On mobile: simplified layout, no connecting line

=== AUDIO PAGE: src/app/audio/page.tsx ===

THEME: Concert/music venue atmosphere. Accent: #00d4ff (cyan)

BACKGROUND EFFECTS:
- Animated SVG waveform lines (3-4 horizontal sine waves, different frequencies, very low opacity (5-8%))
- Waveform animation: CSS keyframes that shift the wave pattern continuously
- Subtle equalizer bar visualization (vertical bars at bottom of hero, pulsing heights)

HERO:
- Label: "AUDIO ADVERTISING"
- Headline: "Sound That Converts"
- Description: "From streaming platforms to podcasts, we engineer audio campaigns that resonate with audiences and drive measurable results."
- backgroundEffect: Waveform SVG animation component

SECTIONS:
1. VerticalHero (above)
2. Service Explanation — "How We Amplify Your Brand"
   - 3 feature blocks in a row: "Programmatic Audio", "Podcast Sponsorship", "Streaming Campaigns"
   - Each with icon, title, description
   - GlowCard wrapper
3. Process Flow — "Our Audio Process"
   - Steps: Audience Analysis → Creative Strategy → Platform Selection → Campaign Launch → Optimization → Reporting
4. Metrics Section — Use StatCards
   - "2.1M" Daily Audio Impressions
   - "340%" Average Reach Increase
   - "$0.03" Cost Per Listen
   - "89%" Completion Rate
5. Case Studies — 2 CaseStudyCards for audio campaigns
6. CTA Section — "Ready to Be Heard?" with primary CTA

=== WAVEFORM COMPONENT: src/components/verticals/WaveformAnimation.tsx ===

"use client" — SVG-based animated waveform.
- Generate 3-4 SVG path elements representing sine waves
- Each wave: different amplitude, frequency, and animation speed
- Use CSS animation (transform translateX) to create flowing movement
- Colors: accent-primary at varying opacities (3%, 5%, 8%)
- Positioned absolute, full width, centered vertically
- Respect prefers-reduced-motion

=== ECOMMERCE PAGE: src/app/ecommerce/page.tsx ===

THEME: Fast-paced commerce/conversion. Accent: #ff6b35 (orange)

BACKGROUND EFFECTS:
- Cascading product card silhouettes (abstract rectangles falling/floating, very low opacity)
- Grid pattern overlay (subtle dotted grid, 2% opacity)

HERO:
- Label: "ECOMMERCE PERFORMANCE"
- Headline: "Fuel Your Sales Engine"
- Description: "We turn ad spend into revenue. Data-driven eCommerce campaigns across every major platform, optimized for ROAS."
- Right side visual: Abstract floating product cards (CSS rectangles with glassmorphism, different sizes, floating animation)

SECTIONS:
1. VerticalHero
2. Service Explanation — "Full-Funnel eCommerce"
   - "Social Commerce" / "Search & Shopping" / "Marketplace Ads" / "Retargeting"
3. Process Flow — "From Click to Checkout"
   - Steps: Market Research → Creative Production → A/B Testing → Launch & Scale → Optimize → Report
4. Performance Metrics — Use MetricRow
   - ROAS: 4.8x
   - Revenue Growth: +127%
   - CPA Reduction: -34%
   - Conversion Rate: 12.8%
5. Case Studies — 2 eCommerce case studies
6. CTA Section — "Scale Your Revenue" with primary CTA

=== MOBILE APPS PAGE: src/app/mobile-apps/page.tsx ===

THEME: Mobile-first, floating devices. Accent: #00e88f (green)

HERO:
- Label: "MOBILE APP MARKETING"
- Headline: "Downloads at Scale"
- Description: "From installs to in-app engagement, we drive mobile growth with precision targeting and creative optimization."
- Right side: FloatingDevice component

SECTIONS:
1. VerticalHero with floating device visual
2. Service Explanation — "Full Mobile Lifecycle"
   - "User Acquisition" / "App Store Optimization" / "Retargeting" / "In-App Engagement"
3. Process Flow — "Install to Engage"
   - Steps: Audience Definition → Creative Testing → Channel Mix → Launch → Optimize CPI → Scale
4. Statistics — StatCards
   - "15M" App Installs Driven
   - "$0.42" Average CPI
   - "3.2x" ROAS on UA
   - "67%" Day-7 Retention
5. Conversion Metrics — MetricRow
6. CTA Section — "Launch Your Growth"

=== FLOATING DEVICE: src/components/verticals/FloatingDevice.tsx ===

"use client" component — 3D perspective mobile phone mockup.
- CSS-only phone frame: rounded rectangle with border, notch at top
- Inner "screen" area with gradient background
- Subtle 3D rotation via CSS transform: perspective(1000px) rotateY(-15deg) rotateX(5deg)
- Float animation (subtle up-down bob, 6s duration)
- On scroll: slight rotation change via GSAP ScrollTrigger
- Scale: roughly 280px × 560px on desktop, smaller on mobile

Verify: All 3 pages render with unique themes. Animations work. Process flows scroll correctly. Responsive layout on mobile.
```

---

## PROMPT 8 — Vertical Pages (Casinos, Other) + About + Contact

```
Build the remaining pages: Casinos, Other/Clipping, About, and Contact.

=== CASINOS PAGE: src/app/casinos/page.tsx ===

THEME: Premium, high-energy, luxury gambling. Accent: #f0c040 (gold)
PALETTE SHIFT: Use slightly warmer dark background for this page only: --bg-casino: #0d0a08

HERO:
- Label: "CASINO & iGAMING"
- Headline: "High Stakes, Higher Returns"
- Description: "Navigate regulated markets with precision. We deliver compliant, high-performance casino and iGaming campaigns globally."
- Background: Dark with gold radial gradient spots (simulating premium venue lighting)

SECTIONS:
1. VerticalHero with GeoMap component on right side
2. Campaign Process — "How We Play to Win"
   - Steps: Market & Compliance Review → Audience Segmentation → Geo-Targeting Setup → Creative Localization → Launch → Performance Tracking
3. GeoMap Section — "Global Reach"
   - Simplified world map with animated pulsing dots on key markets
   - Label each region with a stat
4. Metrics — StatCards (gold accent)
   - "45+" Regulated Markets
   - "$42M" Monthly Casino Spend
   - "2.8x" Player LTV Multiplier
   - "99.2%" Compliance Rate
5. Results — 2 CaseStudyCards
6. CTA Section — "Enter the Arena" with gold-accent CTA

=== GEO MAP: src/components/verticals/GeoMap.tsx ===

"use client" — Simplified SVG world map with animated markers.
- Use a simplified SVG world map outline (continents only, no country borders)
- Map fill: transparent, stroke: var(--border-subtle)
- Animated dots on 6-8 key positions (EU, US, LATAM, Asia, Africa, Australia)
- Each dot: small circle (6px) with pulsing ring animation (expanding circle that fades out)
- Dot color: accent-gold
- On hover over a dot: show tooltip with market name and a stat
- Scroll-triggered: dots appear sequentially with stagger
- Responsive: scales down on mobile

=== OTHER / CLIPPING PAGE: src/app/other/page.tsx ===

THEME: Modular, flexible, data-driven. Accent: #a855f7 (purple)

HERO:
- Label: "EXTENDED SERVICES"
- Headline: "Beyond the Verticals"
- Description: "From audience clipping to niche market campaigns, our modular approach adapts to any performance marketing challenge."

SECTIONS:
1. VerticalHero
2. Flexible Services Presentation:
   - Dynamic masonry-style grid of service cards (CSS grid with varying spans)
   - Cards: "Audience Clipping", "Programmatic Display", "Connected TV", "Native Advertising", "Influencer Campaigns", "Affiliate Networks"
   - Each card: GlowCard with icon, title, short description
   - Purple accent glow
3. Audience Segmentation Visual:
   - Concentric rings/circles showing reach layers (Core → Lookalike → Broad)
   - CSS-only: 3 nested circles with border, increasing opacity outward
   - Labels on each ring
4. Campaign Examples — 2 CaseStudyCards
5. CTA Section — "Build Your Custom Campaign"

=== ABOUT PAGE: src/app/about/page.tsx ===

THEME: Clean, professional. MINIMAL animation — fade-in only.

SECTIONS:
1. Executive Section:
   - Full width, split layout
   - Left: Large placeholder area for executive photo (gradient placeholder, 400×500px)
   - Right: Name, title, bio text (2-3 paragraphs)
   - Subtle fade-in animation only

2. Team Grid:
   - Section heading: "Our Team"
   - CSS grid: 3 columns desktop, 2 tablet, 1 mobile
   - Each team member card:
     - Circular photo placeholder (gradient circle, 120px)
     - Name (text-h3)
     - Role (text-body-sm, text-secondary)
     - Subtle lift on hover (translateY -4px)
   - 6-8 placeholder team members
   - Staggered fade-in

3. Company Positioning:
   - Centered text section
   - Mission statement: large quote style
   - 3 value pillars in a row (icon, title, description)
   - Simple fade-in

4. Network Scale:
   - Big numbers in a row: "5 Continents", "45+ Markets", "200+ Partners"
   - StatCard style but simpler

5. Partners:
   - Logo grid (grayscale, hover → full opacity)
   - 8-12 placeholder logos (use small gradient rectangles as placeholders)
   - CSS filter: grayscale(100%) opacity(0.4) → grayscale(0%) opacity(1) on hover

=== CONTACT PAGE: src/app/contact/page.tsx ===

THEME: Clean, conversion-focused. Simple lead generation.

LAYOUT: Split — form left (60%), info right (40%)

LEFT SIDE — Contact Form (use react-hook-form):
  Fields:
  - Full Name (text, required)
  - Email (email, required, validated)
  - Company Name (text)
  - Service Interest (select dropdown): Audio, eCommerce, Mobile Apps, Casinos, Other, Not Sure
  - Budget Range (select): Under $10K, $10K-$50K, $50K-$100K, $100K+, Prefer Not to Say
  - Message (textarea, 4 rows)
  - Submit button: "Send Message →" (primary variant)
  
  Styling:
  - Each input: dark background (var(--bg-tertiary)), border var(--border-subtle)
  - Focus: border accent-primary, subtle glow
  - Labels: text-caption style above each field
  - Error messages: small red text below field
  - Success state: fade out form, show "Thank you! We'll be in touch within 24 hours."
  
  Submission:
  - For now, just console.log the form data and show success state
  - Add TODO comment for WordPress REST API or email service integration

RIGHT SIDE — Contact Information:
  - "Get in Touch" heading
  - Email: hello@vantorventures.com (with copy-to-clipboard icon)
  - Phone: +1 (555) 000-0000
  - Address: placeholder
  - Social links: LinkedIn, Twitter, Instagram (icon links)
  
  Booking CTA:
  - Separate glassmorphism card below contact info
  - "Prefer a call?"
  - "Book a Strategy Session →" button (outline variant)
  - Placeholder link (calendly.com or similar)

STICKY CTA:
- Fixed bottom bar (full width, glassmorphism background)
- Text: "Ready to start?" + "Book a Call" button
- Only shows after scrolling past 50vh
- Close (X) button

Verify: All 5 remaining pages render correctly. Contact form validates and shows success state. About page has minimal animations. Casino page has gold accent theme. Responsive on all breakpoints.
```

---

## PROMPT 9 — Page Transitions & Loading States

```
Add page transitions, loading states, and polish to the Vantor Ventures website.

=== src/components/layout/PageTransition.tsx ===

"use client" component wrapping page content with GSAP-powered transitions.
- On route change: fade out current page (opacity 0, slight translateY up), then fade in new page
- Duration: 0.4s out, 0.4s in
- Use Next.js usePathname() to detect route changes
- Wrap all page content in this component (apply in layout.tsx)
- Add a thin loading bar at the top (accent-primary) during transition

=== src/app/loading.tsx ===

Global loading state:
- Full viewport, centered
- Vantor logo text "V" with pulse animation
- Loading bar below (shimmer animation)
- Background: var(--bg-primary)

=== src/app/not-found.tsx ===

Custom 404 page:
- Stadium "empty seats" vibe
- Large "404" in text-hero size, gradient text
- "This page is out of play" subtitle
- "Return Home →" CTA button
- Subtle floating particle effect

=== POLISH CHECKLIST ===

Go through each page and ensure:

1. All text animations (TextReveal) fire correctly on scroll — not too early, not too late (start: "top 80%")
2. StatCard numbers count up only once (trigger: once: true)
3. Parallax effects are smooth, not jittery
4. All hover effects are smooth (use transition, not animation)
5. Mobile menu closes when a link is clicked
6. Active nav link highlights correctly on each page
7. FloatingCTA appears after scrolling, can be dismissed
8. Scroll-to-top on page navigation
9. Footer is always at the bottom (even on short pages — use min-height on main)
10. No horizontal scroll on any viewport
11. All images/placeholders have proper aspect ratios
12. Focus states work for keyboard navigation
13. prefers-reduced-motion disables all GSAP animations and CSS keyframes
14. No GSAP memory leaks — all contexts cleaned up on unmount

Verify: Navigate between all pages — transitions should be smooth. 404 page works. Loading state shows briefly. No console errors.
```

---

## PROMPT 10 — SEO, Performance & Metadata

```
Implement SEO best practices and performance optimization across the entire Vantor Ventures website.

=== PAGE METADATA (each page's metadata export) ===

Homepage:
- Title: "Vantor Ventures | Premium Media Buying & Entertainment Ecosystem"
- Description: "Vantor Ventures delivers immersive media buying solutions across Audio, eCommerce, Mobile Apps, and Casino verticals with data-driven performance marketing."

Audio:
- Title: "Audio Advertising | Vantor Ventures"
- Description: "Programmatic audio, podcast sponsorship, and streaming campaigns that drive measurable results. 2.1M+ daily audio impressions delivered."

eCommerce:
- Title: "eCommerce Performance Marketing | Vantor Ventures"
- Description: "Data-driven eCommerce campaigns delivering 4.8x ROAS. Social commerce, search, marketplace, and retargeting at scale."

Mobile Apps:
- Title: "Mobile App Marketing | Vantor Ventures"
- Description: "Drive app installs and engagement at scale. 15M+ installs driven with $0.42 average CPI and 67% day-7 retention."

Casinos:
- Title: "Casino & iGaming Marketing | Vantor Ventures"
- Description: "Compliant, high-performance casino campaigns across 45+ regulated markets. $42M monthly spend managed with 99.2% compliance."

Other:
- Title: "Extended Services | Vantor Ventures"
- Description: "Audience clipping, programmatic display, CTV, native advertising, and more. Modular performance marketing beyond the verticals."

About:
- Title: "About Us | Vantor Ventures"
- Description: "Meet the team behind Vantor Ventures. A full-spectrum media buying powerhouse operating across 45+ markets and 5 continents."

Contact:
- Title: "Contact Us | Vantor Ventures"
- Description: "Start your next high-performance campaign. Contact Vantor Ventures for a strategy session."

=== OPEN GRAPH & TWITTER CARDS ===

For each page, add openGraph and twitter metadata:
- og:type: "website"
- og:site_name: "Vantor Ventures"
- og:image: "/images/og-default.jpg" (1200×630 placeholder)
- twitter:card: "summary_large_image"

=== JSON-LD STRUCTURED DATA ===

Add to layout.tsx (global):
```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Vantor Ventures",
  "url": "https://vantorventures.com",
  "description": "Premium media buying and entertainment ecosystem",
  "sameAs": ["https://linkedin.com/company/vantorventures", "https://twitter.com/vantorventures"]
}
```

Add BreadcrumbList to each sub-page.

Add Service schema to each vertical page.

=== src/app/sitemap.ts ===

Generate sitemap with all 8 pages:
- Priority: homepage 1.0, verticals 0.8, about 0.7, contact 0.6
- changeFrequency: weekly for verticals, monthly for about/contact

=== src/app/robots.ts ===

Allow all crawlers, reference sitemap URL.

=== PERFORMANCE OPTIMIZATION ===

1. next.config.ts:
   - Add security headers (X-Frame-Options, X-Content-Type-Options, Referrer-Policy, CSP)
   - Image optimization: formats ['image/avif', 'image/webp']
   - Remote patterns for WordPress domain

2. Dynamic imports for heavy components:
   - WaveformAnimation
   - GeoMap
   - FloatingDevice
   - Any canvas/particle effects
   Use: const Component = dynamic(() => import('./Component'), { ssr: false })

3. Font optimization:
   - Subset Inter and Outfit to latin only
   - Use display: 'swap'
   - Preload the font files

4. Image optimization:
   - All images use next/image with proper width/height
   - Hero images: priority={true} for LCP
   - Below-fold images: lazy loading (default)

5. CSS optimization:
   - Use content-visibility: auto on below-fold sections
   - Contain: layout style paint on heavy components

6. Bundle analysis:
   - Add @next/bundle-analyzer as dev dependency
   - Create analyze script in package.json

Verify: Run `npm run build` — check for build errors. Check generated HTML has correct meta tags. Verify sitemap.xml and robots.txt routes work.
```

---

## PROMPT 11 — WordPress Headless CMS Integration

```
Set up the WordPress headless CMS integration layer for Vantor Ventures.

=== src/types/wordpress.ts ===

Define TypeScript interfaces for all WordPress data:

```typescript
interface WPImage {
  sourceUrl: string;
  altText: string;
  mediaDetails: {
    width: number;
    height: number;
  };
}

interface WPMetric {
  label: string;
  value: string;
  suffix: string;
  icon?: string;
  pageAssignment: string; // "homepage" | "audio" | "ecommerce" etc.
}

interface WPCaseStudy {
  id: string;
  title: string;
  slug: string;
  featuredImage: WPImage;
  clientName: string;
  category: "audio" | "ecommerce" | "mobile-apps" | "casinos" | "other";
  description: string;
  results: string;
  metrics: WPMetric[];
}

interface WPTeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: WPImage;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
  };
}

interface WPService {
  id: string;
  title: string;
  description: string;
  icon: string;
  verticalPage: string;
  accentColor: string;
}

interface WPGlobalSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  socialLinks: {
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}

interface WPPageContent {
  title: string;
  heroHeadline: string;
  heroDescription: string;
  heroLabel: string;
  sections: WPSection[];
}

interface WPSection {
  type: string;
  heading: string;
  content: string;
  items: any[];
}
```

=== src/lib/wordpress.ts ===

WordPress GraphQL client:

```typescript
import { GraphQLClient } from 'graphql-request';

const endpoint = process.env.WORDPRESS_GRAPHQL_URL || 'https://cms.vantorventures.com/graphql';

const client = new GraphQLClient(endpoint, {
  headers: {
    // Add auth header if needed
  },
});

// Fetcher with error handling and caching
async function fetchAPI<T>(query: string, variables?: Record<string, any>): Promise<T> {
  try {
    const data = await client.request<T>(query, variables);
    return data;
  } catch (error) {
    console.error('WordPress GraphQL Error:', error);
    throw new Error('Failed to fetch data from WordPress');
  }
}

// Exported data fetching functions
export async function getHomepageData() { ... }
export async function getCaseStudies(category?: string) { ... }
export async function getTeamMembers() { ... }
export async function getMetrics(page?: string) { ... }
export async function getServices() { ... }
export async function getGlobalSettings() { ... }
export async function getPageContent(slug: string) { ... }
```

=== src/lib/queries.ts ===

All GraphQL query strings:

```graphql
# Get all case studies
query GetCaseStudies($category: String) {
  caseStudies(where: { category: $category }) {
    nodes {
      id
      title
      slug
      featuredImage { node { sourceUrl altText mediaDetails { width height } } }
      caseStudyFields {
        clientName
        category
        description
        results
        metrics { label value suffix }
      }
    }
  }
}

# Get team members
query GetTeamMembers {
  teamMembers(first: 20) {
    nodes {
      id
      title
      teamMemberFields {
        role
        bio
        photo { sourceUrl altText }
        linkedin
        twitter
      }
    }
  }
}

# Get metrics by page
query GetMetrics($page: String) {
  metrics(where: { pageAssignment: $page }) {
    nodes {
      metricFields {
        label
        value
        suffix
        icon
      }
    }
  }
}

# Get global settings (from ACF options page)
query GetGlobalSettings {
  acfOptionsGlobal {
    globalSettings {
      companyName
      tagline
      email
      phone
      address
      linkedin
      twitter
      instagram
    }
  }
}
```

=== INTEGRATION INTO PAGES ===

For each page, update to fetch data from WordPress:
- Use Next.js Server Components for data fetching (no "use client" on pages)
- Use ISR: export const revalidate = 60 (revalidate every 60 seconds)
- Add fallback data for when CMS is unreachable (so site doesn't break)
- Pass CMS data as props to client components

Example pattern for homepage:
```typescript
// src/app/page.tsx
import { getHomepageData, getCaseStudies, getMetrics } from '@/lib/wordpress';

// Fallback data
const FALLBACK_METRICS = [
  { label: "Monthly Impressions", value: "250M+", suffix: "+" },
  // ...
];

export const revalidate = 60;

export default async function HomePage() {
  let metrics, caseStudies;
  
  try {
    [metrics, caseStudies] = await Promise.all([
      getMetrics('homepage'),
      getCaseStudies(),
    ]);
  } catch {
    metrics = FALLBACK_METRICS;
    caseStudies = FALLBACK_CASE_STUDIES;
  }
  
  return (
    <>
      <HeroSection />
      <StatsSection metrics={metrics} />
      <CaseStudySection studies={caseStudies} />
      {/* ... */}
    </>
  );
}
```

Apply this pattern to ALL pages:
- Homepage: metrics, case studies, services
- Vertical pages: page-specific metrics, case studies filtered by category
- About: team members, global settings
- Contact: global settings (email, phone, etc.)

=== WORDPRESS SETUP INSTRUCTIONS (for reference) ===

Document in a README section what WordPress plugins and CPTs need to be configured:

Required WordPress Plugins:
1. WPGraphQL — Exposes GraphQL endpoint at /graphql
2. Advanced Custom Fields (ACF) Pro — Custom field management
3. WPGraphQL for ACF — Exposes ACF fields in GraphQL
4. WP REST Cache — API caching

Custom Post Types to register:
1. "case_study" — Case Studies
2. "team_member" — Team Members
3. "metric" — Performance Metrics
4. "service" — Services

ACF Field Groups:
- Case Study Fields: clientName, category, description, results, metrics (repeater)
- Team Member Fields: role, bio, photo, linkedin, twitter
- Metric Fields: label, value, suffix, icon, pageAssignment
- Service Fields: description, icon, verticalPage, accentColor
- Global Settings (options page): companyName, tagline, email, phone, address, socialLinks

Verify: The project still builds without a real WordPress instance (fallback data should render). No TypeScript errors. Data fetching functions are properly typed.
```

---

## PROMPT 12 — Final Assembly, Testing & Deployment Prep

```
Final assembly, integration testing, and deployment preparation for Vantor Ventures.

=== INTEGRATION TEST CHECKLIST ===

Go through every page and fix any remaining issues:

1. HOMEPAGE:
   - [ ] All 7 sections render in correct order
   - [ ] Hero text reveal animation fires
   - [ ] Stats count up on scroll (once only)
   - [ ] Service cards link to correct vertical pages
   - [ ] Case study cards display correctly
   - [ ] Final CTA section renders with gradient text
   - [ ] No horizontal overflow

2. AUDIO PAGE:
   - [ ] Waveform animation plays smoothly
   - [ ] Cyan accent color applied correctly
   - [ ] Process flow timeline renders
   - [ ] Page-specific metrics display

3. ECOMMERCE PAGE:
   - [ ] Orange accent theme applied
   - [ ] Floating product card elements visible
   - [ ] Metric bars animate on scroll

4. MOBILE APPS PAGE:
   - [ ] Green accent theme applied
   - [ ] Floating device component renders with 3D perspective
   - [ ] Device bobs gently (float animation)

5. CASINOS PAGE:
   - [ ] Gold accent theme applied
   - [ ] Warmer background tone
   - [ ] GeoMap renders with pulsing dots
   - [ ] Dot hover shows tooltip

6. OTHER PAGE:
   - [ ] Purple accent theme
   - [ ] Masonry grid layout works
   - [ ] Concentric reach circles render

7. ABOUT PAGE:
   - [ ] Minimal animations only (fade-in)
   - [ ] Team grid responsive (3→2→1 columns)
   - [ ] Partner logos grayscale → color on hover

8. CONTACT PAGE:
   - [ ] Form validates all fields
   - [ ] Error messages show correctly
   - [ ] Success state displays after submit
   - [ ] Sticky bottom CTA appears after scroll
   - [ ] Booking CTA card renders

9. GLOBAL:
   - [ ] Header: transparent → glass on scroll
   - [ ] Header: hide on scroll down, show on scroll up
   - [ ] Mobile menu: opens, closes, links work, closes on link click
   - [ ] Footer renders on all pages
   - [ ] Page transitions work between all routes
   - [ ] FloatingCTA appears and can be dismissed
   - [ ] No GSAP console warnings
   - [ ] prefers-reduced-motion disables animations
   - [ ] Keyboard navigation works (tab order, focus states)
   - [ ] No layout shift (CLS)

=== RESPONSIVE BREAKPOINT TESTING ===

Test each page at these widths:
- 375px (iPhone SE)
- 414px (iPhone 14)
- 768px (iPad)
- 1024px (iPad landscape)
- 1440px (laptop)
- 1920px (desktop)

Fix any overflow, text truncation, or layout breaking issues.

=== PERFORMANCE CHECKLIST ===

- [ ] Run `npm run build` — no errors
- [ ] Check build output — no pages over 200KB first load JS
- [ ] Verify dynamic imports work (WaveformAnimation, GeoMap, FloatingDevice)
- [ ] Images use next/image with proper dimensions
- [ ] Fonts preloaded and subset to latin
- [ ] No unused CSS or JS imports

=== DEPLOYMENT PREP ===

Create/update these files:

1. README.md — Project overview, setup instructions, environment variables, WordPress setup guide, deployment instructions

2. .env.example — Template for required environment variables:
   NEXT_PUBLIC_WORDPRESS_URL=
   WORDPRESS_GRAPHQL_URL=
   NEXT_PUBLIC_SITE_URL=

3. Ensure .gitignore includes:
   node_modules, .next, .env.local, .env

4. package.json scripts:
   - dev: next dev
   - build: next build
   - start: next start
   - lint: next lint
   - analyze: ANALYZE=true next build (if bundle analyzer installed)

=== VERCEL DEPLOYMENT CONFIG (if using Vercel) ===

Create vercel.json:
```json
{
  "framework": "nextjs",
  "regions": ["iad1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "origin-when-cross-origin" }
      ]
    }
  ]
}
```

Verify: Full build passes. All pages accessible. Ready for deployment.
```

---

## Post-Build: Recommended Antigravity Skill Runs

After completing all 12 phases, run these Antigravity skills for final quality assurance:

| Order | Command to Type | Purpose |
|---|---|---|
| 1 | "Run an accessibility audit on the project" | Triggers `a11y-audit` — checks WCAG 2.2 AA compliance |
| 2 | "Run an SEO audit on all pages" | Triggers `seo-audit` — validates meta tags, headings, schema |
| 3 | "Add schema markup for Organization, Service, and BreadcrumbList" | Triggers `schema-markup` — adds JSON-LD |
| 4 | "Profile performance and check Lighthouse scores" | Triggers `performance-profiler` — Core Web Vitals |
| 5 | "Do an adversarial code review of the entire codebase" | Triggers `adversarial-reviewer` — finds blind spots |
| 6 | "Optimize the contact form for lead generation conversions" | Triggers `form-cro` — conversion optimization |
| 7 | "Write copy for the homepage hero, positioning, and CTA sections" | Triggers `copywriting` — professional marketing copy |
| 8 | "Set up environment variables securely" | Triggers `env-secrets-manager` — .env management |

---

## WordPress Asset Integration Notes

Since you want to use assets from WordPress:

1. **Images**: All images (team photos, case study images, partner logos, hero backgrounds) should be uploaded to WordPress Media Library. The Next.js `<Image>` component will pull them via the WordPress URL configured in `next.config.ts` remote patterns.

2. **Content**: All editable text (headlines, descriptions, metric values, CTA copy) comes from WordPress via WPGraphQL. Editors can update content in wp-admin and changes appear on the site within 60 seconds (ISR revalidation).

3. **Videos**: If you add background videos (e.g., hero section), upload to WordPress and reference the URL. Use `<video>` tag with `autoPlay`, `muted`, `loop`, `playsInline` attributes.

4. **SVGs/Icons**: These are better stored in the Next.js project itself (in `public/` or as React components) for performance. Only dynamic icons should come from WordPress.

5. **Fonts**: Keep fonts in the Next.js project via `next/font`. Don't load fonts from WordPress.

---

## Quick Reference: File Count Summary

| Category | Files | Purpose |
|---|---|---|
| Pages | 10 | 8 routes + loading + 404 |
| Layout Components | 4 | Header, Footer, SmoothScroll, PageTransition |
| UI Components | 10 | Button, StatCard, CaseStudyCard, etc. |
| Homepage Sections | 7 | Hero through CTA |
| Vertical Components | 5 | VerticalHero, ProcessFlow, Waveform, Device, GeoMap |
| About Components | 2 | TeamGrid, PartnersCarousel |
| Contact Components | 2 | ContactForm, BookingCTA |
| Hooks | 5 | useScrollAnimation, useTextReveal, useParallax, useCountUp, useMouseGlow |
| Lib | 3 | animations, wordpress, queries |
| Styles | 2 | globals.css, animations.css |
| Types | 1 | wordpress.ts |
| Config | 4 | next.config, .env, tsconfig, vercel.json |
| **Total** | **~55 files** | |
