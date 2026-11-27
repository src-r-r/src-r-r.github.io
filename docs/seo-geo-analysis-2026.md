# damngood.tech — SEO / GEO Audit & Recommendations

**Date:** 2026-11-27
**Scope:** Why the site is invisible to prospective clients but a billboard for AI-generated coaching outreach. Full diagnosis + prioritized fixes, 2026/2027-ready.
**Method:** Live-site crawl (all 4 pages), DNS inspection, DuckDuckGo index checks (mirrors Google), LinkedIn profile scrape, old Pelican source audit (`_old_code/`), llms.txt v2 spec (rev. 2026-08-10), Chrome Lighthouse agentic-browsing audit docs, 2026 GEO best-practice research.

---

## 1. Executive Summary

**The site you rebuilt in November 2026 effectively does not exist in search yet.** Search engines still serve your *old* Pelican-era pages — all six of which now return **404** — under the old identity: *"Jordan Hewitt | Full Stack Lead … Software App Developer and Tech Lead in Portland, Oregon with over 12 years experience."*

That single fact explains both symptoms:

- **Coaching bots find "you" because they read the old identity** — "Tech Lead", "Portland", "12+ years" — from the still-indexed old page copies *and* from your LinkedIn headline (*"As a tech creation **lead**…"*) and Upwork/Guru profiles. AI-SDR prospecting tools (Apollo, Clay, Instantly, 6sense) build "executive/leadership coaching" lists by matching exactly those keywords. Your new AI & Automation positioning is invisible to them.
- **Clients can't find you** because (a) the only pages ranking for hire-intent queries are dead 404s, (b) for your *new* money queries ("AI automation consultant Portland") you don't rank at all — the SERP is owned by 8–10 local firms (Headwaters, SG1, AutomateNexus, Automation Ace…), and (c) the new site's homepage contains **112 words** of body text — almost nothing for an index or an LLM to latch onto.

**Top 5 fixes (P0):** 301-redirect the 6 dead old URLs, repair `www` (stale CNAME → GoDaddy parking IP), add `/llms.txt`, fix the broken `/hire-me-as-employee` footer link that sits on every page, and add a branded 404. All are low-effort, high-leverage, and unblock everything else.

---

## 2. What's Actually Indexed (Evidence)

`site:damngood.tech` (DuckDuckGo, which mirrors the major indexes) returns **only old Pelican-era URLs**:

| # | Indexed URL | Indexed title | Live status |
|---|-------------|---------------|-------------|
| 1 | `/` (implied) | Jordan Hewitt \| Full Stack Lead | 200 (new home) |
| 2 | `/projects/` | Jordan Hewitt \| Full Stack Lead | **404** |
| 3 | `/testimonials/` | Testimonials - Jordan Hewitt \| Full Stack Lead | **404** |
| 4 | `/faqs/` | Jordan Hewitt \| Full Stack Lead (FAQs) | **404** |
| 5 | `/software-skills/` | Software Skills - … \| Full Stack Lead | **404** |
| 6 | `/hire-me-as-a-freelancer/` | Freelance Hire - … \| Full Stack Lead | **404** |
| 7 | `/hire-me-as-employee/` | Direct Hire - … \| Full Stack Lead | **404** |

Every indexed snippet carries the same meta description: *"Jordan Hewitt is a Software App Developer and **Tech Lead** in Portland, Oregon with over **12 years** experience."*

**None of the four new pages** (`/`, `/pages/resources/`, `/pages/testimonials/`, `/pages/projects/`) appear in the index yet. The brand query `"damngood.tech"` is likewise dominated by the dead old URLs.

A name search for `"Jordan Hewitt" Portland` also surfaces: your Instagram, a 4-year-old collabs.io interview ("Owner of Damn Good Technology"), and — notably — **Evergreen Tile & Construction's "About" page** (a same-name Portland handyman). Your personal-name SERP is noisy; the domain + brand is the reliable identity.

### The competitive SERP for your new positioning

`AI automation consultant Portland` → Headwaters Automation, SG1 Consulting, AutomateNexus, Automation Ace, etc. (8–10 small firms, all with proper service pages, local signals, GBP). **You are not on that page.**

---

## 3. Why Coaching Bots Target You (the "billboard")

The outreach isn't really about your website — it's about a *profile graph* that AI-SDR tools assemble from:

1. **LinkedIn** (`linkedin.com/in/jordan-h-a78122163`): title *"Jordan H. - Damn Good Technology"*, headline *"As a tech creation **lead** I focus on one thing: moving your business forward…"*, location Portland, 500+ connections. "Tech lead" + "Portland" + "10+ yrs" is the textbook ICP for tech-leadership/executive coaching lists.
2. **The still-indexed old site pages** — every one says "Tech Lead in Portland with 12 years experience." Crawlers (and Google's cache) still see that identity.
3. **Freelance-marketplace profiles** (Upwork, Guru, Gun.io) — same "tech lead / senior developer" framing.

The bots don't read your new homepage. They read the entity signals above, generate "I noticed your **leadership**…" copy from the *lead* keyword, and fire. Your website is the least of the billboard's surfaces — but it's the one you can fix fastest, and it determines what a *client* sees when they finally arrive.

**Optional spam lever (P2):** reword the LinkedIn headline to drop "lead" (e.g. *"AI & Automation Consultant | Founder, Damn Good Technology"*) and update the Upwork/Guru headlines to match. This changes what the prospecting tools match on without hurting client-facing search, where "consultant" + "AI automation" is the money language.

---

## 4. Full Problem Inventory

### 4.1 Infrastructure

| # | Issue | Evidence | Impact |
|---|-------|----------|--------|
| 1 | **6 old money URLs 404 with no redirects** | `/projects/`, `/testimonials/`, `/faqs/`, `/software-skills/`, `/hire-me-as-a-freelancer/`, `/hire-me-as-employee/` all 404 | All backlinks, bookmarks, and marketplace profile links from the old era die here; Google re-processes the dead copies slowly; clients clicking old results land on the default GHPages 404 |
| 2 | **`www.damngood.tech` is broken** | CNAME → 162.255.119.219 (GoDaddy parking IP), TLS "Connection reset by peer"; apex A-records → 185.199.108–111.153 (GitHub Pages) are fine | Anyone typing/linking `www.` gets a dead page; some tools and old links use www |
| 3 | **No custom 404 page** | `curl /nonexistent-xyz/` → *"Page not found · GitHub Pages"*; no `404.html` in `_site/` | Brand bleed + zero recovery path for the many dead links in flight |
| 4 | **Broken internal link on every page** | `footer.liquid:78` → `href="/hire-me-as-employee"` (also incorrectly `rel="external"`) — 404 live | Visible "Ways To Hire Me → Directly → More Info" CTA is dead on all 4 pages; crawl waste |
| 5 | **No `/llms.txt`** | `https://damngood.tech/llms.txt` → 404 | AI agents (and Lighthouse's agentic-browsing audit) have to crawl-guess the site; no machine-readable identity/summary |
| 6 | **No calendar CTA** | "Schedule a free 1-hour consultation" → `mailto:` (3 places) | Mailto has the highest friction of any CTA; no booking signal for conversion tracking |

### 4.2 Indexation & content

| # | Issue | Evidence | Impact |
|---|-------|----------|--------|
| 7 | **Old identity still owns the index** | See §2 — all 6 indexed results are old "Full Stack Lead" pages | Search + AI engines associate the domain with the *old* positioning; the new "AI & Automation Expert" identity has ~zero footprint |
| 8 | **Homepage body = 112 words** | Text-only extraction of live home HTML | Nothing to rank for "AI automation consultant Portland"; nothing for an LLM to quote; thin-page risk |
| 9 | **No services/FAQ/case-study pages** | Sitemap = 4 URLs only; old `/faqs/` and `/software-skills/` 404'd, not recreated | FAQ and skills content was your best GEO (AI-citation) real estate — it's gone |
| 10 | **Projects page = 191 words** | Text-only extraction | Case-study equity unused |
| 11 | **Resources page is strong (1,809 words, 75 Medium articles + YouTube, server-rendered)** | Live HTML | ✅ The one asset to build on — but it's a feed index, not topical content |
| 12 | **Positioning mismatch between site and identity signals** | Site: "AI & Automation Expert"; LinkedIn/Upwork/Guru/index: "Tech Lead" | Entity confusion across Google, LinkedIn, and LLMs |

### 4.3 Structured data & entity signals

| # | Issue | Evidence | Impact |
|---|-------|----------|--------|
| 13 | **JSON-LD `Person` is good but incomplete** | Home has Person schema: name, jobTitle, address, 7 `sameAs` — **LinkedIn is missing** from `sameAs` and from the footer | Weaker entity disambiguation vs. the 70+ other "Jordan Hewitt"s; LinkedIn is your single largest identity surface |
| 14 | **No `ProfessionalService`/`LocalBusiness`, `Service`, `FAQPage`, or `BreadcrumbList` schema** | Only 1 JSON-LD block per page | Missed rich-result + AI-answer eligibility |
| 15 | **Title/description fine but not money-keyworded** | `<title>Jordan Hewitt \| Get More Done with Automation & AI</title>`; desc. lacks "consultant", "Portland", "workflows/agents" | Brand-first is OK for a personal brand, but the local + service keywords do the ranking work |

### 4.4 Performance (affects Core Web Vitals → rankings + AI-crawler patience)

| # | Issue | Evidence | Impact |
|---|-------|----------|--------|
| 16 | **9.3 MB hero video with `preload="auto"`** | `src/public/media/bike-hero.mp4` = 9,315,867 bytes; `index.liquid:8-18` | On 4G that's ~2–4s of the first megabyte budget before the H1 even paints; LCP/CWV hit, mobile-first indexation hurt (poster `bike-hero-poster.jpg` is only 109 KB — a poster-first strategy is viable) |
| 17 | TTFB is fine | Local DNS (192.168.2.1) inflates measurements; GHPages edge is healthy | ✅ Not a server problem — don't chase it |

### 4.5 What's already working ✅

- HTTPS + HTTP→HTTPS 301 correct; canonicals + OG tags on every page; `og-image.png` present (105 KB).
- `robots.txt` clean, sitemap referenced; sitemap lists all 4 real URLs.
- Resources page server-renders 75 Medium articles + YouTube feed — real crawlable content.
- JSON-LD Person with `sameAs` — solid foundation to extend.
- `scripts/seo.ts` lint already exists in the repo — hook new rules (llms.txt presence, redirect map, schema checks) into it.

---

## 5. Recommendations (Prioritized)

### P0 — Infrastructure fixes (do this week; unblocks everything)

**P0.1 — Redirect the 6 dead old URLs.** GitHub Pages can only express a single 301 via the `404.html` `Location:` header trick, so the robust static-site pattern is **redirect stub pages** at each old path: a tiny HTML file with `noindex` + `canonical` pointing at the new location + an instant `<meta http-equiv="refresh">` (optionally a 1-line JS). Create as 11ty pages so the build owns them:

| Old URL (404 now) | Target | Rationale |
|---|---|---|
| `/projects/` | `/pages/projects/` | Direct successor |
| `/testimonials/` | `/pages/testimonials/` | Direct successor |
| `/faqs/` | `/pages/faqs/` **← recreate as a real page (P1.4)** | FAQ content is the best AI-citation real estate you had |
| `/software-skills/` | `/pages/skills/` **← recreate (P1.4)** | Skills/stack page matched "hire developer with X" queries |
| `/hire-me-as-a-freelancer/` | `/` (or new `/pages/hire/`) | Hire-intent URL — keep it alive |
| `/hire-me-as-employee/` | `/` (or new `/pages/hire/`) | Hire-intent URL — keep it alive; **also fixes the broken footer link** |

Each stub: `<meta name="robots" content="noindex">`, `<link rel="canonical" href="https://damngood.tech<TARGET>">`, `<meta http-equiv="refresh" content="0; url=<TARGET>">`. Once the new FAQ/skills pages exist, these become true 1:1 redirects.

**P0.2 — Fix `www`.** At the registrar (registrar-servers.com / GoDaddy): add DNS record `www CNAME → damngood.tech.github.io`. The repo `CNAME` file already has the apex; the www record is missing/stale (pointing at old hosting's 162.255.119.219). Verify with `dig +short www.damngood.tech` → should return `damngood.tech.github.io` and then 185.199.x.x, and `curl -sI https://www.damngood.tech/` → 200.

**P0.3 — Add `/llms.txt` (v2 spec, rev. 2026-08-10).** Static file at `src/llms.txt` (copied to output root). Draft:

```markdown
# Jordan Hewitt — Damn Good Technology

> Portland, OR. AI & automation consultant for small and mid-sized businesses:
> custom AI agents, workflow automation (Zapier/Make/n8n/APIs), and
> customer-facing websites. 15+ years shipping software. From $999 per
> workflow or agent; free 1-hour consultation.

- [About / Services](https://damngood.tech/): What Damn Good Technology does — AI agents, workflow automation, websites.
- [Projects](https://damngood.tech/pages/projects/): Selected work and case studies.
- [Testimonials](https://damngood.tech/pages/testimonials/): Client feedback; LinkedIn/Upwork/Guru profiles.
- [FAQs](https://damngood.tech/pages/faqs/): Pricing, process, tech stack, working together.
- [Resources](https://damngood.tech/pages/resources/): 75+ articles (Medium) and videos (YouTube @DamnGoodTech) on AI, automation, and engineering.
- [Book a consultation](mailto:jordan@damngood.tech): jordan@damngood.tech — free 1 hour.

Contact: jordan@damngood.tech
SameAs: LinkedIn, YouTube, Medium, GitHub (src-r-r), Upwork, Guru, Gun.io, X, Rumble, Mastodon
```

(Update as P1.4 pages land.) Add an `llms-full.txt` later if you want full-page text for agents. Note: Lighthouse's agentic-browsing audit checks `/llms.txt` (404 = N/A today, but the audit is shipping) — a clean 200 future-proofs you.

**P0.4 — Fix the footer dead link.** `footer.liquid:78`: point `/hire-me-as-employee` at the new target (home or `/pages/hire/`) and drop `rel="external"` (it's an internal link).

**P0.5 — Branded `404.html`.** Simple page: "Page moved" + links to the 4 live pages + mailto. (Keep it at `src/404.html` so GHPages serves it for *all* unmatched paths — this is the safety net while the old-URL stubs do the real redirect work.)

**P0.6 — Booking CTA.** Put a free Cal.com (or Calendly) link behind "Schedule a free 1-hour consultation" and "Hire Me" (keep `mailto:` as secondary). One URL to track, zero email friction.

### P1 — Visibility & content (weeks 1–4)

**P1.1 — Entity: add LinkedIn everywhere.** Add `https://www.linkedin.com/in/jordan-h-a78122163/` to the JSON-LD `sameAs` array **and** to the footer social list. This is the single highest-value entity-disambiguation fix (70+ other "Jordan Hewitt" profiles; LinkedIn is where the bots *and* clients look).

**P1.2 — More structured data.** Add per page:
- Home: `ProfessionalService` (name, areaServed: Portland OR, priceRange, services) *plus* the existing `Person`.
- Services/FAQ pages: `Service` and `FAQPage` schema (question/answer pairs — this is what gets quoted in AI answers).
- All pages: `BreadcrumbList`.

**P1.3 — Title/description with money keywords.** Keep the brand, add the service + geo:
- Title: `Jordan Hewitt | AI & Automation Consultant — Portland, OR` (or keep current; test)
- Description: `"AI & automation consultant in Portland, OR. Jordan Hewitt (Damn Good Technology) builds custom AI agents, workflow automation, and websites for small businesses. 15+ years experience. Free consultation."`

**P1.4 — Recreate the content hub (the actual growth engine).**
- `/pages/faqs/` — 8–12 real client questions, each answered in 2–4 *citable sentences*: "How much does AI automation cost?", "What is an AI agent?", "Do I need to hire a full-time developer?", "Zapier vs Make vs custom code?", "How long does a workflow take?", "Do you work with existing teams?", pricing/process/stack questions. (The old `/faqs/` existed — resurrect and modernize it.)
- `/pages/skills/` or fold into services — the stack you actually sell against (the old `/software-skills/` matched "hire X developer" queries).
- **Homepage: 112 → ~400 words of real prose.** Who you help, what you build, outcomes, the two service lines with pricing, a 3-step process. Write it the way you'd answer a prospect over coffee — complete, quotable sentences. LLMs cite sentences, not headlines.
- `/pages/projects/`: 191 words → 3–4 mini case studies (problem → what was built → measurable result).
- Cross-link every page to the Resources feed (the 75 Medium articles are topical authority — surface 3–5 most relevant per page).

**P1.5 — Fix the hero video (LCP/CWV).**
- Re-encode: `bike-hero.mp4` 9.3 MB → target **≤ 1.5 MB** (H.264 CRF 30–32 + `-movflags +faststart`, or AV1/H.265 if you want to push it; keep 1080p, 20–30s loop).
- Change `preload="auto"` → `preload="metadata"` (poster 109 KB loads instantly; video streams in after first paint), or poster-only with click-to-play on mobile.
- Result: LCP becomes the poster/H1 instead of a 9 MB fetch; mobile CWV recover.

### P2 — Ongoing GEO posture (2026 → 2027)

**P2.1 — Search console + sitemap ping.** Verify `damngood.tech` in Google Search Console *and* Bing Webmaster Tools (Bing shows AI-citation stats). Submit the sitemap, request indexing of all 4 pages + the new ones, and watch the old 404 URLs drop out over 4–8 weeks.

**P2.2 — Google Business Profile.** "AI automation consultant Portland" queries show a local pack; a GBP (name: Damn Good Technology, service area: Portland OR, website, services) is the cheapest local visibility available and feeds the local entity graph.

**P2.3 — Profile-graph consistency (spam + entity).** Update LinkedIn headline (drop "lead" if the coaching spam is worth it: *"AI & Automation Consultant | Founder, Damn Good Technology"*), plus Upwork/Guru/Gun.io headlines → same positioning. Consistent NAP + positioning across LinkedIn, marketplaces, and site = cleaner entity in every LLM's world model.

**P2.4 — AI-crawler monitoring.** GHPages logs (via the Actions log) — watch for `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `OAI-SearchBot`. 2026 baseline: these are the readers of record for AI answers; if they're not visiting, your site can't be cited.

**P2.5 — Measurement cadence (monthly):**
1. `site:damngood.tech` in DDG/Google → count old-URL decay + new-page growth.
2. GSC: impressions/clicks on "ai automation", "consultant portland", "hire developer portland" families.
3. Ask ChatGPT / Perplexity / Gemini: *"Who are the best AI automation consultants in Portland?"* — are you cited? (This is the GEO scoreboard.)
4. Coaching-outreach volume in the inbox — proxy for what the bots still match on.
5. `pnpm` build + `scripts/seo.ts` lint in CI: add rules for llms.txt presence, redirect-map integrity, schema validity, and video size budget.

### Implementation order (suggested PR sequence)

1. **PR 1 (P0.1, P0.4, P0.5):** redirect stubs + footer fix + branded 404.
2. **PR 2 (P0.3, P0.6):** llms.txt + booking link.
3. **PR 3 (P0.2):** DNS `www` CNAME (registrar change; verify after ~1h TTL).
4. **PR 4 (P1.1–P1.3, P1.5):** schema, meta, LinkedIn, video re-encode.
5. **PR 5 (P1.4):** FAQ + skills pages + homepage prose expansion + case studies.
6. **PR 6 (P2.1, P2.5):** GSC/Bing setup + seo.ts CI rules.

---

## 6. Bottom Line

The site isn't invisible because it's bad — it's invisible because **search and AI engines are still describing the *previous* site**, and the previous site's six best pages now 404. Fix the redirects, the www record, and the dead footer link (a day of work), feed the engines a machine-readable identity (`llms.txt` + extended schema), and rebuild the FAQ/skills/hire content that the old index proves people were searching for. Then the content hub (75 articles + YouTube) that's already server-rendered on `/pages/resources/` does the compounding. The coaching bots will keep reading your LinkedIn until you reword it — but your *clients* will find you the moment the index catches up to the site you actually built.


