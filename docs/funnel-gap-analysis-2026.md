# Funnel Gap Analysis — damngood.tech vs. Research Findings

**Date:** December 2026
**Inputs:** `docs/funnel-research-2026.md` (findings F1–F7 below reference it),
full inventory of `src/**/*.liquid`, `src/_data/projects.json`, Umami history
(~10 real sessions on `/pages/contact/` Dec 14, 0 conversions; traffic is
social-refered from FB/LinkedIn comment links).

## Current funnel, as-is

| Page | Primary CTA today | Booking link present? | Verdict |
|------|-------------------|----------------------|---------|
| `/` (homepage) | mailto "Hire Me" (hero) + mailto "Let's Get Started!" (bottom) | ❌ | **Broken funnel top** — highest-traffic page offers no booking path |
| `/pages/contact/` | "Schedule a Chat" (Proton) + mailto | ✅ | The **only** BOFU surface; works, but label is generic |
| `/pages/skills/` | mailto "Let's Get Started!" | ❌ | MOFU dead end |
| `/pages/faqs/` | inline mailto "ask me directly" + mailto button | ❌ | MOFU dead end |
| `/pages/projects/` | **none** (only external "Go To Project" links) | ❌ | MOFU dead end, no exit at all |
| `/pages/testimonials/` | **none** | ❌ | MOFU dead end, no exit at all |
| `/pages/resources/` | **none** (only external YouTube/Medium links) | ❌ | TOFU dead end |
| `/404` | Home + mailto | ❌ | acceptable fallback |
| Nav (all pages) | "Get In Touch" → contact | indirect | label is vague |

**The core structural defect:** the booking link exists on exactly one page,
and it's not the homepage. Every other page ends in an email `mailto:` —
which requires the visitor to leave the site, open a mail client, compose,
and send. A social-refered mobile visitor who found us via a comment link
will almost never do that. This is the 10-visit-0-conversion pattern in one
line.

## Gaps, ranked by expected impact

### G1 — No booking CTA on the homepage (critical)
- F3 ("every page needs the decision CTA"), F1 (decision-phase CTAs are
  direct + concrete).
- The hero CTA is `Hire Me` → mailto. The pricing section ("Schedule a free
  1-hour consultation") CTA is also mailto. The single highest-leverage
  change: primary CTA = Proton booking link, label
  **"Book a Free 30-Minute Call"** (F2 wording), email as secondary.

### G2 — Generic CTA labels sitewide (high)
- F2: vague CTAs ("Hire Me", "Get In Touch", "Let's Get Started!",
  "Schedule a Chat") are weak as primary decision actions.
- Evidence-backed replacement: **"Book a Free 30-Minute Call"** as the
  primary label everywhere the booking link appears; keep email as
  "or email me" secondary. Nav label "Get In Touch" → "Book a Call" (or
  keep as a page link and add a CTA button).

### G3 — MOFU pages are dead ends (high)
- F3: testimonials, skills, faqs, projects, and resources all end without a
  booking exit. Each should end with a booking CTA block. Testimonials and
  projects are the worst — they currently have **no CTA at all**.

### G4 — Free consultation not framed as the audit (medium-high)
- F2: the free 1-hour consultation *is* the audit. Homepage says "Schedule a
  free 1-hour consultation" but never states what the visitor **gets out of
  it**. Adding "— you leave with a written scope and fixed quote"
  pre-qualifies and removes the "what's the point of this call" hesitation.
  This is the lead-magnet substitute that costs nothing to build.

### G5 — No persistent mobile CTA (medium)
- F4: traffic is mobile-heavy (social comment links). A sticky bottom bar
  on mobile ("Book a Free Call") is the highest-leverage UI addition per the
  sticky-CTA case study (+252.9% mobile order completions, mobile-only
  rollout). Keep it subtle: one bar, one button, hidden when the contact
  page is already showing the booking form area.

### G6 — Projects page is thin and off-target (medium)
- All 7 entries are personal open-source projects; none are client work or
  automation outcomes. The page's meta copy says "open-source apps,
  plugins, and tools" — honest, but it doesn't speak to a business owner
  who wants to *automate their business*.
- Options: (a) leave content, add an exit CTA (cheap, do this now); (b)
  later, add a short intro block reframing the projects as proof of
  engineering depth, and add client case-study entries to
  `src/_data/projects.json` when the user supplies them (user-side data).
- **Not in scope of this pass:** fabricating client work is off-brand and
  false; (a) + a data-ready slot for real case studies.

### G7 — Testimonials page has no CTA (medium)
- F3. The page ends after the reviews. Add the standard booking CTA block at
  the bottom. Also: the homepage's "Trusted Expert" section should link to
  this page (verify it does — if it only shows inline quotes, add a "read
  more" link).

### G8 — No email capture / lead magnet (accepted gap, do nothing)
- F5: an email popup would collect *unqualified* emails and add friction;
  the booking call is the correct capture. **Deliberate non-decision** —
  documented so it isn't "fixed" later by well-meaning micro-optimization.

### G9 — llms.txt / GEO files (accepted gap, do nothing)
- F6 (Google Search Central 2026-12-02): neither helps nor hurts. Skip.

### G10 — A/B testing (accepted gap, do nothing)
- F7: at this traffic, A/B tests are statistically invisible (only 18–114%
  lifts detectable in 3 months). Measurement = Umami pageviews per funnel
  step, reviewed monthly. Document the steps to count:
  - TOFU: `/`
  - MOFU: `/pages/skills/`, `/pages/faqs/`, `/pages/projects/`,
    `/pages/testimonials/`, `/pages/resources/`
  - BOFU: `/pages/contact/`
  - Conversion: `cta_book_chat` Umami events

## What already matches best practice (keep)

- FAQ page: complete, 10 questions, FAQPage JSON-LD — strong MOFU surface.
- Contact page: two-track CTA (booking + email), 3-step process, testimonial
  preview, proof points — structurally correct.
- Pricing visible on homepage ($999/workflow-or-agent, $1,299/website,
  free 1-hr consultation) — F1 "concrete beats vague" is already served by
  the numbers; tie the CTA to them.
- SEO/GEO baseline per `docs/seo-geo-analysis-2026.md` — done; no new work.
- Base64 mailto anti-harvest — keep as-is.

## Out of scope (user-side)

- Google Business Profile completion (F6 local SEO).
- Proton booking link end-to-end verification (known silent-failure mode).
- Rumble channel/video description edits; Proton inbox filters.
- Adding real client case-study data to `projects.json` (needs user input).
