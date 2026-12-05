# pratimnarayan.com

Marketing for tourism brands. Pratim is a tourism marketing specialist, the
one offer is a free written audit, and the site shows named clients and a
case study. Plain HTML, CSS and vanilla
JavaScript, built from partials and data files by one Node script, deployed
to Netlify as static files. No framework, no CSS library, no runtime
dependencies.

The look is the red pen system of November 2026. It is described under
"The red pen system" below. The positioning, the offer and the pages are
those of the audit first rebuild of December 2026.

## Build

    node build.js              build every page, the What If artwork, sitemap.xml,
                               robots.txt, llms.txt and the IndexNow key file, then
                               export images through Chrome if any SVG changed
    node build.js --no-images  skip the image export
    node build.js --images     force the image export
    node build.js --only=brand export only the favicon, the app icons and the
                               share image, and leave the What If artwork alone
    node build.js --preview    write the complete site, placeholders included,
                               into preview/. See "The placeholder gate"
    node build.js --only=cover.svg,og.svg
                               export only the What If covers and their share
                               previews. Any words can be listed with commas

The generated HTML is committed, so Netlify keeps serving plain files with
no change to its build settings. Run the build, then commit everything it
changed. Node 22 or newer. The image export needs Google Chrome on the
machine (set `CHROME_PATH` if it is somewhere unusual).

Two things to know about the image export. The What If SVG files hold the
full path of the folder they were built in, so on another machine, or in
another folder, a plain `node build.js` sees them as changed and exports
all the artwork again. Use `--no-images`, or `--only=brand`, unless you
mean to do that. And the artwork's font rules in `scripts/export-images.js`
do not load when the folder path has a space in it, so the artwork then
falls back to system fonts. The site's own fonts for the favicon and the
share image are quoted and do load. Look at an exported cover before you
commit new artwork.

## Preview

    node scripts/serve.js      http://localhost:4455

Every page also opens straight from the folder. Double click any
`index.html` and the styles, images, links and fonts all work, because the
build writes every path relative to the page and loads the fonts from
`assets/fonts/inline.css` when a page is opened as a file. Links between
pages carry `index.html` for that reason, and `netlify.toml` sends those to
the clean folder URL on the live site, so visitors only ever see
`pratimnarayan.com/audit/`. The 404 page keeps root paths because Netlify
serves it at any address.

## Structure

    build.js                   the build
    assets/data/site.js        config. The settings, the numbers, the partners, the posts
    assets/data/work.js        the wins and the case studies
    assets/data/testimonials.js  the quotes, each with a status
    src/gate.js                the placeholder gate
    assets/data/whatif.js      loads the episodes in assets/data/episodes/
    assets/data/episodes/      one file per What If episode
    assets/data/styles.js      the twelve visual styles the episodes test
    src/whatif-src/            the brands' own posts, read at build time only
    src/fonts/                 fonts for the What If artwork, build time only
    assets/video/              the old intro film. Kept in the repository, linked
                               from nowhere. It advertises the retired offer
    assets/logos/              one PNG and one WebP per partner in the proof row
    assets/data/*.js           client types, services, FAQ, compare, testimonials
    src/lib.js                 helpers, the pen drawings, image sizes
    src/partials/layout.js     head, header, menu sheet, footer, the bar on a phone
    src/partials/components.js the button, the two field form, the closing band,
                               cards, plans, viewers, quiz
    src/partials/schema.js     JSON LD builders
    src/svg/brand.js           the favicon, the app icons and the share image
    src/svg/contour.js         the contour drawing inside the What If artwork
    src/svg/whatif.js          covers, remake slides, the before mock, episode share images
    src/pages/*.js             one module per page family
    assets/styles.css          every style, the tokens at the top
    assets/main.js             every interaction
    assets/fonts/              self hosted variable woff2. Newsreader, roman and
                               italic, Google Sans Flex and Caveat
    assets/whatif/<slug>/      generated artwork per episode, SVG plus WebP and JPEG
    scripts/                   checks and tools, see below
    netlify/functions/         emails the CV or the checklist (unchanged)
    files/                     the CV and checklist PDFs (unchanged)

## The pages

    /                    the homepage. Hero, proof row, problems, what I take
                         off your desk, wins, the first 90 days, results,
                         questions, the closing band with the form, a note
    /audit/              the offer page, with the six page sample audit
    /work/               the wins from assets/data/work.js
    /work/<slug>/        a case study, for every win that has sections
    /services/           the overview. Six services, who gets what, the three
                         plans and the 90 day promise
    /services/social/    the social media page
    /services/<slug>/    video, email, ads, websites and coordination
    /for/<slug>/         one page per client type, each ending in the audit form
    /work-with-me/       three ways to work together, and the CV form
    /compare/            the comparison table, with the yearly cost row
    /about/, /start/, /privacy/, /whatif/ and its episodes, /404.html

`/freeweek/`, `/hire/` and `/film/` were retired in December 2026. The
build removes their folders and `netlify.toml` redirects them to `/audit/`,
`/work-with-me/` and `/about/`.

Generated and committed: every `index.html`, `404.html`, `sitemap.xml`
(with the images), `robots.txt`, `llms.txt`, `llms-full.txt`,
`whatif/feed.xml` (RSS for the series), `assets/whatif/`, the favicon
files, the app icons, the share image and the IndexNow key file. Edit the
sources, not the output.

## Adding a What If episode

Every episode is one file in `assets/data/episodes/`, and the brand's own
post sits beside it as `src/whatif-src/<slug>.jpg`. Only the slugs listed
in `whatifLive` in `assets/data/site.js` are published. The others stay
saved and unbuilt, and the build removes their pages. The build numbers the
published episodes from the oldest `publishDate` (same day, in the order of
`whatifLive`), so the newest is always the highest number, and draws the
cover and the Open Graph image (the post as it was behind, the remake in
front, the drawn arrow between them), the before image and the remake
from the data.

There are two kinds of episode.

**A single image remake** (round two, October 2026). The finished post is a
1080 by 1350 PNG you made elsewhere, saved as
`src/whatif-src/<slug>-remake.png`. The episode file adds a `remake` block
with `headline`, `line`, `photo` (`what`, `by`, `source`, `url`, shown as
the credit on the page and in the ImageObject schema) and `changed`, three
`{ name, text }` notes on what the remake changed. `remakeSlides` holds one
entry describing the image. The page shows the drag, the remake beside the
three notes, and the gap meter.

**A six slide carousel** (round one and the 36 saved episodes). The build
draws the slides from `remakeSlides` in the style named in `style`, and
the page shows the slide row. The steps below describe this kind.

1. Copy any file in `assets/data/episodes/` to `<slug>.js`. The slug is
   lowercase letters and digits only, no hyphens.
2. Save the post image as `src/whatif-src/<slug>.jpg`, the full post as it
   appears on Instagram, 1080 wide if you can. It is only read at build
   time and never served.
3. Fill every field. `brand` holds the handle, the brand colour, the
   follower count, the engagement, the post type, the post link, the words
   on the post and a one line description of what it looks like.
4. Pick the `style` from the twelve keys in `assets/data/styles.js` and
   write `styleWhy` in two or three sentences. `inspiredBy` names the brand
   from the inspirations list and what it does well.
5. Write the three `observations`, the `strategy` block, six `remakeSlides`
   (each with `headline`, and optionally `kicker`, `line`, `items`, `stat`
   and `photo: true` to put the brand's photo on that slide), the
   `caption`, three `monthOne` actions, and `names`, the proper nouns the
   copy lint should allow in headings.
6. Tell the build how to crop the photo. `photoTreat` is `sharp` for a real
   photo or `soft` for a designed poster with no clean region, which turns
   the post into a colour field under the type. `photoCrop` is the clean
   region as fractions of the source, for example
   `{"x":0,"y":0.4,"w":1,"h":0.6}` for the bottom sixty percent. The crop
   is what keeps the brand's own headline out of the remake.
7. Add the slug to `whatifLive` in `assets/data/site.js`.
8. Run `node build.js` and look at `assets/whatif/<slug>/slide-1-560.jpg`.
   Adjust the crop if any of the original text shows, and run it again.
9. Commit.

To remove an episode, delete its file, its source image and its folder in
`assets/whatif/`, and run the build. The ten original sample episodes are
kept in `assets/data/whatif-samples.js` for reference and are not built.

## The red pen system

A white page, charcoal type and one red. Every colour is a swatch in Gmail's
compose colour grid, plus Gmail's default text colour, so the site, the
email highlight and the email signature match. Never adjust a hex.

    --paper           #FFFFFF   page background
    --paper-alt       #F3F3F3   alternate band
    --line-soft       #EEEEEE   quiet dividers
    --line            #CCCCCC   rules and card borders
    --ink             #222222   headings and body
    --ink-mid         #444444   secondary text
    --ink-soft        #666666   labels, captions, input borders
    --accent          #CC0000   pen marks, links, the button
    --accent-deep     #990000   hover and pressed
    --accent-tint     #F4CCCC   highlighter behind a phrase
    --accent-on-dark  #EA9999   pen marks and links on the dark band only
    --dark            #222222   the one dark band, with white text

Headlines are Newsreader 500, body and interface Google Sans Flex, pen notes
and the signature Caveat 700, the wordmark Newsreader italic. Newsreader is
the file with the optical size axis, and Caveat is the current release from
Google Fonts. The older Caveat in `src/fonts` draws wider and belongs to
the What If artwork only.

The device is an editor's red pen, in three forms. An underline under the
key phrase of an H1 (`penLine` in `src/lib.js`), a highlighter behind one
phrase (`.hl`) and a short note in Caveat, sometimes with an arrow
(`.pen`). At most three pen marks on one screen. The pen only writes what
a buyer says or what they get.

There is one button (`.btn`). A second action beside it is a text link, and
`C.btn` writes one when its kind is ghost. There is one radius, 4 pixels.
There is one dark band a page, the closing band (`C.closeBand`), always
last, with the id `request`. The header button, the bar on a phone and the
P key all go to it.

Motion is three moments, once each, on first view. The sample audit page
in the hero settles into its tilt, the H1 underline draws itself and the
hero arrow draws itself.
Nothing moves with reduced motion or without JavaScript.

## The settings, the numbers and the posts

At the top of `assets/data/site.js`:

    label            the small line above the headline. Tourism marketing
                     specialist. role and jobTitle carry the same words
    line             the headline of the homepage
    lineUnderline    the words of the line that carry the pen underline
    oneLine          the line in the footer and the WebSite schema
    summary          the paragraph assistants and search engines quote
    primaryOffer     the one offer, the free audit, sent with the form. The
                     second action everywhere is "Book a call", to bookingUrl
    promiseText      the 90 day promise
    whatsappMessage  the opening line of a WhatsApp chat
    heroPosts        three images, now only for the fan in the share image
    homePosts        six images for the grid under What I take off your desk

The hero shows the first page of the sample audit, from `AUDIT_SAMPLE` in
`src/partials/components.js`. The viewer on `/audit/` and the report card
beside it read the same words.

Each post has `src`, `alt` and `kind`, which is client, remake or
concept. While any post is not a client post, the captions say the brands
shown are not clients. When every post is a client post, those lines are
left out. To swap in a real client post, save it at 560 by 700 as WebP with
a JPEG of the same name beside it, and edit the list.

`headline` holds the three figures in the proof row, each with a source
line, and `results` the three cards under Results, with the before and
after the bars are drawn from. The PATA result is first in both. Each
result has a `key`, which the client type pages use to pick the one that
fits. Only numbers with a named or described account behind them appear.
The six homepage questions are `homepage` in `assets/data/faq.js`, and
the six things I take off a desk are `desk` in `assets/data/services.js`.

### The partners and their logos

`partners` lists the eight names in the "Worked with" row, in order. Each
has a `name`, a `logo` (the file name in `assets/logos`, without the
extension), an `alt` and an optional `scale`. A partner whose PNG is in
`assets/logos` shows the logo, in grey, at the row height times its scale.
A partner with no PNG shows its name as a text wordmark in Newsreader. So
to add or replace a logo, save a transparent PNG about 96 pixels tall as
`assets/logos/<logo>.png` and run the build. Nothing else changes. The
build writes the WebP beside it when Chrome is there, and the PNG alone is
enough until then.

Druk Asia appears by name and logo in that row and in lists of clients,
and nowhere else. It has no entry in `work.js`, no post, no screenshot and
no result on the site.

### The wins

`assets/data/work.js` holds one entry per brand. Each shows as a card on
the homepage under Wins and on `/work/`. The first is the large card, and
with one entry in the build it takes the full width. An entry with
`sections` also gets a case study at `/work/<slug>/`, with breadcrumbs,
Article schema and the audit form at the foot. A case study has four
parts that fill in as they are supplied. `metrics` are the numbers, and
the "What happened" section appears once one of them is verified.
`images` holds the website before and after and three posts, each a path
under `/assets` without the extension, with a `.jpg` (and a `.webp` if
there is one) at that path. `testimonial` is a key in
`testimonials.js`. An empty slot draws nothing.

### The testimonials

`assets/data/testimonials.js` holds the quotes, word for word. `ashley`
is the slot for Ashley Chen. It appears nowhere, in either build, while
its `quote` is empty. Fill in the quote and the title, set the status to
`verified` once she has approved the wording, and it joins the quotes on
the homepage and the about page.

## The placeholder gate

Every result number, case study, case study metric and testimonial in the
data files has a `status`, either `"verified"` or `"placeholder"`.

    node build.js            the live build. Everything marked placeholder
                             is left out, and the layouts close up around it
    node build.js --preview  the complete site, placeholders included, in
                             preview/. Each placeholder carries
                             data-placeholder and a small pen note that
                             reads "placeholder", and every page is noindex

**To publish a number, change the value to the real one and set its status
to `verified`.** Then run `node build.js --no-images` and the checks.
Nothing else needs to change.

`preview/` is in `.gitignore` and `/preview/*` is blocked in
`netlify.toml`, so it never leaves the machine. Open it with
`node scripts/serve.js` at `http://localhost:4455/preview/`, or double
click `preview/index.html`. It reads the stylesheet, the script and the
images from the folders the live build uses, and it changes nothing
outside `preview/`. `scripts/validate.js` fails if any file outside
`preview/` carries `data-placeholder` or any placeholder value from the
data files. The gate itself is `src/gate.js`.

## The old film

The 45 second film advertised the retired offer, so the film block, the
film page and every link to it are gone. `/film/` and `/video` redirect
to `/about/`. The video files stay in `assets/video/`, and
`film-thumb.jpg` stays at the root because the old email signature loads
it. Update the signature, then both can be deleted. The master and the
editable project are in
`Desktop/Pratim Narayan/Brag videos/brag-output-2026-11-23-red-pen`.

Every What If page works out followers per reaction from the brand's counts
(`gapOf` in src/partials/components.js).

The What If covers and their share previews are drawn in the red pen
system, in the site's own fonts (`cover` and `og` in src/svg/whatif.js).
The remake slides of a six slide episode are still drawn in the fonts in
`src/fonts/` (Space Grotesk, Manrope, Space Mono, Fraunces, Instrument
Serif, Anton, Bebas Neue and the older Caveat) at build time only. `src/`
is never served, so they add nothing to the site.

## The pop up, the call to the form and the cookie notice

Three settings in `assets/data/site.js`:

    popup          true shows a small card with the offer and the button
    popupDays      how many days it stays away after someone closes it
    consentNotice  true asks visitors in Europe before Google Analytics
                   may use cookies

The pop up is a dialog in the middle of the screen over a blurred page, on
pages that have the form. It carries the offer and the same two field form
as the rest of the site, so a lead from it arrives like any other, with
`placement` set to popup. It opens once a visit, after half the page or 40
seconds, or when the pointer leaves for the tab bar on a computer. It stays
away while the form is on screen, while someone is typing or watching a
video, once a form is sent, and for `popupDays` after it is closed. Escape,
the close button and a tap outside it close it, focus starts on its heading
and goes back where it was, and the page behind cannot scroll.

Whenever something sends a visitor to the form (the P key, the header
button, the bar on a phone, the pop up, or an address ending in
`#request`), the white box lifts a little and shows a ring.

The cookie notice follows Google's consent mode. Advertising storage is
always denied. Analytics storage is denied for visitors in the European
Economic Area, the UK and Switzerland until they choose Allow, and granted
elsewhere. The two choices in the notice carry the same weight, the choice
is kept in the browser, and the Cookies button in the footer reopens the
notice for anyone. Set `consentNotice` to false to remove all of it.

## The form

One form, `C.quickForm`, in the hero, in every closing band and so on
every page that has one. Two fields with visible labels, "Your website or
Instagram handle" and "Work email", and a hidden field naming the offer. The
free audit is the one offer. The button reads "Get my free audit" and the
quiet link under it reads "Or book a call". It posts to the Formspree
endpoint in the config and works without JavaScript. Once sent, one line
replaces it and five optional questions are offered as a second
submission. Who decides on marketing spend, what you want more of this
year, the type of organisation, the country and an open box for the budget
in mind. The add on service pages use the same form as a plain enquiry.

### The newsletter signup

The footer of every page opens with a one field newsletter signup, at the
id `newsletter`, so `/#newsletter` and the "Get my newsletter" button on
`/start/` land on it. It is `newsletter()` in
`src/partials/components.js` and it posts to the same Formspree endpoint,
so each signup arrives in the inbox with the subject "Newsletter signup
from pratimnarayan.com". There is no newsletter tool behind it yet. To
move to one, point the form's `action` at the tool's signup address and
update the privacy page, which says where the address goes. The two lines
of copy beside the form are in `footer()` in `src/partials/layout.js`,
and the line shown once it is sent is `newsletter` in `COPY` in
`assets/main.js`.

## Config values, assets/data/site.js

Every optional value hides its element when empty. See the comments in the
file. Search the repository for `PLACEHOLDER` to find the values still to
fill. The ones that matter most: the Instagram profile URL in
`socialProfiles`, `searchVerification`, `postsPerMonth` and
`promiseText`. There is no price setting. No price, price band or currency
appears on any page.

## Checks

    node scripts/lint-copy.js   copy rules on the visible text of every page
    node scripts/contrast.js    WCAG contrast for every colour pairing
    node scripts/validate.js    structured data, titles, images, sitemap and
                                robots.txt. Also the placeholder gate, the
                                retired pages, the three redirects and the
                                five ids old emails link to
    node scripts/links.js       every internal link and anchor
    node scripts/lint-copy.js --preview
    node scripts/links.js --preview   the same two checks on preview/
    node scripts/qa.js          loads every page in headless Chrome at 360 and 1440,
                                reports console errors and horizontal overflow
    node scripts/qa.js --out qa --shots / /audit/      screenshots too. Put
                                --out before --shots, and name a folder that
                                is not also a page
    node scripts/qa.js --reduced-motion                 with reduced motion on
    node scripts/qa.js --no-js                          with JavaScript off
    node scripts/indexnow.js    tell search engines the sitemap URLs changed, after a deploy

## Copy rules

No hyphens, colons, dashes or semicolons in visible text. Times use a dot.
Sentence case everywhere. First person, short sentences, no filler words,
no invented numbers, no prices. `scripts/lint-copy.js` enforces it.

The lint also holds these rules, on every page. Pratim is a specialist. He
is never described as a consultant, a junior or an expert. The words
"viral", "free week" and "free posts" are refused. The word agency appears
only where he says he is not one, on the compare page, and in the white
label option on `/work-with-me/`, which is written for agencies. No price,
price band or currency appears on any page, except in the "Typical yearly
cost" row of the compare table, which carries what a hire costs and never
what Pratim costs.

Never name a client that is not in `partners`, and never invent a client,
a number, a quote or a logo. Where proof is missing, add it to the data
file with the status `placeholder`, so it shows in the preview build only.

## Old links

Outreach emails link to `/#request`, `/#audit`, `/#results`, `/#work` and
`/#questions`. All five still land on the right section of the homepage.
`/#request` is the closing band with the form, and `/#audit` is the white
box inside it. An episode that is taken out of
`whatifLive` needs a redirect in `netlify.toml`, as `/whatif/ibtm/` has.

Every page in the sitemap has to be reachable by a link. The header only
points at the homepage's sections, so Services, Work, About and Work with
me are linked from the footer, the client type pages and the start page
from the about page, and each service from the services page.
`/freeweek/`, `/hire/` and `/film/` redirect to `/audit/`,
`/work-with-me/` and `/about/`. `/cv` goes to the CV form on
`/work-with-me/`, and an address under `/work/` or `/services/` that no
longer exists goes to the page above it.
`netlify.toml` keeps the older redirects and sends `www` and `http` to
`https://pratimnarayan.com`.

## Search engines and assistants

`robots.txt` names every search, preview and AI crawler and allows all of
them everywhere except the 404 page. `llms.txt` is the short summary for
assistants, `llms-full.txt` the same plus every episode in full, the
questions and the twelve styles. `sitemap.xml` lists the covers, remakes
and portraits as images. `whatif/feed.xml` is the RSS feed for the series
and every page links to it. Episode pages carry Article, ImageObject (with
the photo credit) and BreadcrumbList schema, the homepage WebSite, WebPage
(speakable), ProfessionalService and FAQPage. The about page carries the
ProfilePage, and a case study carries Article and BreadcrumbList.

## Tracking

Google Analytics (G-5T8Y684KF6) receives

    cta_click            location and offer of every main button. The
                         locations include header, hero, sticky_bar, close
                         and key_p
    form_start           the first focus of a field in a form
    popup_view, popup_close  the pop up, with what triggered it
    form_submit          offer and page
    whatsapp_click       which WhatsApp link
    whatif_episode_view  which episode
    whatif_cta_click     which offer on an episode page
    before_after_drag    the first drag on a before and after, with which one
    generate_lead        every form that went through
    book_call_click, audit_sample_tab, report_type,
    selfcheck_start, selfcheck_complete, engagement_select

## Before going live

1. Fill the config values above, run the build, commit.
2. Verify the site in Google Search Console and Bing Webmaster Tools and
   submit `https://pratimnarayan.com/sitemap.xml`.
3. After each deploy, run `node scripts/indexnow.js`.
4. The email function needs `RESEND_API_KEY` and `FROM_EMAIL` in Netlify,
   as before. Until then the forms still work through Formspree.
