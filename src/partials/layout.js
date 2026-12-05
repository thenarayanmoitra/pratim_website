/* ============================================================
   The page shell. Head, header, menu sheet, footer and the bar
   pinned to the bottom of a phone. Every page passes through
   render().
   ============================================================ */
"use strict";
const site = require("../../assets/data/site.js");
const schema = require("./schema.js");
const C = require("./components.js");
const gate = require("../gate.js");
const { esc, attr, when } = require("../lib.js");

/* the three links in the header, homepage v2. The menu sheet on a phone
   adds Book a call. Every other page is linked from the footer. */
const NAV = [
  { label: "Work", href: "/#work" },
  { label: "Posts", href: "/#posts" },
  { label: "Free audit", href: "/#audit" }
];
/* the quiet row of pages at the foot of every page, so every page in the
   sitemap stays one link away from every other */
const MORE = [
  ["/services/", "Services"],
  ["/work/", "Work"],
  ["/about/", "About"],
  ["/whatif/", "What If"],
  ["/audit/", "The sample audit"],
  ["/work-with-me/", "Work with me"],
  ["/compare/", "Compare"]
];

/* every title carries the name once, so the page and the person stay tied together in search */
function fullTitle(title) {
  return title.includes(site.name) ? title : `${title} | ${site.name}`;
}

function headTag(page, version) {
  const url = site.url + page.path;
  const og = site.url + (page.ogImage || site.ogImage);
  const ogW = page.ogWidth || 1200, ogH = page.ogHeight || 630;
  const nodes = [].concat(page.schema || []);
  if (page.breadcrumbs && page.breadcrumbs.length > 1) nodes.push(schema.breadcrumbs(page.breadcrumbs));
  const preloads = (page.preload || []).map((p) => `<link rel="preload" as="${p.as}" href="${attr(p.href)}"${p.type ? ` type="${p.type}"` : ""}${p.imagesrcset ? ` imagesrcset="${attr(p.imagesrcset)}"` : ""}${p.imagesizes ? ` imagesizes="${attr(p.imagesizes)}"` : ""}${p.crossorigin ? " crossorigin" : ""}${p.as === "image" ? " fetchpriority=\"high\"" : ""}>`).join("\n");
  return `<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle(page.title))}</title>
<meta name="description" content="${attr(page.description)}">
<meta name="author" content="${attr(site.name)}">
<link rel="canonical" href="${attr(url)}">
${page.noindex || gate.PREVIEW ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">'}
<meta name="theme-color" content="#FFFFFF">
${when(site.searchVerification.google, () => `<meta name="google-site-verification" content="${attr(site.searchVerification.google)}">`)}
${when(site.searchVerification.bing, () => `<meta name="msvalidate.01" content="${attr(site.searchVerification.bing)}">`)}
<meta property="og:type" content="${page.ogType || "website"}">
<meta property="og:site_name" content="${attr(site.name)}">
<meta property="og:locale" content="en_GB">
<meta property="og:title" content="${attr(page.ogTitle || fullTitle(page.title))}">
<meta property="og:description" content="${attr(page.description)}">
<meta property="og:image" content="${attr(og)}">
<meta property="og:image:alt" content="${attr(page.ogAlt || page.ogTitle || fullTitle(page.title))}">
<meta property="og:image:width" content="${ogW}">
<meta property="og:image:height" content="${ogH}">
<meta property="og:url" content="${attr(url)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${attr(page.ogTitle || fullTitle(page.title))}">
<meta name="twitter:description" content="${attr(page.description)}">
<meta name="twitter:image" content="${attr(og)}">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="The What If series" href="/whatif/feed.xml">
<link rel="alternate" type="text/plain" title="A plain summary of this site for AI assistants" href="/llms.txt">
<link rel="preconnect" href="https://www.googletagmanager.com" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/newsreader-var.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/googlesansflex-var.woff2" crossorigin>
${preloads}
<link rel="stylesheet" href="/assets/styles.css?v=${version}">${gate.PREVIEW ? `
<style>/* the preview build only. A placeholder carries a small pen note and a dashed line round it. */.ph{display:inline-block;font-size:1.375rem;transform:rotate(-3deg);margin-top:8px}[data-placeholder]{outline:1px dashed var(--accent);outline-offset:5px}</style>` : ""}
<script data-fonts="/assets/fonts/inline.css">document.documentElement.className+=" js";if(location.protocol==="file:"){var l=document.createElement("link");l.rel="stylesheet";l.href=document.currentScript.getAttribute("data-fonts");document.head.appendChild(l)}</script>
<script type="application/ld+json">${JSON.stringify(schema.graph(nodes))}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${site.gaId}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}${consentDefault()}gtag('js',new Date());gtag('config','${site.gaId}');</script>
</head>`;
}

/* where "Get a free audit" goes. On the homepage, the audit band. On a page
   with its own form, that form, so the visitor stays on the page. Anywhere
   else, the audit band on the homepage. */
const auditHref = (page) => (page.path === "/" ? "#audit" : / id="request"/.test(page.body || "") ? "#request" : "/#audit");

/* the second action everywhere, a call. It opens the booking page. */
const bookLink = (where, cls = "") => (site.bookingUrl ? `<a class="textlink${cls ? " " + cls : ""}" href="${attr(site.bookingUrl)}" target="_blank" rel="noopener" data-book="${where}">Book a call</a>` : "");

/* the header, sticky, with a red reading line along its bottom edge that
   fills as the page scrolls. Under 960 pixels it is the wordmark and the
   menu button. */
function header(page) {
  return `<header class="site" id="top">
<div class="site__prog" aria-hidden="true"></div>
<div class="w2 site__in">
<a class="wordmark" href="/" aria-label="Pratim Narayan Moitra, home">pratim n. moitra</a>
<nav class="nav" aria-label="Main">${NAV.map((n) => `<a class="nav__a" href="${n.href}">${n.label}</a>`).join("")}</nav>
<div class="site__cta">
<span class="keyhint">Press <kbd class="key">A</kbd> for a free audit</span>
${bookLink("header", "site__book")}
<a class="btn btn--sm site__btn" href="${auditHref(page)}" data-cta="header" data-offer="audit">Get a free audit</a>
</div>
<button class="menu-btn" type="button" id="menuBtn" aria-expanded="false" aria-controls="sheet" aria-label="Open menu"><svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M0 1h22M6 11h16"></path></svg></button>
</div>
</header>`;
}

/* the full screen menu, under 960 pixels. Work, Posts, Free audit and Book a call. */
function sheet(page) {
  const links = NAV.map((n) => `<li><a href="${n.label === "Free audit" ? auditHref(page) : n.href}"${n.label === "Free audit" ? ' data-cta="menu" data-offer="audit"' : ""}>${n.label}</a></li>`).join("") +
    (site.bookingUrl ? `<li><a href="${attr(site.bookingUrl)}" target="_blank" rel="noopener" data-book="menu">Book a call</a></li>` : "");
  return `<div class="menu" id="sheet" role="dialog" aria-modal="true" aria-label="Menu" hidden>
<div class="w2">
<div class="menu__top"><span class="wordmark">pratim n. moitra</span><button class="menu__close" type="button" id="menuClose">Close<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg></button></div>
<nav aria-label="Menu"><ul class="menu__links">${links}</ul></nav>
</div>
</div>`;
}

/* the newsletter strip, then the footer, on every page. The strip keeps the
   id newsletter, so /#newsletter and the button on /start/ land on it.
   The time in India is written by JavaScript. Without it the whole time
   phrase is left out. */
function footer() {
  return `<section class="news" id="newsletter" aria-labelledby="news-title">
<div class="w2 news__in rv">
<div><h2 class="news__t" id="news-title">Get my newsletter.</h2><p class="news__p">What is working in tourism marketing, from the accounts I run.<span class="news__more"> Reply to any email to leave.</span></p></div>
${C.newsletter({ button: "Sign me up", cls: "news__form", quietLabel: true })}
</div>
</section>
<footer class="foot">
<div class="w2 rv">
<p class="label foot__label">Say hi</p>
<a class="foot__mail" href="mailto:${attr(site.email)}">${esc(site.email)}</a>
</div>
<div class="w2"><div class="foot__row">
<p class="foot__time"><span class="dot" aria-hidden="true"></span><span><span data-clock-wrap hidden><span data-clock></span> in India. </span>I reply within one working day.</span></p>
<p class="foot__links"><a class="foot__a" href="${attr(site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a><a class="foot__a" href="/privacy/">Privacy</a>${when(site.consentNotice, '<button class="foot__cookie" type="button" id="cookieBtn" hidden>Cookies</button>')}<span>&copy; <span id="yr">${new Date().getFullYear()}</span></span></p>
</div>
<nav class="foot__more" aria-label="More pages">${MORE.map(([href, label]) => `<a class="foot__a" href="${href}">${esc(label)}</a>`).join("")}</nav>
</div>
</footer>`;
}

/* Consent, set before Google Analytics starts. Advertising storage is always
   denied. Analytics storage is denied in Europe until the visitor allows it,
   and a stored choice, either way, applies everywhere. */
const CONSENT_REGIONS = ["AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH"];
function consentDefault() {
  if (!site.consentNotice) return "";
  return `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:${JSON.stringify(CONSENT_REGIONS)},wait_for_update:500});try{var pnc=localStorage.getItem('pn_consent');if(pnc==='granted'||pnc==='denied')gtag('consent','update',{analytics_storage:pnc})}catch(e){}`;
}

/* the cookie notice. JavaScript shows it to visitors in Europe who have not
   chosen yet, and to anyone who presses Cookies in the footer. The two
   choices carry the same weight. */
function consent() {
  if (!site.consentNotice) return "";
  return `<div class="consent" id="consent" role="region" aria-label="Cookies" hidden>
<p class="consent__p">This site counts visits with Google Analytics, which uses cookies. <a href="/privacy/">Privacy</a></p>
<div class="consent__btns"><button class="consent__btn" type="button" id="consentYes">Allow</button><button class="consent__btn" type="button" id="consentNo">No thanks</button></div>
</div>`;
}

/* the exit intent card. A 460 pixel card at the bottom right, with no
   backdrop and nothing blocked behind it. JavaScript shows it once a visit,
   when the pointer leaves through the top of the window on a computer, or
   at 70% of the page on a phone. Never in the first 8 seconds, never after a
   form is sent, and not for popupDays after it is closed. Without
   JavaScript it never shows. */
function exitCard(page) {
  if (!site.popup || page.noindex) return "";
  return `<aside class="exit" id="exit" role="dialog" aria-modal="false" aria-labelledby="exit-title" data-days="${+site.popupDays || 14}" hidden>
<button class="exit__x" type="button" aria-label="Close" data-exit-close><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="2"></path></svg></button>
<div class="exit__who">${C.pic("/assets/img/pratim-720x900", { alt: site.name, w: 720, h: 900, imgCls: "exit__img" })}<div><p class="pen exit__pen">before you go</p><p class="exit__role">Pratim, tourism marketing specialist</p></div></div>
<h2 class="exit__h" id="exit-title" tabindex="-1">Can I mark up your website for free?</h2>
<p class="exit__p">I go through your website, social, email and search, and send six written pages in 3 working days. I read every one myself.</p>
${C.auditForm({ id: "x", where: "exit", page: page.path, button: "Yes, audit my website", hint: "", theme: "light", stack: true })}
<p class="exit__foot"><span>Worked with PATA, ATTA, WFTA and GBTA.</span><button class="exit__no" type="button" data-exit-close>No thanks</button></p>
</aside>`;
}

function render(page, version) {
  return `<!DOCTYPE html>
<html lang="${site.lang}">
${headTag(page, version)}
<body class="${attr(page.bodyClass || "")}">
<a class="skip" href="#main">Skip to content</a>
${header(page)}
${sheet(page)}
<main id="main">
${page.body}
</main>
${footer()}
${exitCard(page)}
${consent()}
${page.after || ""}
<script src="/assets/main.js?v=${version}" defer onerror="document.documentElement.classList.remove('js')"></script>
</body>
</html>
`;
}

module.exports = { render, NAV, fullTitle, bookLink, auditHref };
