# AGENTS.md — Strategy & Content Playbook for damngood.tech

**Mission:** make damngood.tech the top site for **AI & automation** — the
site a business owner lands on (from Google, AI search, or a social comment
link) and books a call with, without leaving the site.

**Owner:** Jordan Hewitt — Damn Good Technology, Portland, OR.
15+ years: Linux servers, APIs, databases. Now: custom AI agents, workflow
automation (Zapier/Make/n8n/APIs), and websites for small businesses.

This file is the playbook for agents (and humans) editing this repo. It
encodes *why* the site is shaped the way it is, so changes reinforce the
funnel instead of quietly breaking it. Background:
`docs/funnel-research-2026.md`, `docs/funnel-gap-analysis-2026.md`,
`docs/seo-geo-analysis-2026.md`.

---

## 1. The funnel (the thing everything serves)

```
TOFU  / , /pages/resources/          → right problem-aware visitor arrives
MOFU  /pages/skills/ /pages/faqs/ /pages/projects/ /pages/testimonials/
                                   → belief: skills, proof, answers, depth
BOFU  /pages/contact/                → one conversion: book the free call
```

Rules:

1. **The booking link is the primary conversion, sitewide.** The Proton
   booking URL (`https://calendar.proton.me/bookings#TjkTr-...`) must appear
   on the homepage hero, the homepage pricing/consultation section, the
   contact page, and as the closing CTA block of every MOFU page
   (skills, faqs, projects, testimonials, resources). Email `mailto:`
   links are always the *secondary* path.
2. **Primary CTA label: "Book a Free 30-Minute Call."** Concrete, direct,
   and it states the time cost (which removes hesitation). Never use vague
   labels ("Hire Me", "Get In Touch", "Let's Get Started") for a primary
   decision CTA.
3. **The free consultation is the audit.** Every mention of the free call
   should carry the value promise: *you leave with a written scope and
   fixed quote.* That is the lead magnet — do not add email popups or
   generic lead-magnet pages instead (see §5, non-decisions).
4. **No page may end without a booking exit.** Every page's last content
   block is the booking CTA (or, for 404, the email fallback).
5. **Measure by counting steps, not by A/B testing.** At ~100–1,000
   visitors/week, A/B tests can only detect 18–114% lifts in 3 months —
   structural fixes only. Umami is the instrument:
   - Funnel steps: `/` → MOFU pages → `/pages/contact/`
   - Conversion event: `cta_book_chat` (plus `cta_email` for the secondary
     path). New CTAs get a `data-umami` attribute using the `cta_*`
     convention and must be tracked in `src/assets/scripts/dgtstatic/global.ts`
     delegation (no per-page script needed).

## 2. Brand voice

- **Bold, casual, direct.** "Supercharge", "damn good", plain-talk. Short
  sentences. The owner speaks, not a corporation.
- **Yellow/orange on black** is the visual identity; Bulma + Tailwind
  utilities; `btn btn-primary` is the CTA button class.
- **Outcome-first, tool-second.** Copy leads with the client's outcome
  (less repetitive work, faster answers, a website that wins customers);
  tools (n8n, Zapier, LLMs) appear as *how*, never as the headline.
- **Never fabricate.** No invented client names, no fake case studies, no
  "trusted by" lists. Proof = real testimonials (LinkedIn), real
  projects (`src/_data/projects.json`), real years of experience. If
  client case-study data exists, it goes into `projects.json` and shows up
  on `/pages/projects/` — the loop is data-driven, so adding entries is a
  data edit, not a template edit.
- **Pricing is public and concrete — keep the exact figures:**
  from **$999** per workflow or agent; from **$1,299** per website;
  **free 1-hour consultation**. Concrete numbers build trust with this
  audience; never blur them into "custom pricing".

## 3. Content & positioning

- **Five clarity points** (every page, in some form): what you automate,
  who you help (small businesses), what result you create, why you're
  credible (15+ yrs, skills, testimonials), what the visitor does next
  (book the call).
- **Structure content around the client's problem**, not the toolset. A
  visitor is asking "how do I stop doing X by hand?", not "does he know
  n8n?"
- **FAQs are a MOFU weapon.** Keep `/pages/faqs/` complete and current;
  every new objection that appears in real conversations becomes a Q&A.
  The `src/faqs.liquid` stub preserves the old indexed URL — do not delete
  it.
- **E-E-A-T surfaces:** `/pages/skills/` (depth), `/pages/testimonials/`
  (proof), Person JSON-LD in the base layout, complete contact info.
  Keep them linked to each other and to the booking CTA.

## 4. SEO / GEO guardrails

- **Do NOT add `llms.txt` or machine-readable summary files.** Google
  Search Central's AI-optimization guidance (2026-12-02) says they neither
  help nor hurt visibility. GEO for this site = complete, factual,
  well-structured content answering real questions (FAQ JSON-LD, Review
  JSON-LD, Person JSON-LD) — that already exists; keep it accurate.
- **Local SEO lives off-site:** Google Business Profile (category,
  services, reviews, photos) — user-side, keep it complete and accurate;
  "AI & automation consultant, Portland OR" phrasing in titles/metas is
  already correct.
- **Never ship plaintext email in any built asset.** The address exists
  only as the base64 constant in `global.ts` and is resolved into
  `a.js-mailto` links at runtime. Verification: `grep -r` the built `_site/`
  for the address — must be zero hits.
- Keep canonical/OG/Twitter tags consistent in the base layout; per-page
  `meta_description` and `social_title` must stay specific (page topic +
  name + "AI & automation consultant" + Portland).

## 5. Non-decisions (documented so they don't get "fixed")

| Thing | Decision | Why |
|-------|----------|-----|
| Email capture popup / lead-magnet page | **Don't build** | Unqualified emails are a liability for a solo consultant; the free audit-call is the capture. |
| A/B testing infrastructure | **Don't build** | Traffic too low to detect anything < ~18% lift; structural fixes + step-counting only. |
| `llms.txt` / GEO files | **Don't build** | Officially neutral per Google (2026-12-02). |
| Decoys / pricing-tier tricks | **Don't add** | No grade-A evidence; two honest service lines with real prices beat fake tiers. |
| `/faqs/` stub | **Keep** | Preserves a previously indexed URL via redirect. |
| `_old_code/` | **Ignore** | Not built; historical only. |

## 6. Build & ship

- Dev: `pnpm run dev` (Eleventy + Rollup concurrently, port 8082).
- Build: `pnpm run build` (JS then Eleventy; Vite plugin wipes/rebuilds
  `_site/`, asset hashes change per build).
- Deploy: `pnpm run ship` (build + copy `_site/` → gh-pages). **Only after
  user approval.**
- SEO lint: `pnpm run lint:seo`; spell check: `pnpm run lint:spell`.
- After any CTA/page change: verify (a) no plaintext email in `_site/`,
  (b) `data-umami` attributes intact and unique per CTA type, (c) pages
  render with JSON-LD valid, (d) booking URL present on the required
  surfaces.

## 7. Open items (user-side, tracked in TODO.md)

- Verify Proton booking link end-to-end (hash-fragment URLs break silently).
- Google Business Profile: complete/accurate (local SEO).
- Real client case-study data for `projects.json` (when it exists).
- Rumble channel/video descriptions; Proton inbox filters.
