/* /audit/, the one offer page. */
"use strict";
const site = require("../../assets/data/site.js");
const schema = require("../partials/schema.js");
const C = require("../partials/components.js");
const { PEN_UNDERLINE } = require("../lib.js");

function audit() {
  const body = `<section class="pagehero">
<div class="wrap pagehero__grid">
<div>
${C.breadcrumbs([{ name: "Home", url: "/" }, { name: "Free audit", url: "/audit/" }])}
<h1 data-pen>Send me your website. Get back <span class="mark">a written audit.${PEN_UNDERLINE}</span></h1>
<p class="lead">A written report covering your website, social, email and search, in your inbox within 3 working days, with the three fixes worth doing first. Every audit includes one of your own posts, remade. No call needed. Built for tourism associations, DMCs, hotels and tourism boards.</p>
<div class="btns">${C.btn("Get my free audit", "#request", { kind: "primary", cta: "audit-hero", offer: "audit" })}</div>
</div>
<aside class="pagehero__aside">
<ul class="risk risk--stack"><li>Written, so you can forward it</li><li>Scored out of 10, four areas</li><li>In 3 working days, no call needed</li></ul>
</aside>
</div>
</section>
<section class="section section--tint">
<div class="wrap scoregrid">
<div class="scoregrid__copy">
${C.head({ title: "What the report card looks like." })}
<ul class="ticks">
<li>A score for your website, social, email and search</li>
<li>What I found, in plain English, with the numbers behind it</li>
<li>The three fixes worth doing first, whoever does them</li>
<li>What the gaps cost you, in bookings and enquiries</li>
<li>One of your own posts, remade, in every audit</li>
<li>Written, so you can forward it to your board or owner</li>
</ul>
</div>
${C.reportCard()}
</div>
</section>
<section class="section">
<div class="wrap">
${C.head({ title: "The six pages inside a sample audit." })}
${C.auditViewer()}
</div>
</section>
${C.closeBand({ id: "c", where: "audit-page", page: "/audit/", label: "The free audit", title: "Request your free audit.", text: `The report lands in your inbox within 3 working days, from ${site.email}, with one of your own posts remade. No call needed and nobody will chase you. If you'd rather talk first, ${C.textlink("book a call", site.bookingUrl, { book: "audit-page" })}.`, boxTitle: "Send me your website." })}`;
  return {
    path: "/audit/",
    file: "audit/index.html",
    nav: "",
    bodyClass: "page--audit",
    title: "Free written audit of your tourism marketing in 3 working days",
    description: "A free written audit of your tourism brand's website, social, email and search, scored out of 10, with three fixes and one post remade. In 3 working days.",
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "Free audit", url: "/audit/" }],
    body,
    lastmod: site.lastUpdated
  };
}

module.exports = () => [audit()];
