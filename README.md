# Sullivan Independent News — Website Redesign Prototype

A modern, fast, mobile-first redesign concept for the [Sullivan Independent News](https://www.mysullivannews.com), the weekly paper serving Sullivan, Bourbon and surrounding Missouri communities.

Built as a dependency-free static site — no framework, no build step. Placeholder content is adapted from real headlines and sections on mysullivannews.com.

## Run it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` in a browser.

## Pages

| Page | Purpose |
|------|---------|
| `index.html` | Homepage: hero stories, latest news grid, Eagles sports, sidebar widgets |
| `article.html?id=<slug>` | Article template with share tools, metered paywall, related stories |
| `section.html?cat=<category>` | Section listings (news, sports, community, school, church, obituaries) |
| `subscribe.html` | Subscription plans, sign-in (demo), and FAQ |

Article/section content lives in `js/data.js` — swap in a CMS or API feed later without touching the templates.

## Design decisions

### Ad strategy: efficient, not disruptive
- **Few, fixed-size, clearly labeled slots**: one leaderboard on the homepage, one labeled in-feed "Sponsored" card in the story grid, and one 300×250 in each sidebar.
- **Reserved space** for every slot (no layout shift / CLS penalty), no popups, no interstitials, no auto-play, nothing sticky over content.
- Demo creative features local advertisers — the inventory a hometown weekly actually sells.

### Social sharing → traffic back to the site
- Share bars at the top **and** bottom of every article: Facebook, X, email, copy-link, plus the native mobile share sheet where available.
- Every shared link points back to the article on the production domain and carries `utm_source` / `utm_medium` / `utm_campaign` tags so referral traffic is measurable in analytics.
- Open Graph + Twitter Card metadata so shared links unfurl with headline, deck and image. (In production, emit these server-side or at build time so crawlers see them; the client-side version here covers the demo.)

### Subscriptions: fair-rate recurring revenue
- **Metered paywall**: every reader gets **3 free full articles per calendar month** — headlines, previews and the homepage are always free, so casual readers and social visitors aren't bounced.
- At the limit, the article truncates with a fade into a subscription prompt; the meter resets monthly.
- Three plans at small-town-fair prices: **Digital $5.99/mo**, **Print + Digital $7.99/mo** (most popular), **Supporter $12.99/mo**, with discounted annual options.
- The meter and "sign in" are demo implementations using `localStorage` (`js/main.js`). In production, move metering server-side behind real authentication and payments (e.g., Stripe), since client-side meters are trivially resettable.

### Performance & accessibility
- System font stack, zero external requests, SVG placeholder thumbnails generated in-code.
- Semantic landmarks, skip link, labeled ad regions, keyboard-friendly controls.
- Sticky section nav, responsive from 320px up.

## What this prototype is not

This is a front-end concept with placeholder data. Productionizing it means: a CMS or feed for articles, server-rendered article pages (for share-crawler metadata and SEO), real auth + payments behind the paywall, and an ad server for the labeled slots.
