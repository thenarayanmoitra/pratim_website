/* ============================================================
   The placeholder gate.

   Every result number, case study, case study metric and testimonial in
   assets/data carries a status, "verified" or "placeholder".

   node build.js            the live build. Anything marked placeholder is
                            left out, and the layouts close up around it.
   node build.js --preview  the complete site, placeholders included, in
                            preview/. Each placeholder carries data-placeholder
                            and a small pen note, and every page is noindex.

   To publish a number, put the real value in the data file and set its
   status to "verified". scripts/validate.js fails if a placeholder ever
   reaches a page outside preview/.
   ============================================================ */
"use strict";

const PREVIEW = process.argv.includes("--preview") || process.env.PN_PREVIEW === "1";
const STATUSES = ["verified", "placeholder"];

function check(item, what) {
  if (!item || !STATUSES.includes(item.status)) throw new Error(`${what} needs a status of "verified" or "placeholder", found ${JSON.stringify(item && item.status)}`);
  return item;
}
const isPlaceholder = (item) => item.status === "placeholder";
/* is this item in the build that is running */
const shown = (item) => PREVIEW || !isPlaceholder(item);
/* the items of a list that are in this build */
const live = (list, what = "An item") => (list || []).filter((item) => shown(check(item, what)));
/* the attribute and the pen note a placeholder carries in preview. Both are
   empty for a verified item, and nothing marked placeholder is ever drawn in
   the live build, so neither can reach it. */
const attr = (item) => (PREVIEW && isPlaceholder(item) ? " data-placeholder" : "");
const note = (item) => (PREVIEW && isPlaceholder(item) ? '<span class="pen ph" aria-hidden="true">placeholder</span>' : "");

/* every placeholder value in the data files, for scripts/validate.js. A bare
   number is only listed when no verified item uses the same one. */
function placeholderValues() {
  const site = require("../assets/data/site.js");
  const work = require("../assets/data/work.js");
  const testimonials = require("../assets/data/testimonials.js");
  const out = new Set(), verified = new Set();
  const metric = (m, forced) => {
    check(m, "A number");
    const full = `${m.value} ${m.label}`;
    if (forced || isPlaceholder(m)) { out.add(full); out.add(m.value); } else verified.add(m.value);
  };
  site.headline.forEach((h) => metric(h));
  site.results.forEach((r) => metric(r));
  for (const w of work) {
    check(w, `The case study ${w.slug}`);
    const whole = isPlaceholder(w);
    if (whole) { out.add(w.client); if (w.card) out.add(w.card); }
    (w.metrics || []).forEach((m) => metric(m, whole));
  }
  /* the homepage cases. Case 01's facts and live site link, case 02's lead sentence */
  for (const w of work) {
    if (!w.home) continue;
    (w.home.facts || []).forEach((f) => { check(f, `A fact of ${w.slug}`); if (isPlaceholder(f)) { if (f.value) out.add(`${f.value} ${f.label}`); else out.add(f.label); } });
    if (w.home.site && isPlaceholder(check(w.home.site, `The live site of ${w.slug}`))) out.add(`href="${w.home.site.url}"`);
  }
  if (site.ndaCase && site.ndaCase.lead && isPlaceholder(check(site.ndaCase.lead, "The lead of the NDA case"))) out.add(site.ndaCase.lead.text);
  for (const key of Object.keys(testimonials)) {
    const t = check(testimonials[key], `The testimonial ${key}`);
    if (isPlaceholder(t) && t.quote) out.add(t.quote);
  }
  return [...out].filter((v) => v && !verified.has(v));
}

module.exports = { PREVIEW, check, isPlaceholder, shown, live, attr, note, placeholderValues };
