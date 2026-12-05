/* /work/ and the case studies under it. /work/ lists the wins from
   assets/data/work.js that are in this build. An entry with sections gets a
   case study at /work/<slug>/. The numbers, the images and the testimonial
   of a case study each appear only once they are supplied and in the build. */
"use strict";
const fs = require("fs");
const path = require("path");
const site = require("../../assets/data/site.js");
const schema = require("../partials/schema.js");
const C = require("../partials/components.js");
const gate = require("../gate.js");
const { esc, attr, when, imageDims } = require("../lib.js");

const ROOT = path.join(__dirname, "..", "..");
const WORK = { name: "Work", url: "/work/" };

/* an image slot. src is a path under /assets without the extension. An empty
   src, or one with no file behind it, draws nothing. */
function shot(img, caption = "") {
  if (!img || !img.src) return "";
  const dims = imageDims(img.src + ".jpg");
  if (!dims) return "";
  const webp = fs.existsSync(path.join(ROOT, img.src + ".webp"));
  const tag = `<img src="${attr(img.src)}.jpg" width="${dims.w}" height="${dims.h}" alt="${attr(img.alt || "")}" loading="lazy" decoding="async">`;
  return `<figure class="shot">${webp ? `<picture><source type="image/webp" srcset="${attr(img.src)}.webp">${tag}</picture>` : tag}${when(caption, () => `<figcaption class="label">${esc(caption)}</figcaption>`)}</figure>`;
}

function index() {
  const list = C.liveWork();
  const body = `<section class="pagehero pagehero--tight">
<div class="wrap">
${C.breadcrumbs([{ name: "Home", url: "/" }, WORK])}
<h1>Brands I have done this for.</h1>
<p class="lead">The brands I work with, and what I did for each.</p>
</div>
</section>
<section class="section section--tint">
<div class="wrap workwins">
${C.wins()}
</div>
</section>
<section class="proof" aria-label="Clients">
<div class="wrap">
${C.logoRow()}
</div>
</section>
${C.closeBand({ id: "c", where: "work-page", page: "/work/", text: "Send your website. In 3 working days you get a written audit of your website, social, email and search, with the fixes worth doing first.", pen: "yours to keep either way" })}`;
  const studies = list.filter(C.hasStudy);
  return {
    path: "/work/",
    file: "work/index.html",
    nav: "work",
    bodyClass: "page--work",
    title: "Work. Tourism brands Pratim Narayan Moitra has worked with",
    description: "The tourism brands Pratim Narayan Moitra works with and what he did for each, starting with a website and social media rebrand for Nurture Wellness Village.",
    schema: [schema.personStub()].concat(studies.length ? [schema.itemList("Case studies", studies.map((w) => ({ name: w.client, url: `/work/${w.slug}/` })))] : []),
    breadcrumbs: [{ name: "Home", url: "/" }, WORK],
    body,
    lastmod: site.lastUpdated
  };
}

function study(w) {
  const url = `/work/${w.slug}/`;
  const headline = `A ${w.kind.charAt(0).toLowerCase() + w.kind.slice(1)} for ${w.client}.`;
  const description = `${w.client}. ${w.card}`.slice(0, 158);
  const metrics = C.metricCards(w, "winnums--page");
  const im = w.images || {};
  const web = [shot(im.before, "Before"), shot(im.after, "After")].filter(Boolean);
  const posts = (im.posts || []).map((p) => shot(p)).filter(Boolean);
  const quote = w.testimonial ? C.quoteCard(w.testimonial) : "";
  const logo = C.partnerLogo(w.logo, w.client);
  const facts = [
    ["Client", w.client],
    ["The job", w.kind],
    w.channels && w.channels.length ? ["Channels", w.channels.join(", ")] : null,
    w.since ? ["Since", w.since] : null
  ].filter(Boolean);
  const body = `<article${gate.attr(w)}>
<section class="pagehero">
<div class="wrap pagehero__grid">
<div>
${C.breadcrumbs([{ name: "Home", url: "/" }, WORK, { name: w.client, url }])}
<p class="label">Case study</p>
<h1>${esc(headline)}</h1>
<p class="lead">${esc(w.card)}</p>
${gate.note(w)}
</div>
<aside class="pagehero__aside">
${when(logo, () => `<p class="win__logo">${logo}</p>`)}
<dl class="facts__list">${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
</aside>
</div>
</section>
<section class="section section--tint">
<div class="wrap">
<dl class="ships">${w.sections.map((x) => `<div class="ships__item"><dt>${esc(x.title)}</dt><dd>${esc(x.text)}</dd></div>`).join("")}</dl>
</div>
</section>
${when(web.length, () => `<section class="section">
<div class="wrap">
${C.head({ title: "The website, before and after." })}
<div class="shots">${web.join("")}</div>
</div>
</section>`)}
${when(posts.length, () => `<section class="section${web.length ? " section--tint" : ""}">
<div class="wrap">
${C.head({ title: "Three posts from the feed." })}
<div class="shots shots--posts">${posts.join("")}</div>
</div>
</section>`)}
${when(metrics, () => `<section class="section">
<div class="wrap">
${C.head({ title: "What happened." })}
${metrics}
</div>
</section>`)}
${when(quote, () => `<section class="section">
<div class="wrap">
<p class="label">In their words</p>
<div class="quotes quotes--one">${quote}</div>
</div>
</section>`)}
</article>
${C.closeBand({ id: "c", where: "case-study", page: url, title: "Want the same for your brand?", text: "It starts with a free written audit of your website, social, email and search, in 3 working days.", pen: "yours to keep either way" })}`;
  return {
    path: url,
    file: `work/${w.slug}/index.html`,
    nav: "work",
    bodyClass: "page--work",
    title: `${w.client} case study`,
    description,
    ogType: "article",
    schema: [schema.personStub(), schema.article({ url, headline, description, image: site.ogImage, datePublished: w.published || site.lastUpdated, dateModified: site.lastUpdated, about: { "@type": "Organization", name: w.client }, articleSection: "Case study", keywords: [w.kind].concat(w.channels || []).join(", ") })],
    breadcrumbs: [{ name: "Home", url: "/" }, WORK, { name: w.client, url }],
    body,
    lastmod: site.lastUpdated
  };
}

module.exports = () => [index(), ...C.liveWork().filter(C.hasStudy).map(study)];
