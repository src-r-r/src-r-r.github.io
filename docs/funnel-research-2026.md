# Funnel & CRO Research Notes — December 2026

**Purpose:** expert research on how to build a proper conversion funnel for a
solo AI/automation consultant site, to inform the gap analysis
(`docs/funnel-gap-analysis-2026.md`) and the strategy playbook (`AGENTS.md`).

**Method:** ~15 targeted web searches across consultant-funnel design,
evidence-based CRO, funnel-stage frameworks, CTA copy, lead magnets,
email capture, local SEO, and AI-search (GEO) optimization. Findings below
are distilled, tagged with their source topic. Evidence quality matters:
where a finding comes from a single case study or a weak test, it says so.

## Source list (by topic)

| # | Topic | What it contributed |
|---|-------|---------------------|
| S1 | Consultant funnel design (lead magnets, applications) | Application > email opt-in; magnet must pre-qualify |
| S2 | Gatedleads: best lead-magnet format for consultants | Self-assessment/audit > generic ebook; shows *how you think* |
| S3 | Funnelbox: 30 CTAs for coaches/consultants | CTA wording by stage; "Apply" for high-ticket; test ideas |
| S4 | Evidence-based CRO (grade-A findings) | What actually moves conversion; what didn't hold up |
| S5 | TOFU/MOFU/BOFU frameworks (mid-size SMBs) | Pass-through rates per stage; the mid-funnel measurement gap |
| S6 | Low-traffic A/B testing limits | 100–1,000 visits/wk → only 18–114% lifts detectable in 3 mo |
| S7 | Lubble CRO case study | 5.03% → 14.24% sitewide; click-to-call ~25% vs callback ~10% |
| S8 | Sticky CTA case study (eCommerce) | +252.9% mobile order completions; mobile-only rollout |
| S9 | Email capture best practice (Mailchimp-style guidance) | Minimize fields; exit-intent popups |
| S10 | AIDA copywriting | Headline's job is to earn the next line, not sell the offer |
| S11 | Collabas: AI automation agency website that converts (2026-09) | Five clarity points; outcome-first over tool-first; hero test |
| S12 | Local SEO / Google Business Profile | Complete + accurate GBP is the local baseline |
| S13 | Google Search Central AI-optimization guide (2026-12-02) | llms.txt & machine-readable files: neither help nor hurt — don't build GEO around them |

## 1. Funnel architecture

- The standard model is **TOFU → MOFU → BOFU**, and each stage is judged by
  its **pass-through rate** to the next stage (visitors who reach the next
  step ÷ visitors who reached this step). A funnel "works" when each stage's
  job is unambiguous: TOFU attracts the right problem-aware visitor, MOFU
  builds belief (proof, skills, FAQ, social proof), BOFU removes friction
  from the one conversion action.
- **Common mid-size failure mode (S5):** heavy TOFU investment (content,
  SEO, social) with *no MOFU measurement* — you can't say which content
  actually feeds conversations, so all optimization effort goes to the top.
  Fix: count visitors at each funnel step (we have Umami) and review monthly.
- **Testing limits (S6):** at 100–1,000 visitors/week, an A/B test running
  3 months can only detect lifts of ~18–114%. Smaller changes are
  statistically invisible. **Implication for a low-traffic consultant
  site: prioritize structural fixes** (does the funnel have every step? is
  the conversion path obvious? is friction removed?) **over micro-
  optimization** (button color, copy variants). Do 5-person usability
  checks instead of A/B tests.

## 2. Consulting-specific funnel design

- **The lead magnet must pre-qualify the ideal client**, not just collect
  emails. An unqualified list of emails is a liability for a solo
  consultant (time spent chasing non-fit leads). (S1)
- **An application beats a simple email opt-in.** A short application form
  (name, business, what they want, budget/timeline) *qualifies before the
  call* and creates investment — the person has already done work toward
  the conversation. (S1, S3)
- **Best magnet format for a consultant (S2):** a self-assessment or audit
  built from your actual methodology outperforms a generic guide/ebook,
  because it demonstrates *how you think* — which is what the client is
  actually deciding whether to pay for. **Practical translation:** the free
  consultation *is* the audit. Frame it as such in every CTA: "free
  automation audit — you leave with a written scope and fixed quote."
- **CTA wording by stage (S3):**
  - Decision phase (visitor is ready): direct, clear, concrete —
    *"Book a 30-min strategy call"*. Concrete beats vague.
  - High-ticket / exclusive offer: *"Apply now (2 min)"* signals
    exclusivity and pre-qualifies.
  - Vague CTAs ("Get in touch", "Hire me") are fine as *secondary* email
    options, weak as the *primary* decision action.
- **AIDA (S10):** the headline's job is to *earn the next line*, not to
  sell the whole offer. Subhead carries the outcome + who it's for.

## 3. Grade-A CRO evidence — what holds up, what doesn't

**Holds up (S4):** fast first screen (above the fold loads and makes
sense immediately), concise scannable copy, short forms with visible
labels, credible/consistent design, and preselected recommended option in
multi-choice forms.

**Did NOT hold up (S4):** decoy pricing tiers, "fewer options always
converts better", and strong anchoring/social-proof effects — anchoring
and social proof have *modest* real effects, not the big ones folklore
claims.

**Case studies:**
- **Lubble (services, S7):** sitewide CRO 5.03% → 14.24%. Detail worth
  noting: **click-to-call converted ~25% vs ~10% for callbacks** — in
  services, a direct phone path beats "request a callback" forms.
  (Adding a phone number is a user-side data decision; flagging here.)
- **Sticky CTA (S8):** +252.9% mobile order completions in an eCommerce
  case; rollout was *mobile-only* first — the mobile path was the weakest
  link. Lesson: a persistent, low-friction CTA on mobile is high-leverage
  for small sites where mobile dominates social-referred traffic.
- **Email capture (S9):** minimize fields (name + email max), visible
  labels, and exit-intent popups when a popup is used. For a consultant
  funnel, the *application form* replaces generic email capture entirely
  (see §2) — a popup collecting unqualified emails would add nothing.

## 4. Search visibility (SEO + GEO)

- **Google Business Profile (S12):** for local service queries
  ("AI consultant Portland", "automation consultant near me"), a complete,
  accurate, active GBP (category, services, reviews, photos) is the local
  baseline. It feeds the map pack *and* is a trust surface for people who
  find the site. **Status: user-side action, out of scope for the site
  codebase.**
- **GEO / AI-search visibility (S13, Google Search Central 2026-12-02):**
  Google's official AI-optimization guidance is explicit: `llms.txt` and
  machine-readable summary files **neither help nor hurt** Google
  visibility. The guidance that *does* matter: clear, complete,
  well-structured content answering real questions (we have this: FAQ page
  with FAQPage JSON-LD, skills page, testimonials). Don't build GEO work
  around llms.txt; do keep content factual, attributable, and complete.
- **Implication:** the SEO/GEO layer is already at a good state
  (`docs/seo-geo-analysis-2026.md` P0–P1 done). The remaining leverage is
  in the funnel itself, not in search metadata.

## 5. What this means for damngood.tech (synthesis)

Ranked by expected impact on the real problem (low traffic, social-refer,
0 bookings from 10 contact-page visits):

1. **Every page needs the decision CTA** — "Book a free 30-minute call"
   (booking link), not just the contact page. Primary = booking, secondary
   = email. (S3, S11)
2. **Homepage hero must lead with outcome + who it's for + concrete CTA**,
   with pricing visible early (already present — keep it, and tie the CTA
   to it). (S10, S11)
3. **Frame the free consultation as the audit** — "you leave with a written
   scope and fixed quote" is the strongest pre-qualification + value
   promise available to this site without building a new lead-magnet
   product. (S2)
4. **MOFU pages need exits to BOFU** — testimonials, skills, FAQs, and
   projects pages currently end in dead ends or weak CTAs; each should
   end with the booking CTA. (S5)
5. **Mobile sticky CTA** — traffic is social-refered (mobile-heavy); a
   persistent "Book a free call" bar on mobile is the single highest-
   leverage UI change. (S8)
6. **Keep structural measurement** — count pageviews per funnel step in
   Umami monthly; at this traffic volume A/B testing is not viable. (S6)
7. **No email-capture popup** — it would collect unqualified emails and
   add friction; the booking application is the correct capture. (S2, S9)

## 6. Constraints honored

- Brand flavor: bold, casual, "supercharge"-style copy; yellow/orange on
  black. All copy suggestions must stay in-voice.
- Pricing: from $999/workflow or agent; from $1,299/website; free
  1-hour consultation. Keep exact figures.
- No plaintext email in any shipped asset (base64 + JS mailto builder).
- Booking link: Proton hash-fragment URL; user must verify end-to-end.

