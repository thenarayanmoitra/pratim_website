/* About, start, compare, privacy, work with me and the 404 page. */
"use strict";
const site = require("../../assets/data/site.js");
const compare = require("../../assets/data/compare.js");
const episodes = require("../../assets/data/whatif.js");
const schema = require("../partials/schema.js");
const C = require("../partials/components.js");
const { esc, attr, when, fmtDate, ARROW, penLine } = require("../lib.js");

/* the small pen arrow beside a pen note, pointing up at what it describes */
const NOTE_ARROW = '<svg class="pen__arrow" viewBox="0 0 64 44" fill="none" stroke="#CC0000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 38C22 40 44 30 56 8"></path><path d="M42 10L57 6L59 21"></path></svg>';

/* The About page, built from the homepage's parts. A hero with the pen
   underline and a tilted portrait, the credentials row and the logos, where
   I have worked as a timeline, how I work, the quotes, the quick facts and
   the closing band with the form. */
function about() {
  const profiles = site.socialProfiles.filter((p) => p.url);
  const names = site.partners.map((p) => (p.name === "World Food Travel Association" ? "the " + p.name : p.name));
  const worked = names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  const CREDS = [
    ["PATA", "The only candidate selected from north India"],
    ["ATTA", "First Indian intern, kept on from 3 to 11 months"],
    ["WFTA", "Digital systems and marketing today"],
    ["Masters", "In Tourism Management, Amity University"]
  ];
  const STORY = [
    ["PATA", "The Pacific Asia Travel Association picked me as the only intern from north India, and its CEO personally endorsed my work."],
    ["ATTA", "At the Adventure Travel Trade Association I was the first intern from India, and a 3 month role became 11 months."],
    ["WFTA", "Today I run digital systems and marketing for the World Food Travel Association."],
    ["Brands", "Since then I have worked with Nurture Wellness Village, Kipling India Travels, Druk Asia, GBTA and Adventure.travel."]
  ];
  const WAYS = [
    ["You see how I think before you pay.", "Every project starts with a free written audit. If the work isn't right for you, you keep the audit and we part as friends."],
    ["One person, start to finish.", "I plan the month, make the work and walk you through the numbers myself. Nothing is handed to someone you haven't met."],
    ["Your hours, not mine.", "For US clients, posts and replies are ready before your morning. For European clients, our afternoons overlap, and that's when we talk. I reply within one working day."],
    ["Proof every month.", "One page with three numbers that moved, what drove them and what changes next month. Your board can read it in two minutes."],
    ["End to end, videos included.", "I work out what goes where and when, make the posts, the emails and the Reels, publish them, answer the comments and report the numbers."],
    ["You see the value, or month four is free.", "We agree two targets from your own numbers in week one. If we miss them at day 90, the next month costs nothing."]
  ];
  const FACTS = [
    ["Name", "Pratim Narayan Moitra, also written Pratim Narayan and Pratim N. Moitra"],
    ["Role", `${esc(site.role)}. Runs digital systems and marketing for the World Food Travel Association`],
    ["Based in", "India, working with tourism brands worldwide"],
    ["Does", "Social media, email marketing, video and Reels, paid ads, website updates and landing pages, monthly reporting and marketing coordination"],
    ["Works with", `<a href="/for/associations/">Tourism associations and trade bodies</a>, <a href="/for/dmcs/">DMCs and tour operators</a>, <a href="/for/hotels/">boutique hotels and resorts</a>, <a href="/for/boards/">tourism boards</a> and <a href="/for/academies/">travel academies</a>`],
    ["Has worked with", esc(worked)],
    ["Work", `<a href="/work/">Wins and case studies</a>`],
    ["Free tools", `<a href="/start/">The 40 point checklist and the self scoring quiz</a>`],
    ["Education", "Masters in Tourism Management, Amity University. BBA in Marketing"],
    ["Certifications", "ATTA and HubSpot Academy"],
    ["Contact", `<a href="mailto:${site.email}">${site.email}</a>`],
    ["LinkedIn", `<a href="${attr(site.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/pratimnarayan</a>`]
  ].concat(profiles.filter((p) => p.name !== "LinkedIn").map((p) => [esc(p.name), `<a href="${attr(p.url)}" target="_blank" rel="noopener">${esc(p.url.replace(/^https?:\/\/(www\.)?/, ""))}</a>`]));

  const body = `<article class="aboutpage">
<section class="abhero">
<div class="wrap abhero__grid">
<div class="abhero__copy">
<p class="label">${esc(site.name)}, ${esc(site.label.toLowerCase())}</p>
<h1 class="h1" data-pen>Hi, I'm Pratim.<br> ${penLine("I do the work myself.", "the work myself")}</h1>
<p class="sub">I run marketing for tourism brands, from India. I plan the month, make the work, publish, reply and report. I take a small number of brands at a time, so yours gets my full attention.</p>
<div class="btns">${C.btn("Get my free audit", "#request", { kind: "primary", cta: "about-hero", offer: "audit" })}${C.textlink("Book a call", site.bookingUrl, { book: "about-hero" })}</div>
</div>
<figure class="abprint">
${C.portrait({ eager: true, sizes: "(max-width: 760px) 78vw, 400px", variant: "profile", cls: "abprint__img" })}
<figcaption class="pen abprint__note">you work with me directly${NOTE_ARROW}</figcaption>
</figure>
</div>
</section>

<section class="proof" aria-label="Credentials and organisations">
<div class="wrap">
<ul class="creds">
${CREDS.map(([v, t]) => `<li class="fig"><span class="fig__v">${esc(v)}</span><span class="fig__t">${esc(t)}</span></li>`).join("\n")}
</ul>
${C.logoRow()}
</div>
</section>

<section class="sec" id="story">
<div class="wrap">
<p class="label">Where I've worked</p>
<h2 class="h2">Where I've worked, and what it taught me.</h2>
<p class="lede">Two travel associations first, then the association I work for today and the brands I work with now.</p>
<ol class="days">
${STORY.map(([h, p], i) => `<li class="day${i === STORY.length - 1 ? " day--last" : ""}"><span class="day__dot" aria-hidden="true"></span><h3 class="day__h">${esc(h)}</h3><p class="day__p">${esc(p)}</p></li>`).join("\n")}
</ol>
</div>
</section>

<section class="sec sec--alt" id="how">
<div class="wrap">
<p class="label">How I work</p>
<h2 class="h2">What working with me looks like.</h2>
<div class="ways">
${WAYS.map(([h, p], i) => `<div class="do__row"><span class="do__n" aria-hidden="true">${i + 1}</span><div><h3 class="do__h">${esc(h)}</h3><p class="do__p">${esc(p)}</p></div></div>`).join("\n")}
</div>
</div>
</section>

<section class="sec" id="words">
<div class="wrap">
<p class="label">In their words</p>
<h2 class="h2">What the people I worked with say.</h2>
<div class="quotes quotes--both">
${C.quoteCards(["murray", "diego", "ashley"])}
</div>
</div>
</section>

<section class="sec sec--alt" id="facts">
<div class="wrap">
<p class="label">Quick facts</p>
<h2 class="h2">The short version.</h2>
<dl class="abfacts">
${FACTS.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("\n")}
</dl>
${C.lastUpdated(site.lastUpdated)}
</div>
</section>
${C.closeBand({ id: "c", where: "about-page", page: "/about/", label: "Start", title: "Two ways to start.", text: `Get a free written audit in 3 working days, or ${C.textlink("book a call", site.bookingUrl, { book: "about-page" })}. The audit is yours to keep either way.` })}
</article>`;
  return {
    path: "/about/",
    file: "about/index.html",
    nav: "about",
    bodyClass: "page--about",
    title: "About Pratim Narayan Moitra",
    description: "Pratim Narayan Moitra is a tourism marketing specialist based in India who has worked with PATA, ATTA, the World Food Travel Association and GBTA.",
    ogType: "profile",
    schema: [schema.profilePage(site.lastUpdated), schema.website(), schema.business()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "About", url: "/about/" }],
    body,
    lastmod: site.lastUpdated
  };
}

function start() {
  const latest = episodes.slice().sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1))[0];
  const wa = C.whatsappUrl();
  const body = `<section class="startpage">
<div class="wrap startpage__in">
<p class="wordmark wordmark--big">pratim n. moitra</p>
<h1>Marketing for tourism brands, with a free audit to start.</h1>
<p class="lead">Pratim Narayan Moitra. I've worked with PATA, ATTA, WFTA and GBTA.</p>
<nav class="stack" aria-label="Start here">
${C.btn("Free audit", "/audit/", { kind: "primary", block: true, cta: "start", offer: "audit" })}
${C.btn("See my work", "/work/", { kind: "ghost", block: true, cta: "start", offer: "work" })}
${C.btn("Latest What If episode", `/whatif/${latest.slug}/`, { kind: "ghost", block: true, cta: "start", offer: "whatif" })}
${C.btn("The 40 point checklist", "#checklist", { kind: "ghost", block: true, cta: "start", offer: "checklist" })}
${C.btn("Get my newsletter", "#newsletter", { kind: "ghost", block: true, cta: "start", offer: "newsletter" })}
${C.btn("The self scoring quiz", "#selfcheck", { kind: "ghost", block: true, cta: "start", offer: "quiz" })}
${when(wa, () => C.btn("WhatsApp me", wa, { kind: "ghost", block: true, extra: ' data-whatsapp="start"', arrow: false }))}
${C.btn("Book a call", site.bookingUrl, { kind: "ghost", block: true, book: "start", arrow: false })}
${C.btn("LinkedIn", site.linkedin, { kind: "ghost", block: true, arrow: false })}
</nav>
</div>
</section>
<section class="section section--tint">
<div class="wrap">${C.quiz()}</div>
</section>
<section class="section section--dark">
<div class="wrap">${C.checklistForm()}</div>
</section>`;
  return {
    path: "/start/",
    file: "start/index.html",
    nav: "",
    bodyClass: "page--start",
    title: "Start here. Free audit, my work and the What If series",
    description: "Every way to start with Pratim Narayan Moitra in one place. A free written audit, his work, the latest What If episode, the 40 point checklist and the quiz.",
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "Start", url: "/start/" }],
    body,
    lastmod: site.lastUpdated
  };
}

function comparePage() {
  /* a tick, a dash, the word Varies, or a short line of text */
  const cell = (v) => v === true ? '<span class="tick" role="img" aria-label="Yes"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8"/></svg></span>' : v === false ? '<span class="notick" role="img" aria-label="No"></span>' : v === "varies" ? '<span class="varies">Varies</span>' : `<span class="cmp__text">${esc(v)}</span>`;
  const sources = compare.sources || [];
  const body = `<section class="pagehero pagehero--tight">
<div class="wrap">
${C.breadcrumbs([{ name: "Home", url: "/" }, { name: "Compare", url: "/compare/" }])}
<h1>How this compares.</h1>
<p class="lead">An honest look at the four ways a tourism brand usually gets its marketing done. Where a column could go either way, it says so.</p>
</div>
</section>
<section class="section section--tint">
<div class="wrap">
<table class="cmp" data-cmp>
<thead><tr><th scope="col" class="cmp__corner"><span class="sr-only">What you get</span></th>${compare.columns.map((c) => `<th scope="col"${c.key === "pratim" ? ' class="cmp__me"' : ""}>${esc(c.label)}</th>`).join("")}</tr></thead>
<tbody>
${compare.rows.map((r) => `<tr${r.money ? ' class="cmp__cost" data-row="cost"' : ""}><th scope="row">${esc(r.label)}</th>${compare.columns.map((c) => `<td data-label="${attr(c.label)}"${c.key === "pratim" ? ' class="cmp__me"' : ""}>${cell(r[c.key])}</td>`).join("")}</tr>`).join("\n")}
</tbody>
</table>
${when(sources.length, () => `<p class="small cmp__src">Sources. ${sources.map((x, i) => `${i ? (i === sources.length - 1 ? ", and " : ", ") : ""}<a href="${attr(x.url)}" target="_blank" rel="noopener">${esc(x.label)}</a>`).join("")}.</p>`)}
</div>
</section>
${C.closeBand({ id: "c", where: "compare-page", page: "/compare/", title: "See how I think before you decide.", text: "Get a free written audit of your website, social, email and search in 3 working days. It is yours to keep either way." })}`;
  return {
    path: "/compare/",
    file: "compare/index.html",
    nav: "",
    bodyClass: "page--compare",
    title: "How this compares with an agency, an in house hire or a marketplace",
    description: "How working with Pratim Narayan Moitra compares with a Western travel marketing agency, an in house hire and a freelance marketplace for tourism marketing.",
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "Compare", url: "/compare/" }],
    body,
    lastmod: site.lastUpdated
  };
}

function privacy() {
  const body = `<section class="pagehero pagehero--tight">
<div class="wrap">
${C.breadcrumbs([{ name: "Home", url: "/" }, { name: "Privacy", url: "/privacy/" }])}
<h1>What I collect, and what I do with it.</h1>
<p class="lead">Short version. I collect what you type into a form, I count page visits, and I never sell anything to anyone.</p>
</div>
</section>
<section class="section section--tint">
<div class="wrap"><article class="prose">
<h2>The free audit</h2>
<p>When you ask for the free audit, your website or Instagram handle and your work email go to Formspree, which forwards them to my inbox. If you answer the five optional questions afterwards, who decides on marketing spend, what you want more of this year, the kind of organisation you run, your country and the budget you have in mind go the same way. I use them to write your audit, email it to you and reply if you write back. You are not added to a mailing list.</p>
<h2>The self check</h2>
<p>Your answers to the seven questions stay in your browser. Nothing is sent anywhere.</p>
<h2>The CV and checklist forms</h2>
<p>When you ask for my CV or the checklist, your email address goes to two places. Formspree forwards it to my inbox so I know who asked. Resend delivers the email with the file attached. I use your address to send what you asked for and to reply if you write back. You are not added to a mailing list.</p>
<h2>The newsletter and the What If list</h2>
<p>When you sign up for the newsletter, or for an email when a new What If episode goes up, your email address goes to Formspree, which forwards it to my inbox. I use it to send you what you signed up for and nothing else. To leave, reply to any of those emails and I take you off the list.</p>
<h2>Booking a call</h2>
<p>The booking calendar is run by Cal.com. Anything you enter there, such as your name, email and notes, is collected by Cal.com under their own privacy policy and shared with me so the call can happen.</p>
<h2>Analytics and cookies</h2>
<p>This site uses Google Analytics to count visits and see which parts of the page get read and which buttons get clicked. That involves cookies set by Google. I look at the numbers in aggregate and make no attempt to identify individual visitors.</p>
<p>If you visit from Europe, including the UK and Switzerland, Google Analytics may not use cookies until you choose Allow in the notice at the foot of the page. If you choose No thanks, it stays that way. Anyone, anywhere, can change the choice at any time with the Cookies button at the foot of every page. No advertising cookies are ever used.</p>
<h2>What your browser remembers</h2>
<p>Your browser keeps three small notes for this site. Your cookie choice. Whether you closed the small offer card, so it stays closed. And any campaign tag on the link you arrived by, for that visit only. None of them identifies you, and clearing your site data removes them.</p>
<h2>What I never do</h2>
<ul>
<li>Sell, rent or share your details with anyone else</li>
<li>Add you to a newsletter you did not ask for</li>
<li>Run advertising or retargeting pixels</li>
</ul>
<h2>Your choices</h2>
<p>Email me at <a href="mailto:${site.email}">${site.email}</a> and I will delete anything you have sent me, tell you what I hold or correct it. You can block analytics cookies in your browser, or with the Cookies button, and the site works exactly the same.</p>
<h2>Changes</h2>
<p>If this policy changes, the new version appears on this page. It was last reviewed on 4 December 2026.</p>
</article></div>
</section>`;
  return {
    path: "/privacy/",
    file: "privacy/index.html",
    nav: "",
    bodyClass: "page--privacy",
    title: "Privacy",
    description: "What pratimnarayan.com collects through its forms, booking calendar and analytics, what happens to it, and how to have it deleted.",
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "Privacy", url: "/privacy/" }],
    body,
    lastmod: "2026-12-04"
  };
}

/* Three ways to work with me. A monthly engagement, a fixed project or white
   label work. The one picked goes into the booking. The CV form sits at the
   foot, for anyone hiring for a role. */
function workWithMe() {
  const OPTIONS = [
    { value: "A monthly engagement", title: "A monthly engagement", text: "I run your marketing month after month, against two targets we agree in week one." },
    { value: "A fixed project", title: "A fixed project", text: "An event push, a past guest email campaign or a launch, scoped up front with a clear finish line." },
    { value: "White label", id: "white-label", title: "White label for agencies and marketers", text: "I produce the content, the emails and the reports under your brand, so you can take on more clients without hiring. Your clients hear my name only if you want them to." }
  ];
  const body = `<section class="pagehero">
<div class="wrap hire">
<div class="hire__intro">
${C.breadcrumbs([{ name: "Home", url: "/" }, { name: "Work with me", url: "/work-with-me/" }])}
<h1>Three ways to work with me.</h1>
<p class="lead">I have worked with PATA, ATTA, GBTA and the World Food Travel Association. Pick the way that fits and we will sort the details on a call.</p>
</div>
<div class="hire__pick">
<fieldset class="options options--wide">
<legend>How would you like to work together?</legend>
${OPTIONS.map((o) => `<label class="option"${o.id ? ` id="${o.id}"` : ""}><input type="radio" name="engagement" value="${attr(o.value)}"><span class="option__body"><span class="option__title">${esc(o.title)}</span><span class="option__text">${esc(o.text)}</span></span></label>`).join("\n")}
</fieldset>
<div class="cta-row">${C.btn("Book a call", site.bookingUrl, { kind: "primary", book: "work-with-me", extra: ' id="hireBook"' })}${C.textlink("Or get a free audit", "/audit/", { cta: "work-with-me", offer: "audit" })}</div>
<p class="small" id="hireNote">Pick one and it goes into your booking, so the call starts in the right place.</p>
</div>
</div>
</section>
<section class="section">
<div class="wrap">
<div class="box box--dark cv" id="cv">
<div class="cv__copy"><p>Hiring for a role? Leave your work email and I will send my CV.</p></div>
<form class="capture capture--inline" data-kind="cv" action="${attr(site.formspree)}" method="POST" novalidate>
<input type="hidden" name="_subject" value="CV request from pratimnarayan.com">
<input type="hidden" name="request" value="CV">
<div class="fld"><label class="fld__l" for="cvEmail">Your work email</label><input class="fld__i" id="cvEmail" name="email" type="email" autocomplete="email" inputmode="email" required></div>
<input class="hp" type="text" name="company_website" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn" type="submit">Email me the CV</button>
<p class="capture__status" role="status" aria-live="polite"></p>
</form>
</div>
</div>
</section>`;
  return {
    path: "/work-with-me/",
    file: "work-with-me/index.html",
    nav: "",
    bodyClass: "page--hire",
    title: "Work with Pratim Narayan Moitra. Three ways to work together",
    description: "Three ways to work with Pratim Narayan Moitra, tourism marketing specialist. A monthly engagement, a fixed project or white label work under your brand. Book a call.",
    schema: [schema.personStub()],
    breadcrumbs: [{ name: "Home", url: "/" }, { name: "Work with me", url: "/work-with-me/" }],
    body,
    lastmod: site.lastUpdated
  };
}

function notFound() {
  const body = `<section class="pagehero pagehero--tight notfound">
<div class="wrap">
<p class="label">Page not found</p>
<h1>This page took a wrong turn.</h1>
<p class="lead">The link may be old, or the address has a typo. Here are the three places most people are looking for.</p>
<div class="stack stack--short">
${C.btn("Back to the homepage", "/", { kind: "primary", arrow: false })}
${C.btn("Get a free audit", "/audit/", { kind: "ghost", cta: "404", offer: "audit" })}
${C.btn("See the What If series", "/whatif/", { kind: "ghost", cta: "404", offer: "whatif" })}
</div>
</div>
</section>`;
  return {
    path: "/404.html",
    file: "404.html",
    nav: "",
    bodyClass: "page--404",
    title: "Page not found",
    description: "That page isn't here. Head to the homepage, the free audit or the What If series.",
    noindex: true,
    schema: [schema.personStub()],
    body,
    skipSitemap: true
  };
}

module.exports = () => [about(), start(), comparePage(), privacy(), workWithMe(), notFound()];
