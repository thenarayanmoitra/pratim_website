# Homepage v2, December 2026

Built from `redesign-kit/PROMPT-for-Claude-Code.md` and the three reference pages in `redesign-kit/reference/`. Same stack: plain HTML, CSS and vanilla JS through `node build.js`, no new dependencies. A full copy of the site from before any change is in `../pratim_website-audit-first-before-v2`.

## What changed

**Homepage (`src/pages/home.js`, rewritten)**
1. Hero with the red pen underline, the two short paragraphs, the photo button, "Or book a call" and three fanned posts.
2. Moving band of what I do.
3. Worked with grid, seven logos plus the pen cell.
4. 01 Work. Case 01 Nurture, with a browser frame and phone that scroll the real site screenshots. Case 02 under NDA, with the +82% count up, pen circle and bars. Then the +25% and 25× strip.
5. 02 Posts, a row you can swipe, scroll with the keyboard or drag with a mouse.
6. 03 Start here, the two step audit form (handle, then email), the three audit pages and the first 90 days.
7. Hi, I am Pratim.
8. The meta description is new and the FAQPage schema is gone, since the FAQ section left the page.

**Every page (`src/partials/layout.js`)**
1. New header with Work, Posts, Free audit, the "Press A" hint, Book a call and Get a free audit. A reading line runs under it.
2. New footer: the newsletter strip, "Say hi" with the big email, the time in India and a row of links.
3. The sticky bar, the P key and the old pop up are gone. In their place are the A key and the exit intent card, which sits at the bottom right and never blocks the page.

**Data**
1. `assets/data/site.js` has these new fields: `availability`, `bandWords`, `heroPostsV2`, `galleryPosts`, `homeLogos`, `ndaCase`, `homeStrip` and `results.growth.youtube`.
2. `assets/data/work.js` has a new `home` block for Nurture, holding the facts, the live site link and the two screenshots.
3. `src/gate.js` now gates the new placeholder items: the Nurture result, the live site link and "Four quiet channels."

**Other files**
1. `src/partials/components.js` has these new parts: `auditForm`, `quickDone` and `pic`.
2. In `assets/main.js` the A key replaces the P key, and these are new: the two step form, the drag row, the clock and the exit card.
3. `assets/styles.css` has a new block at the end. Motion uses scroll timelines and runs only without reduced motion.
4. `build.js` exports webp for the Nurture screenshots and adds the homepage to llms.txt.
5. The copy lint, validate and link checkers now skip `redesign-kit/`.

## Where it differs from the reference

1. **Footer.** It also shows the "More pages" row, so the inner pages stay linked.
2. **Header and menu.** They point at `/#work`, `/#posts` and `/#audit`, so they work from every page.
3. **Old ids.** `#request` and `#results` stay on the page for links that already point at them.
4. **Breakpoint.** The menu takes over at 960px, where the full header stops fitting.
5. **Logos.** Each logo has its own phone height, set with `hm` in `homeLogos`.
6. **Bars.** The phone bars say "YouTube". From tablet width up they say "YouTube before" and "YouTube after". The source line under the bars stays on every size.
7. **Placeholders.** The live build leaves out every [NEEDED] item, "See the live site" and "Four quiet channels." They show only in `preview/`.

## Checked

1. `node build.js` and `--preview` both build.
2. lint-copy finds 0 violations, the contrast check passes and validate is consistent.
3. The link check finds 1184 references and 0 broken.
4. The qa.js screenshots at 360, 390, 768, 1024 and 1440 were compared with the reference PNGs.
5. There is no horizontal scroll at 360, and the h1 sits on two lines at 390.
6. Reduced motion and JS off both look right. Without JS, both form steps show and the nav stays inline.
7. In the browser, these work:
   1. The form errors, and the step 2 label naming the site.
   2. The A key, which focuses the form and pulses the ring.
   3. The menu, including Escape and focus return.
   4. The exit card, which stays away while the form is on screen and returns focus when closed.
   5. Tab order and the focus rings.
8. Form submission was not sent, since it posts to Formspree.

## Open items

1. **Nurture result.** Add one real result with its source in `work.js`, then set it to verified.
2. **Live site.** Confirm nurture.com.ph runs the new build, then set `site.status` to verified.
3. **Case 02 lead.** Confirm "Four quiet channels." is accurate before you verify it.
4. **Availability.** Update `availability` in `site.js` each month.
5. **Lighthouse.** It was not run, since it is not installed and the brief rules out new dependencies. Run it once in Chrome DevTools before going live.
6. **Git.** This folder is not a git repo, so there is no `homepage-v2` branch. Nothing was committed, pushed or deployed.
7. **Redesign kit.** Keep `redesign-kit/` and `redesign-kit.zip` out of the deploy, with gitignore or by moving them.
8. **SVG exports.** "21 SVGs have stale or missing exports" was already there before this work. The embedded file paths point at the old rebrand v4 folder, so the 12 What If SVGs that the build rewrote were put back from the backup.
