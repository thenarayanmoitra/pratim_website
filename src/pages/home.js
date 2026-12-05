/* The homepage, v2, December 2026. Built from redesign-kit/PROMPT-for-Claude-Code.md
   and the reference pages beside it. Nine parts, in this order, and nothing else.

   1 hero   2 the moving band   3 worked with   4 work, two cases and a strip
   5 posts I designed   6 the free audit, the one dark band   7 hi, I am Pratim
   The newsletter strip and the footer come from the layout, on every page.

   The copy is the brief's, word for word. Settings, numbers, posts, logos and
   the cases come from assets/data. Everything marked placeholder there shows
   in node build.js --preview only. */
"use strict";
const site = require("../../assets/data/site.js");
const work = require("../../assets/data/work.js");
const schema = require("../partials/schema.js");
const C = require("../partials/components.js");
const gate = require("../gate.js");
const fs = require("fs");
const path = require("path");
const { esc, attr, when, imageDims } = require("../lib.js");
const ROOT = path.join(__dirname, "..", "..");

/* the red pen underline that draws itself. pathLength 1 keeps the dash maths
   the same at any width. color is #CC0000 on paper and #EA9999 on the dark band. */
const penUnder = (color) => `<svg class="draw pen-u" aria-hidden="true" viewBox="0 0 400 18" preserveAspectRatio="none"><path pathLength="1" d="M3 11 C 70 4, 150 14, 230 7 S 360 5, 397 9" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"></path></svg>`;
/* the red pen circle round the big figure in case 02 */
const PEN_CIRCLE = '<svg class="draw big__circle" aria-hidden="true" viewBox="0 0 200 90" preserveAspectRatio="none"><path pathLength="1" d="M150 12 C 90 0, 18 10, 10 44 C 4 76, 80 88, 150 80 C 196 72, 200 30, 140 14" fill="none" stroke="#CC0000" stroke-width="2" stroke-linecap="round"></path></svg>';
/* the hand drawn arrow beside "all made by me" */
const PEN_ARROW = '<svg class="fan2__arrow" aria-hidden="true" width="56" height="40" viewBox="0 0 56 40"><path d="M6 34 C 18 36, 40 28, 50 8 M50 8 L40 12 M50 8 L50 19" fill="none" stroke="#CC0000" stroke-width="2.5" stroke-linecap="round"></path></svg>';
const dot = '<span class="dot" aria-hidden="true"></span>';

/* the second action everywhere, a call */
const call = (label, where, cls = "") => (site.bookingUrl ? `<a class="${cls}" href="${attr(site.bookingUrl)}" target="_blank" rel="noopener" data-book="${where}">${esc(label)}</a>` : "");

/* a line with the pen underline under one phrase, and the full stop after it */
function underlined(line, phrase, color, breakAfter) {
  const i = phrase ? line.indexOf(phrase) : -1;
  let head = i < 0 ? line : line.slice(0, i);
  let end = i + phrase.length;
  while (i >= 0 && end < line.length && /[.,!?]/.test(line[end])) end++;
  head = esc(head);
  if (breakAfter) head = head.replace(new RegExp(`\\b(${breakAfter})\\s`), '$1<br class="br-p"> ');
  if (i < 0) return head;
  return `${head}<span class="mark2">${esc(line.slice(i, end))}${penUnder(color)}</span>${esc(line.slice(end))}`;
}

/* the 90 day rows under the audit pages. The words between the bars are bold. */
const DAYS = [
  ["Week 1", "We pick two numbers to move, from where you are today."],
  ["Month 1", "I fix what the audit found and the new posting starts."],
  ["Month 2", "More of what works. Ads only when the numbers say so."],
  ["Day 90", "We check the two numbers. Missed them? |Month four is free.|"]
];
const bold = (t) => esc(t).replace(/\|([^|]+)\|/, "<b>$1</b>");

/* one of the three white audit pages in the dark band, drawn in HTML */
const AUDIT_PAGE = `<div class="apg__in"><i class="apg__top"></i><p class="apg__score">4.5<span> /10</span></p><div class="apg__bars"><i style="width:60%"></i><i style="width:50%"></i><i style="width:30%"></i><i style="width:40%"></i></div><div class="apg__lines"><i></i><i></i><i style="width:70%"></i><i></i><i style="width:55%"></i></div></div>`;

module.exports = function () {
  const partners = Object.fromEntries(site.partners.map((p) => [p.logo, p]));

  /* 1. the hero */
  const [postL, postR, postC] = site.heroPostsV2 || [];
  const fanPost = (p, cls, delay, floatDelay, eager) => p ? `<div class="fan2__p ${cls}"><div class="float"${floatDelay ? ` style="--fd:${floatDelay}"` : ""}>${C.pic(p.src, { alt: p.alt, imgCls: "post up", imgStyle: `--d:${delay}`, eager })}</div></div>` : "";
  const hero = `<section class="hero2" id="hero">
<div class="w2 hero2__grid">
<div class="hero2__copy">
<p class="label hero2__label up"><span>${esc(site.label)}</span>${when(site.availability, () => `<span class="hero2__sep" aria-hidden="true"></span><span class="avail">${dot}${esc(site.availability)}</span>`)}</p>
<h1 class="hero2__h up" style="--d:.08s">${underlined(site.line, site.lineUnderline, "#CC0000", "marketing")}</h1>
<p class="hero2__p up" style="--d:.16s">Hand me all of it, or just the part that is stuck. Social media, email, ads and your website. Both work.</p>
<p class="hero2__p2 up" style="--d:.22s">I live in India and work remotely, so it <mark class="hl">costs a lot less than you think.</mark></p>
<div class="hero2__cta up" style="--d:.3s">
<a class="btn btn--hero" href="#audit" data-cta="hero" data-offer="audit">${C.pic("/assets/img/pratim-720x900", { alt: "", w: 720, h: 900, imgCls: "btn--hero__img", eager: "eager" })}<span class="btn--hero__t"><span class="btn--hero__a">Get a free audit</span><span class="btn--hero__b">written by me, back in 3 days</span></span></a>
${call("Or book a call", "hero", "tlink hero2__call")}
</div>
</div>
<div class="fan2">
${fanPost(postL, "fan2__p--l", ".35s", "-1.5s", "eager")}
${fanPost(postR, "fan2__p--r", ".5s", "-3s", "eager")}
${fanPost(postC, "fan2__p--c", ".65s", "", "high")}
<p class="pen fan2__note up" style="--d:1.2s">${PEN_ARROW}<span>all made by me</span></p>
</div>
</div>
</section>`;

  /* 2. the moving band. The second copy of the words is only there to make
     the loop seamless, so it is hidden from screen readers. */
  const words = (site.bandWords || []).map((w) => `<li class="band__w">${esc(w)}</li><li class="band__dot" aria-hidden="true"></li>`).join("");
  const band = words ? `<section class="band" aria-label="What I do">
<div class="band__track marq"><ul class="band__list">${words}</ul><ul class="band__list" aria-hidden="true">${words}</ul></div>
</section>` : "";

  /* 3. worked with, a 4 by 2 grid of logos and the pen note */
  const logoCell = (l) => {
    const p = partners[l.logo] || { name: l.logo, alt: l.logo };
    const png = `/assets/logos/${l.logo}.png`;
    const d = imageDims(png) || { w: 200, h: 80 };
    const img = `<img class="lg__img" src="${png}" width="${d.w}" height="${d.h}" alt="${attr(p.alt || p.name)}" style="--h:${l.h}px;--hm:${l.hm || Math.round(l.h * 0.83)}px" loading="lazy" decoding="async">`;
    const webp = fs.existsSync(path.join(ROOT, `assets/logos/${l.logo}.webp`));
    return `<div class="lg__c">${webp ? `<picture><source type="image/webp" srcset="/assets/logos/${l.logo}.webp">${img}</picture>` : img}</div>`;
  };
  const logos = (site.homeLogos || []).length ? `<section class="worked" aria-labelledby="worked-title">
<div class="w2">
<h2 class="label worked__label" id="worked-title">Worked with</h2>
<div class="lg">
${site.homeLogos.map(logoCell).join("\n")}
<div class="lg__c lg__c--pen"><span class="pen">plus a couple more</span></div>
</div>
</div>
</section>` : "";

  /* 4. work. Case 01 from work.js, case 02 from the growth result, then the strip */
  const nurture = C.liveWork().find((w) => w.home);
  let case01 = "";
  if (nurture) {
    const h = nurture.home;
    const facts = gate.live(h.facts, `A fact of ${nurture.slug}`).map((f) => f.value
      ? `<div class="fact"${gate.attr(f)}><p class="fact__v">${esc(f.value)}</p><p class="fact__t">${esc(f.label)}</p>${gate.note(f)}</div>`
      : `<div class="fact fact--need"${gate.attr(f)}>${esc(f.label)}${gate.note(f)}</div>`).join("");
    const logo = imageDims(`/assets/logos/${nurture.logo}.png`);
    const siteLive = h.site && gate.shown(h.site);
    const links = [
      C.hasStudy(nurture) ? `<a href="/work/${nurture.slug}/" data-cta="case01" data-offer="${nurture.slug}">Read the case study</a>` : "",
      siteLive ? `<a class="tlink" href="${attr(h.site.url)}" target="_blank" rel="noopener"${gate.attr(h.site)}>See the live site</a>` : ""
    ].filter(Boolean).join("");
    case01 = `<article class="case case--01" aria-labelledby="case01-title">
<div class="case__vis rvs">
<div class="shot">
<div class="shot__bar" aria-hidden="true"><i></i><i></i><i></i>${when(h.site, () => `<span>${esc(h.site.label)}</span>`)}</div>
<div class="shot__win">${C.pic(h.shots.desktop.src, { alt: h.shots.desktop.alt, w: h.shots.desktop.w, h: h.shots.desktop.h, imgCls: "scrollD" })}</div>
</div>
<div class="shot__phone"><div class="shot__pwin">${C.pic(h.shots.phone.src, { alt: h.shots.phone.alt, w: h.shots.phone.w, h: h.shots.phone.h, imgCls: "scrollM" })}</div></div>
</div>
<div class="case__txt rv">
${logo ? `<p class="case__logo"><img src="/assets/logos/${nurture.logo}.png" width="${logo.w}" height="${logo.h}" alt="${attr(nurture.client)}" loading="lazy" decoding="async"></p>` : ""}
<p class="case__meta"><b>Case 01</b>&nbsp;&nbsp; ${esc(h.place)}</p>
<h3 class="case__h" id="case01-title">${esc(h.headline)}</h3>
<p class="case__p">${esc(h.text)}</p>
${when(facts, () => `<div class="facts">${facts}</div>`)}
${when(links, () => `<p class="case__links">${links}${siteLive ? gate.note(h.site) : ""}</p>`)}
</div>
</article>`;
  }

  const nda = site.ndaCase;
  const growth = nda && gate.live(site.results, "A result").find((r) => r.key === nda.result);
  let case02 = "";
  if (growth) {
    const m = /^([^\d]*)([\d.]+)(.*)$/.exec(growth.value) || ["", "", growth.value, ""];
    const pct = (a, b) => `${Math.round((a / b) * 1000) / 10}%`;
    const row = (label, w, value, after, gap) => `<span class="bars__k${gap ? " bars__gap" : ""}">${label}</span><span class="bars__t${gap ? " bars__gap" : ""}"><i class="${after ? "is-after" : ""}" style="width:${w}"></i></span><span class="bars__v${gap ? " bars__gap" : ""}">${esc(value)}</span>`;
    const yt = growth.youtube;
    const lead = nda.lead && gate.shown(nda.lead) ? `<span${gate.attr(nda.lead)}>${esc(nda.lead.text)}</span> ` : "";
    case02 = `<article class="case case--02" id="results" aria-labelledby="case02-title">
<div class="case__txt rv">
<p class="nda"><span class="nda__bar" aria-hidden="true"></span><span>Name under NDA</span></p>
<p class="case__meta"><b>Case 02</b>&nbsp;&nbsp; ${esc(nda.kind)}</p>
<h3 class="case__h" id="case02-title">${lead}${esc(nda.headline)}</h3>
${gate.note(nda.lead)}
<p class="case__p">${esc(nda.text)}</p>
${when(site.bookingUrl, () => `<p class="case__links">${call("Ask me about it on a call", "case02")}</p>`)}
</div>
<div class="case__vis rvs">
<div class="big">
<p class="big__n"><span class="count" aria-hidden="true" style="--to:${parseInt(m[2], 10)}" data-pre="${attr(m[1])}" data-post="${attr(m[3])}"></span><span class="sr-only">${esc(growth.value)}</span>${PEN_CIRCLE}</p>
<p class="big__cap">${esc(nda.caption)}</p>
<div class="bars">
${row(esc("Before"), pct(growth.before, growth.after), growth.bl, false)}
${row(esc("After"), "100%", growth.al, true)}
${yt ? row('YouTube<span class="hide-p"> before</span>', pct(yt.before, yt.after), String(yt.before), false, true) + "\n" + row('YouTube<span class="hide-p"> after</span>', "100%", String(yt.after), true) : ""}
</div>
<p class="big__src">${esc(nda.source)}</p>
</div>
</div>
</article>`;
  }

  const results = Object.fromEntries(gate.live(site.results, "A result").map((r) => [r.key, r]));
  const stripNums = (site.homeStrip || []).filter((s) => results[s.key]).map((s) => `<p class="strip__n"${gate.attr(results[s.key])}><span class="strip__v">${esc(results[s.key].value)}</span><span class="strip__t">${esc(s.label)}</span></p>`).join("");
  const strip = `<div class="strip rv">
${when(stripNums, () => `<div class="strip__nums">${stripNums}</div>`)}
<p class="strip__note">Most of my client work is under NDA. This is what I can show here. ${call("The rest, on a call.", "strip")}</p>
</div>`;

  const workSec = `<section class="sec2 sec2--alt" id="work">
<div class="w2">
<p class="label">01&nbsp;&nbsp; Work</p>
<h2 class="h2v rv">Brands I have done this for.</h2>
${case01}
${case02}
${strip}
</div>
</section>`;

  /* 5. posts I designed, a row to drag or swipe */
  const kind = (k) => { const i = k.indexOf(", "); return i < 0 ? esc(k) : `${esc(k.slice(0, i))}<span class="hide-p">${esc(k.slice(i))}</span>`; };
  const cards = (site.galleryPosts || []).map((p) => `<figure class="flow__c">${C.pic(p.src, { alt: p.alt, imgCls: "post flow__img" })}<figcaption class="flow__cap"><span class="flow__n">${esc(p.name)}</span><span class="flow__k">${kind(p.kind)}</span></figcaption></figure>`).join("\n");
  const posts = cards ? `<section class="sec2 posts2" id="posts" aria-labelledby="posts-title">
<div class="w2 posts2__head">
<div><p class="label">02&nbsp;&nbsp; Posts</p><h2 class="h2v rv" id="posts-title">Posts I designed.</h2></div>
<p class="posts2__intro">Concepts for made up brands, and remakes of real ones that are not my clients.<span class="hide-p"> Every one made by me.</span></p>
</div>
<div class="flow" data-drag tabindex="0" role="region" aria-label="Posts I designed. Scroll sideways for more">
${cards}
<div class="flow__c flow__more"><span class="pen">a couple more</span><span>dropping soon</span></div>
</div>
<p class="pen flow__swipe" aria-hidden="true">swipe</p>
</section>` : "";

  /* 6. the free audit, the one dark band. /#audit lands on the band and
     /#request, from old emails, on the form inside it. */
  const auditSec = `<section class="audit2" id="audit" aria-labelledby="audit-title">
<div class="w2 audit2__grid">
<div class="audit2__copy rv">
<p class="label audit2__label">03&nbsp;&nbsp; Start here</p>
<h2 class="h2v audit2__h" id="audit-title">${underlined("Start with a free audit.", "free audit", "#EA9999")}</h2>
<p class="audit2__p">Send me your website. In 3 working days you get a written audit of your website, social, email and search, with the fixes worth doing first. Yours to keep.</p>
<div class="audit2__form" id="request">${C.auditForm({ id: "a", where: "audit", page: "/" })}</div>
</div>
<div class="audit2__side rv">
<div class="apgs">
<div class="apg apg--1" aria-hidden="true">${AUDIT_PAGE}</div>
<div class="apg apg--2" aria-hidden="true">${AUDIT_PAGE}</div>
<div class="apg apg--3" aria-hidden="true">${AUDIT_PAGE}</div>
<p class="pen apgs__note">6 pages, yours to keep</p>
</div>
<h3 class="days2__t">Then, your first 90 days.</h3>
<ol class="days2">
${DAYS.map(([d, t]) => `<li class="days2__r rv"><span class="days2__d">${esc(d)}</span><span class="days2__p">${bold(t)}</span></li>`).join("\n")}
</ol>
</div>
</div>
</section>`;

  /* 7. hi, I am Pratim. The id questions keeps the old /#questions links landing on the page. */
  const me = `<section class="sec2 me" id="questions" aria-labelledby="me-title">
<div class="w2 me__grid">
<div class="me__ph rvs">${C.pic(site.notePhoto, { alt: site.notePhotoAlt, w: 720, h: 900, imgCls: "me__img" })}<p class="pen me__pen">Taktsang, Bhutan</p></div>
<div class="me__txt rv">
<h2 class="h2v" id="me-title">Hi, I am Pratim.</h2>
<p class="me__p1">I live in India and work remotely with tourism brands around the world. You talk to me, not an account manager, and I reply within one working day.</p>
<p class="me__p2">I started inside PATA and ATTA. Now I run marketing for brands that would rather spend their time on their guests.</p>
<p class="me__sig">Pratim</p>
<p class="me__links">${call("Book a call", "about")}<a class="tlink" href="${attr(site.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></p>
</div>
</div>
</section>`;

  const body = [hero, band, logos, workSec, posts, auditSec, me].filter(Boolean).join("\n");
  const title = `${site.name} | Marketing for tourism brands`;
  const description = "I run marketing for tourism brands. Social media, email, ads and your website, done by me. Free written audit in 3 working days.";
  const nodes = [
    schema.website(),
    schema.webPage({ url: "/", name: `${site.name}, marketing for tourism brands`, description: `${site.line} Hand me all of it, or just the part that is stuck. Social media, email, ads and your website. I live in India and work remotely. Free written audit in 3 working days.`, dateModified: site.lastUpdated, speakable: [".hero2__h", ".hero2__p"] }),
    schema.business(),
    schema.personStub()
  ];

  return [{
    path: "/",
    file: "index.html",
    nav: "home",
    bodyClass: "page--home",
    title,
    description,
    ogTitle: title,
    schema: nodes,
    images: [{ src: site.ogImage, title: site.name }, { src: `${site.notePhoto.replace("720x900", "1200x1500")}.jpg`, title: site.notePhotoAlt }],
    body,
    lastmod: site.lastUpdated
  }];
};
