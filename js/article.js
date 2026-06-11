/* ============================================================
   Article page: rendering, social sharing, metered paywall.
   ============================================================ */

/* Canonical share URL on the production domain, tagged so social
   referrals are measurable and drive traffic back to the site. */
function shareUrl(article, channel) {
  const u = new URL(`${SITE.url}/article.html`);
  u.searchParams.set("id", article.id);
  u.searchParams.set("utm_source", channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", "article_share");
  return u.toString();
}

function shareLinks(article) {
  const fb = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl(article, "facebook"))}`;
  const x = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl(article, "twitter"))}&via=SullivanIndNews`;
  const mail = `mailto:?subject=${encodeURIComponent(article.title + " | " + SITE.name)}&body=${encodeURIComponent(article.deck + "\n\nRead more: " + shareUrl(article, "email"))}`;
  return { fb, x, mail };
}

const ICONS = {
  facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07c0 5.02 3.66 9.19 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.74 8.44-4.91 8.44-9.93Z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z"/></svg>`,
  email: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20a0 0 0 0 1 0 0v16H2V4Zm2 2v.51l8 5.33 8-5.33V6H4Zm16 2.92-8 5.33-8-5.33V18h16V8.92Z"/></svg>`,
  link: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 0 1 4.2 4.2l-2 2a1 1 0 1 1-1.4-1.4l2-2a1 1 0 0 0-1.4-1.4l-3.5 3.5a1 1 0 0 1-1.4 0Zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 0 1-4.2-4.2l2-2a1 1 0 1 1 1.4 1.4l-2 2a1 1 0 0 0 1.4 1.4l3.5-3.5a1 1 0 0 1 1.4 0Z" transform="rotate(45 12 12)"/></svg>`,
  share: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 16.1a3 3 0 0 0-2.1.86l-7-4.07a3 3 0 0 0 0-1.78l7-4.07A3 3 0 1 0 15 5a3 3 0 0 0 .05.5l-7 4.07a3 3 0 1 0 0 4.86l7 4.07a3 3 0 1 0 2.95-2.4Z"/></svg>`
};

function shareBarHtml(article, ctx) {
  const links = shareLinks(article);
  const canNative = !!navigator.share;
  return `
    <div class="share-bar" data-share-ctx="${ctx}">
      <span class="share-label">Share</span>
      <a class="share-btn share-facebook" href="${links.fb}" target="_blank" rel="noopener">${ICONS.facebook} Facebook</a>
      <a class="share-btn share-x" href="${links.x}" target="_blank" rel="noopener">${ICONS.x} Post</a>
      <a class="share-btn share-email" href="${links.mail}">${ICONS.email} Email</a>
      <button class="share-btn share-copy" data-copy-link>${ICONS.link} Copy link</button>
      ${canNative ? `<button class="share-btn share-native" data-native-share>${ICONS.share} More</button>` : ""}
    </div>`;
}

function initShareActions(article) {
  document.querySelectorAll("[data-copy-link]").forEach(btn =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shareUrl(article, "copylink"));
        showToast("Link copied to clipboard");
      } catch (e) {
        showToast("Couldn't copy — long-press the address bar instead");
      }
    }));
  document.querySelectorAll("[data-native-share]").forEach(btn =>
    btn.addEventListener("click", () => {
      navigator.share({
        title: `${article.title} | ${SITE.name}`,
        text: article.deck,
        url: shareUrl(article, "native")
      }).catch(() => { /* user dismissed */ });
    }));
}

/* Open Graph / Twitter card tags so shared links unfurl with a
   headline, description and image. (For full crawler support these
   are also emitted server-side / at build time in production.) */
function setSocialMeta(article) {
  document.title = `${article.title} | ${SITE.name}`;
  const tags = {
    "og:type": "article",
    "og:site_name": SITE.name,
    "og:title": article.title,
    "og:description": article.deck,
    "og:url": `${SITE.url}/article.html?id=${article.id}`,
    "og:image": thumbSrc(article),
    "twitter:card": "summary_large_image",
    "twitter:title": article.title,
    "twitter:description": article.deck
  };
  for (const [k, v] of Object.entries(tags)) {
    const attr = k.startsWith("og:") ? "property" : "name";
    let el = document.querySelector(`meta[${attr}="${k}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, k);
      document.head.appendChild(el);
    }
    el.setAttribute("content", v);
  }
  let desc = document.querySelector('meta[name="description"]');
  if (!desc) {
    desc = document.createElement("meta");
    desc.setAttribute("name", "description");
    document.head.appendChild(desc);
  }
  desc.setAttribute("content", article.deck);
}

/* ---------- Paywall ---------- */

function meterNoticeHtml(remaining) {
  if (isSubscriber() || remaining === Infinity) return "";
  return `
    <div class="meter-notice">
      You have <strong>${remaining}</strong> free ${remaining === 1 ? "article" : "articles"} left this month.
      <a href="subscribe.html">Subscribe for unlimited access</a> — plans start at $5.99/month.
    </div>`;
}

function paywallHtml() {
  return `
    <div class="paywall">
      <div class="paywall-card">
        <span class="kicker" style="color:var(--accent)">Subscribers keep reading</span>
        <h3>You've used your ${FREE_ARTICLE_LIMIT} free articles this month</h3>
        <p>Local journalism is powered by readers like you. Get unlimited access to every story,
           the weekly e-Edition, and the subscriber newsletter — starting at <strong>$5.99/month</strong>.</p>
        <div class="paywall-actions">
          <a class="btn" href="subscribe.html">See subscription plans</a>
          <a class="btn btn-ghost" href="subscribe.html#account">Already a subscriber? Sign in</a>
        </div>
        <p class="fine">Your free article counter resets at the start of each month.</p>
      </div>
    </div>`;
}

/* ---------- Render ---------- */

function renderArticle() {
  const root = document.querySelector("[data-article]");
  if (!root) return;

  const id = new URLSearchParams(location.search).get("id");
  const article = ARTICLES.find(a => a.id === id) || [...ARTICLES].sort(byDateDesc)[0];

  setSocialMeta(article);
  const meter = meterArticle(article.id);

  const bodyHtml = meter.allowed
    ? article.body.map(p => `<p>${p}</p>`).join("")
    : `<div class="article-truncated">${article.body.slice(0, 1).map(p => `<p>${p}</p>`).join("")}</div>
       ${paywallHtml()}`;

  root.innerHTML = `
    <header class="article-head">
      ${kickerHtml(article)}
      <h1>${article.title}</h1>
      <p class="deck">${article.deck}</p>
      <div class="byline">
        <span class="author">By ${article.author}</span>
        <span>${fmtDate(article.date)}</span>
        <span>${article.readMins} min read</span>
      </div>
      ${shareBarHtml(article, "top")}
      ${meter.allowed && meter.remaining !== Infinity ? meterNoticeHtml(meter.remaining) : ""}
    </header>

    <div class="article-layout">
      <div>
        <img class="article-hero-img" src="${thumbSrc(article)}" alt="" width="640" height="360">
        <div class="article-body">${bodyHtml}</div>
        ${meter.allowed ? `
          <div class="tags">${article.tags.map(t => `<a href="index.html">#${t.replace(/\s+/g, "")}</a>`).join("")}</div>
          <div class="share-footer">
            <h4>Enjoyed this story? Pass it along.</h4>
            <p>Sharing local news is the best way to support your hometown paper — every share brings a neighbor back to ${SITE.name}.</p>
            ${shareBarHtml(article, "bottom")}
          </div>` : ""}
      </div>
      <aside class="sidebar">
        ${adSlotHtml("ad-rect", ["Bank of Sullivan", "Member FDIC — your hometown bank since 1895"])}
        <div class="widget eedition">
          <h4>This Week's e-Edition</h4>
          <p>Read the full paper exactly as printed, on any device.</p>
          <a class="btn" href="subscribe.html">Read the e-Edition</a>
        </div>
        <div class="widget">
          <h4>More From ${CATEGORIES[article.category].label}</h4>
          <ul class="mini-list">
            ${ARTICLES.filter(a => a.category === article.category && a.id !== article.id)
              .sort(byDateDesc).slice(0, 4)
              .map(a => `<li><a href="${articleUrl(a.id)}">${a.title}<span class="when">${fmtDate(a.date)}</span></a></li>`)
              .join("")}
          </ul>
        </div>
      </aside>
    </div>

    <section class="related wrap">
      <div class="section-head"><h2>More Local Stories</h2><a class="more" href="index.html">All news →</a></div>
      <div class="story-grid">
        ${ARTICLES.filter(a => a.id !== article.id).sort(byDateDesc).slice(0, 4)
          .map(a => cardHtml(a, { showDeck: false })).join("")}
      </div>
      <div style="height:40px"></div>
    </section>`;

  initShareActions(article);
}

document.addEventListener("DOMContentLoaded", renderArticle);
