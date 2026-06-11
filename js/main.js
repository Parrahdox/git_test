/* ============================================================
   Sullivan Independent News — shared helpers + page rendering
   ============================================================ */

/* ---------- Shared helpers ---------- */

function articleUrl(id, params) {
  const qs = new URLSearchParams({ id, ...(params || {}) });
  return `article.html?${qs.toString()}`;
}

function sectionUrl(cat) {
  return `section.html?cat=${encodeURIComponent(cat)}`;
}

function fmtDate(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric"
  });
}

/* Placeholder thumbnail: category-tinted SVG so the demo needs no
   external images and never causes layout shift. */
function thumbSrc(article) {
  const cat = CATEGORIES[article.category];
  const c = cat ? cat.color : "#1d4e89";
  const initials = article.title.split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='360'>` +
    `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
    `<stop offset='0' stop-color='${c}'/><stop offset='1' stop-color='#16212b'/>` +
    `</linearGradient></defs>` +
    `<rect width='640' height='360' fill='url(#g)'/>` +
    `<circle cx='540' cy='70' r='130' fill='rgba(255,255,255,0.08)'/>` +
    `<circle cx='80' cy='320' r='90' fill='rgba(255,255,255,0.06)'/>` +
    `<text x='32' y='320' font-family='Georgia, serif' font-size='30' fill='rgba(255,255,255,0.92)'>${cat ? cat.label : ""}</text>` +
    `<text x='32' y='120' font-family='Georgia, serif' font-size='84' font-weight='bold' fill='rgba(255,255,255,0.25)'>${initials}</text>` +
    `</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function kickerHtml(article) {
  const cat = CATEGORIES[article.category];
  return `<span class="kicker" style="color:${cat.color}">${cat.label}</span>`;
}

function cardHtml(article, opts) {
  const o = opts || {};
  return `
    <article class="card ${o.extraClass || ""}">
      <a class="card-link" href="${articleUrl(article.id)}">
        <img class="thumb" src="${thumbSrc(article)}" alt="" loading="lazy" width="640" height="360">
        <div class="card-body">
          ${kickerHtml(article)}
          <h3>${article.title}</h3>
          ${o.showDeck === false ? "" : `<p class="deck">${article.deck}</p>`}
          <div class="meta">${article.author} · ${fmtDate(article.date)} · ${article.readMins} min read</div>
        </div>
      </a>
    </article>`;
}

function adSlotHtml(kind, lines) {
  return `
    <div class="ad-slot ${kind}" role="complementary" aria-label="Advertisement">
      <div class="ad-demo">
        <strong>${lines[0]}</strong>
        ${lines[1] || ""}
      </div>
    </div>`;
}

function byDateDesc(a, b) { return a.date < b.date ? 1 : -1; }

/* ---------- Subscription / meter (demo implementation) ----------
   Readers get FREE_ARTICLE_LIMIT full articles per calendar month,
   tracked locally. Subscribers (demo flag) read without limits.
   In production this moves server-side behind real auth.          */

const FREE_ARTICLE_LIMIT = 3;
const METER_KEY = "sin_meter";
const SUB_KEY = "sin_subscriber";

function isSubscriber() {
  return localStorage.getItem(SUB_KEY) === "1";
}

function setSubscriber(on) {
  if (on) localStorage.setItem(SUB_KEY, "1");
  else localStorage.removeItem(SUB_KEY);
}

function currentMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function readMeter() {
  let m;
  try { m = JSON.parse(localStorage.getItem(METER_KEY)); } catch (e) { m = null; }
  if (!m || m.month !== currentMonthKey()) m = { month: currentMonthKey(), viewed: [] };
  return m;
}

/* Registers a view; returns { allowed, remaining } */
function meterArticle(id) {
  if (isSubscriber()) return { allowed: true, remaining: Infinity };
  const m = readMeter();
  const alreadyViewed = m.viewed.includes(id);
  if (!alreadyViewed && m.viewed.length >= FREE_ARTICLE_LIMIT) {
    return { allowed: false, remaining: 0 };
  }
  if (!alreadyViewed) {
    m.viewed.push(id);
    localStorage.setItem(METER_KEY, JSON.stringify(m));
  }
  return { allowed: true, remaining: FREE_ARTICLE_LIMIT - m.viewed.length };
}

/* ---------- Toast ---------- */
function showToast(msg) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => t.classList.remove("show"), 2400);
}

/* ---------- Newsletter (demo) ---------- */
function initNewsletterForms() {
  document.querySelectorAll("form.newsletter").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      showToast("Thanks! You're on the list. (Demo)");
      form.reset();
    });
  });
}

/* ---------- Topbar date + subscriber state ---------- */
function initChrome() {
  const dateEl = document.querySelector("[data-today]");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    });
  }
  const acct = document.querySelector("[data-account-link]");
  if (acct && isSubscriber()) {
    acct.textContent = "My Account";
    acct.href = "subscribe.html#account";
  }
  initNewsletterForms();
}

/* ---------- Homepage ---------- */
function renderHome() {
  const heroEl = document.querySelector("[data-hero]");
  if (!heroEl) return;

  const sorted = [...ARTICLES].sort(byDateDesc);
  const lead = sorted.find(a => a.featured) || sorted[0];
  const secondary = sorted.filter(a => a.id !== lead.id).slice(0, 2);
  const used = new Set([lead.id, ...secondary.map(a => a.id)]);

  heroEl.innerHTML = `
    ${cardHtml(lead, { extraClass: "lead-card" })}
    <div class="side-stack">
      ${secondary.map(a => cardHtml(a, { showDeck: false })).join("")}
    </div>`;

  // Latest news grid with a single, clearly-labeled native ad card
  const latest = sorted.filter(a => !used.has(a.id) && a.category !== "sports").slice(0, 6);
  const gridEl = document.querySelector("[data-latest]");
  if (gridEl) {
    const cards = latest.map(a => cardHtml(a));
    cards.splice(Math.min(2, cards.length), 0, adSlotHtml("ad-infeed", [
      "Shop Local in Downtown Sullivan",
      "Your business featured here — call 573-468-6511"
    ]));
    gridEl.innerHTML = cards.join("");
  }

  const sportsEl = document.querySelector("[data-sports]");
  if (sportsEl) {
    sportsEl.innerHTML = sorted
      .filter(a => a.category === "sports" && a.id !== lead.id)
      .slice(0, 4)
      .map(a => cardHtml(a, { showDeck: false }))
      .join("");
  }

  const tickerEl = document.querySelector("[data-ticker]");
  if (tickerEl) {
    const t = sorted[0];
    tickerEl.innerHTML = `<a href="${articleUrl(t.id)}">${t.title}</a>`;
  }
}

function renderMostRead() {
  const mostReadEl = document.querySelector("[data-mostread]");
  if (!mostReadEl) return;
  mostReadEl.innerHTML = [...ARTICLES].sort(byDateDesc).slice(0, 5).map(a => `
    <li><a href="${articleUrl(a.id)}">${a.title}
      <span class="when">${fmtDate(a.date)}</span></a></li>`).join("");
}

/* ---------- Section page ---------- */
function renderSection() {
  const listEl = document.querySelector("[data-section-list]");
  if (!listEl) return;

  const cat = new URLSearchParams(location.search).get("cat") || "news";
  const info = CATEGORIES[cat] || CATEGORIES.news;

  document.title = `${info.label} | ${SITE.name}`;
  const h1 = document.querySelector("[data-section-title]");
  if (h1) h1.textContent = info.label;
  const desc = document.querySelector("[data-section-desc]");
  if (desc) desc.textContent = `The latest ${info.label.toLowerCase()} coverage from the ${SITE.name}.`;

  document.querySelectorAll(".mainnav li a").forEach(a => {
    a.classList.toggle("active", a.dataset.cat === cat);
  });

  const items = ARTICLES.filter(a => a.category === cat).sort(byDateDesc);
  listEl.innerHTML = items.length
    ? items.map(a => cardHtml(a)).join("")
    : `<p>No stories in this section yet — check back soon.</p>`;
}

/* ---------- Subscribe page (demo) ---------- */
function renderSubscribe() {
  const el = document.querySelector("[data-subscribe-page]");
  if (!el) return;

  const statusEl = document.querySelector("[data-sub-status]");
  function refresh() {
    if (!statusEl) return;
    statusEl.innerHTML = isSubscriber()
      ? `You're signed in as a subscriber. Enjoy unlimited access!
         <button class="btn btn-ghost" data-sub-logout>Sign out</button>`
      : `Not a subscriber yet? Pick a plan below, or
         <a href="#" data-sub-login>sign in</a> if you already subscribe.`;
  }

  // Delegate clicks so status-area buttons survive re-renders
  el.addEventListener("click", e => {
    const login = e.target.closest("[data-sub-login]");
    const logout = e.target.closest("[data-sub-logout]");
    const plan = e.target.closest("[data-sub-plan]");
    if (!login && !logout && !plan) return;
    e.preventDefault();
    if (login) {
      setSubscriber(true);
      showToast("Signed in — unlimited access enabled. (Demo)");
    } else if (logout) {
      setSubscriber(false);
      showToast("Signed out. (Demo)");
    } else if (plan) {
      setSubscriber(true);
      showToast(`Subscribed to the ${plan.dataset.subPlanName} plan — welcome aboard! (Demo)`);
    }
    refresh();
  });
  refresh();
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  renderHome();
  renderMostRead();
  renderSection();
  renderSubscribe();
});
