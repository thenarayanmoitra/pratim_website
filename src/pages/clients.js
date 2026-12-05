/* Client type pages. Each ends in the audit form. */
"use strict";
const site = require("../../assets/data/site.js");
const clients = require("../../assets/data/clients.js");
const episodes = require("../../assets/data/whatif.js");
const schema = require("../partials/schema.js");
const C = require("../partials/components.js");
const { esc, when } = require("../lib.js");

function page(c) {
  /* the result that fits this client type best, from site.results */
  const result = site.results.find((r) => r.key === c.caseSlug) || site.results[0];
  const who = c.label.toLowerCase().replace(/^dmcs/, "DMCs");
  /* one of them, in the middle of a sentence */
  const one = /^[A-Z]{2}/.test(c.clientType) ? c.clientType : c.clientType.charAt(0).toLowerCase() + c.clientType.slice(1);
  const resultCard = C.resultCard(result);
  const quote = C.quoteCard(c.testimonial, { highlight: false });
  const eps = episodes.filter((e) => e.clientType === c.clientType).sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));
  const body = `<section class="pagehero">
<div class="wrap pagehero__grid">
<div>
${C.breadcrumbs([{ name: "Home", url: "/" }, { name: c.label, url: `/for/${c.slug}/` }])}
<h1>${esc(c.headline)}</h1>
<p class="lead">${esc(c.intro)}</p>
<p class="summary">Marketing for ${esc(who)} by Pratim Narayan Moitra. Start with a free written audit in 3 working days.</p>
<div class="btns">${C.btn("Get a free audit", "#request", { kind: "primary", cta: "client-hero", offer: "audit" })}${C.btn("See a sample audit", "/audit/", { kind: "ghost", cta: "client-hero", offer: "audit-sample" })}</div>
</div>
<aside class="pagehero__aside">${C.resultsRow()}</aside>
</div>
</section>
${when(resultCard, () => `<section class="section section--tint">
<div class="wrap">
${C.head({ title: "The result that fits you best." })}
${resultCard}
<p class="small">${C.textlink("All the numbers", "/#results", { arrow: true })}</p>
</div>
</section>`)}
${when(eps.length, () => `<section class="section">
${C.row({
    cls: "row--episodes",
    title: `<h2>What If, for ${esc(who)}</h2>`,
    intro: `<p>I rebuild one post from a brand like yours. Drag to compare.</p>`,
    items: eps.map((e) => C.episodeCard(e)),
    ariaLabel: "What If episodes, scroll sideways for more",
    headExtra: `<div class="wrap row__after">${C.textlink("See all episodes", "/whatif/", { arrow: true })}</div>`
  })}
</section>`)}
${when(quote, () => `<section class="section">
<div class="wrap">
<p class="label">What a past client said</p>
<div class="quotes quotes--one">${quote}</div>
</div>
</section>`)}
${C.closeBand({ id: "c", where: "client-page", page: `/for/${c.slug}/`, title: "Start with a free audit.", text: `Send the website of your ${esc(one)}. In 3 working days you get a written audit of your website, social, email and search. Keep it either way.`, pen: "yours to keep either way" })}`;
  return {
    path: `/for/${c.slug}/`,
    file: `for/${c.slug}/index.html`,
    nav: "",
    bodyClass: "page--client",
    title: c.title,
    description: c.description,
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: c.label, url: `/for/${c.slug}/` }],
    body,
    lastmod: site.lastUpdated
  };
}

module.exports = () => clients.map(page);
