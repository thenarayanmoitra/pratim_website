/* ============================================================
   Site configuration for pratimnarayan.com
   Everything optional lives here. Leave a value empty ("") and
   the matching element is left out of the generated HTML.
   Run `node build.js` after any change.
   ============================================================ */
module.exports = {
  url: "https://pratimnarayan.com",
  host: "pratimnarayan.com",
  lang: "en-GB",

  /* identity, section 3 of the brief */
  name: "Pratim Narayan Moitra",
  shortNames: ["Pratim Narayan", "Pratim N. Moitra"],
  role: "Tourism marketing specialist",
  jobTitle: "Tourism marketing specialist",
  basedIn: "India",
  oneLine: "Pratim Narayan Moitra. Marketing for tourism brands.",
  summary: "Pratim Narayan Moitra is a tourism marketing specialist based in India. He runs marketing for tourism brands, including associations, DMCs, hotels and tourism boards, covering social media, email, video, paid ads and website updates. He has worked with PATA, ATTA, the World Food Travel Association and GBTA, and holds a Masters in Tourism Management from Amity University.",

  /* ---- THE SETTINGS, December 2026, the audit first rebuild. Change any of
     these and run node build.js. Every page reads them from here.
     label           the small line above the headline, and the job title
     line            the headline of the homepage, and the first line everywhere
     lineUnderline   the words of the line that carry the red pen underline
     primaryOffer    the one offer, the free audit. It is behind the one button
                     and is sent with the form. The second action beside the
                     button is always "Or book a call", linking to bookingUrl */
  label: "Tourism marketing specialist",
  line: "I run marketing for tourism brands.",
  lineUnderline: "tourism brands",
  primaryOffer: "free audit in 3 working days",

  /* ---- HOMEPAGE V2, December 2026. An empty string or list hides the element.
     availability  the line beside the label in the hero, with the red dot.
                   Change it every month, or empty it.
     bandWords     the words that glide along the band under the hero
     heroPostsV2   the three fanned posts in the hero, left, right, centre.
                   src is the path without the extension. A .webp and a .jpg
                   sit at that path, 560 by 700
     galleryPosts  the swipe row under Posts I designed, in this order.
                   name and kind are the caption under each card
     homeLogos     the 4 by 2 grid under Worked with. logo is the file name in
                   assets/logos. h is the height in pixels on a computer and hm
                   on a phone, so they look the same size. The alt comes from
                   partners below. The eighth cell is the pen note. */
  availability: "Taking new brands for January",
  bandWords: ["Social media", "Email", "Paid ads", "Websites", "Reels", "Monthly reports"],
  heroPostsV2: [
    { src: "/assets/concepts/kathmandu-1-560", alt: "Concept poster for a Himalayan travel exchange in Kathmandu" },
    { src: "/assets/concepts/ladakh-1-560", alt: "Concept magazine cover on travelling lighter in Ladakh" },
    { src: "/assets/concepts/everest-1-560", alt: "Concept post about the Everest base camp trek" }
  ],
  galleryPosts: [
    { src: "/assets/concepts/bhutan-1-560", name: "Off the Route, Bhutan", kind: "Concept", alt: "Concept carousel cover on three valleys beyond the usual Bhutan loop" },
    { src: "/assets/whatif/belize/remake-560", name: "Belize Tourism Board", kind: "Remake, not a client", alt: "Remake of a Belize Tourism Board post on a new Frankfurt route" },
    { src: "/assets/concepts/srilanka-1-560", name: "Slow Hill Country", kind: "Concept", alt: "Concept post, the train is the trip, Nine Arch Bridge in Sri Lanka" },
    { src: "/assets/whatif/aurora/remake-560", name: "Aurora Expeditions", kind: "Remake, not a client", alt: "Remake of an Aurora Expeditions kelp restoration post" },
    { src: "/assets/concepts/meghalaya-1-560", name: "Seven Sisters Journal", kind: "Concept", alt: "Concept cover, grown not built, a living root bridge in Meghalaya" },
    { src: "/assets/whatif/gstc/remake-560", name: "GSTC", kind: "Remake, not a client", alt: "Remake of a GSTC accessibility training post in Bangkok" },
    { src: "/assets/whatif/parkroyal/remake-560", name: "PARKROYAL", kind: "Remake, not a client", alt: "Remake of a PARKROYAL spa offer post" }
  ],
  homeLogos: [
    { logo: "pata", h: 48, hm: 40 }, { logo: "atta", h: 32, hm: 27 }, { logo: "gbta", h: 27, hm: 22 }, { logo: "wfta", h: 34, hm: 29 },
    { logo: "nurture", h: 46, hm: 38 }, { logo: "kipling", h: 36, hm: 30 }, { logo: "druk-asia", h: 41, hm: 34 }
  ],

  /* ---- THE POP UP AND THE COOKIE NOTICE ----
     popup          true shows a small card with the offer and the button, once a
                    visit, after half the page or 40 seconds. It never covers the
                    page, and it stays away once it is closed or a form is sent.
     popupDays      how many days it stays away after someone closes it
     consentNotice  true asks visitors in Europe before Google Analytics may use
                    cookies. Everyone can change the choice from Cookies in the footer. */
  popup: true,
  popupDays: 14,
  consentNotice: true,

  /* ---- THE POSTS ----
     heroPosts   three images for the fan in the share image (og-image). The
                 hero of the homepage now shows the sample audit card instead
     homePosts   six images for the grid under What I take off your desk
     Each has src (the 560 wide WebP. A JPEG of the same name beside it is
     used as the fallback), alt and kind. kind is client, remake or concept.
     While any image is not client, the captions say the brands shown are
     not clients. When every image is client, those lines are left out.
     To swap in a real client post, save it at 560 by 700 as WebP and JPEG,
     put its path in src, describe it in alt and set kind to client. */
  heroPosts: [
    { src: "/assets/whatif/belize/remake-560.webp", alt: "Remake of a Belize Tourism Board post announcing a new Frankfurt route", kind: "remake" },
    { src: "/assets/concepts/everest-1-560.webp", alt: "Concept post about the Everest base camp trek", kind: "concept" },
    { src: "/assets/whatif/parkroyal/remake-560.webp", alt: "Remake of a PARKROYAL spa offer post", kind: "remake" }
  ],
  homePosts: [
    { src: "/assets/whatif/aurora/remake-560.webp", alt: "Remake of an Aurora Expeditions kelp restoration post", kind: "remake" },
    { src: "/assets/concepts/bhutan-1-560.webp", alt: "Concept carousel cover on three valleys in Bhutan", kind: "concept" },
    { src: "/assets/whatif/gstc/remake-560.webp", alt: "Remake of a GSTC accessibility training post", kind: "remake" },
    { src: "/assets/concepts/kathmandu-1-560.webp", alt: "Concept poster for a Himalayan travel exchange", kind: "concept" },
    { src: "/assets/concepts/srilanka-1-560.webp", alt: "Concept poster for a train journey in Sri Lanka", kind: "concept" },
    { src: "/assets/whatif/belize/remake-560.webp", alt: "Remake of a Belize Tourism Board route post", kind: "remake" }
  ],
  email: "pratimxnarayan@gmail.com",
  linkedin: "https://www.linkedin.com/in/pratimnarayan",
  photo: "/assets/img/pratim-720x900.jpg",
  photoAlt: "Pratim Narayan Moitra watching the sunrise, in a cap and a dark jacket, with an orange sky behind him",
  /* the second portrait, used on the about page */
  photoProfileAlt: "Pratim Narayan Moitra in profile at sunrise, looking out over the hills",
  /* the portrait beside the note at the foot of the homepage, and the note itself */
  notePhoto: "/assets/img/pratim-taktsang-720x900",
  notePhotoAlt: "Pratim Narayan Moitra at Taktsang in Bhutan, smiling with two thumbs up",
  note: "I started inside two travel associations, PATA and ATTA. In most tourism teams I have worked with since, marketing belongs to whoever has a spare hour, so good work waits weeks to go out. I became the person who owns it. That is still the whole job. You run the organisation. I plan, make and publish, and each month you get one page that shows what changed.",
  noteWho: "Pratim Narayan Moitra, working from India with tourism brands worldwide",

  /* ---- THE NUMBERS. Edit these two blocks and run node build.js. ----
     headline     the three results under the hero and beside the forms, each with one source line
     results      the three cards on the results board. The first is the large card,
                  with the bars. short is the line on the homepage card, pen a
                  handwritten note on the large card
     Only numbers with a named or described account behind them appear on the site.

     status       "verified" or "placeholder", on every number. The live build
                  (node build.js) leaves out everything marked placeholder.
                  node build.js --preview shows it, tagged, in preview/ only.
                  To publish a number, put the real value in and set its status
                  to "verified". See "The placeholder gate" in the README. */
  headline: [
    { value: "+25%", label: "summit registrations", source: "PATA, the Pacific Asia Travel Association", href: "/#results", status: "verified" },
    { value: "+82%", label: "followers in under 90 days", source: "One tourism brand, four platforms", href: "/#results", status: "verified" },
    { value: "25×", label: "the likes on a single post", source: "One tourism brand, Instagram", href: "/#results", status: "verified" } /* from around 20 to 502 on the best post */
  ],
  /* the results board. Each has the before and after the bars are drawn
     from, the label under each bar and a line of context. */
  results: [
    { key: "pata", value: "+25%", label: "summit registrations for PATA", time: "One summit", who: "PATA, the Pacific Asia Travel Association", context: "The promotion I ran for the summit lifted registrations by a quarter on the period before it, with speaker posts members reshared themselves.", short: "Speaker posts that members reshared themselves.", before: 100, after: 125, bl: "Before", al: "+25%", status: "verified" },
    { key: "growth", value: "+82%", label: "followers in under 90 days", time: "Under 90 days", who: "One tourism brand, four platforms", context: "13.02K to 23.68K followers across LinkedIn, Facebook, Instagram and YouTube. LinkedIn doubled, YouTube grew from 104 to 590 subscribers from a standing start.", short: "Across LinkedIn, Facebook, Instagram and YouTube. YouTube grew from 104 to 590 subscribers.", pen: "LinkedIn doubled", unit: "followers", before: 13.02, after: 23.68, bl: "13.02K", al: "23.68K", youtube: { before: 104, after: 590 }, status: "verified" },
    { key: "engagement", value: "25×", label: "the likes on a single post", time: "After the takeover", who: "One tourism brand, Instagram", context: "Posts that used to get around 20 likes settled above 200, with 502 on the best one, from an account that had never passed 30.", short: "Posts that used to get around 20 likes settled above 200, with 502 on the best one.", before: 20, after: 502, bl: "20", al: "502", status: "verified" }
  ],
  /* Case 02 on the homepage, the brand under NDA. Its numbers and bars come
     from the growth entry in results above. lead is the first sentence of the
     heading. It stays placeholder until Pratim confirms the four channels
     really were quiet, and the live heading starts at the figure until then. */
  ndaCase: {
    result: "growth",
    kind: "Tourism brand, four platforms",
    lead: { text: "Four quiet channels.", status: "placeholder" },
    headline: "82% more followers in under 90 days.",
    text: "LinkedIn, Facebook, Instagram and YouTube, run as one plan. LinkedIn doubled. YouTube went from 104 to 590 subscribers from a standing start.",
    caption: "followers across four platforms, under 90 days",
    source: "Followers and subscribers from the brand's own accounts, before and after the takeover."
  },
  /* the strip under both cases. key is a result above, label the words beside its figure */
  homeStrip: [
    { key: "pata", label: "summit registrations for PATA" },
    { key: "engagement", label: "the likes on one brand's Instagram" }
  ],

  /* ---- WHO I HAVE WORKED WITH ----
     The row under the hero, in this order. logo is the file name in
     assets/logos, without the extension. When <logo>.png is there the logo
     shows, at its own size, and a <logo>.webp beside it is used when present.
     When the file is missing the name shows as a text wordmark instead, so a
     logo can be dropped in later with no code change. scale nudges the drawn
     height of one logo so the row looks even (1 is the standard height).
     Druk Asia appears here by name and logo only, and nowhere else on the site. */
  partners: [
    { name: "PATA", logo: "pata", alt: "PATA, Pacific Asia Travel Association" },
    { name: "ATTA", logo: "atta", alt: "Adventure Travel Trade Association" },
    { name: "GBTA", logo: "gbta", alt: "GBTA, Global Business Travel Association" },
    { name: "World Food Travel Association", logo: "wfta", alt: "World Food Travel Association" },
    { name: "Adventure.travel", logo: "adventure-travel", alt: "Adventure.travel", mark: true },
    { name: "Nurture Wellness Village", logo: "nurture", alt: "Nurture Wellness Village", scale: 1.5 },
    { name: "Kipling India Travels", logo: "kipling", alt: "Kipling India Travels", scale: 1.1 },
    { name: "Druk Asia", logo: "druk-asia", alt: "Druk Asia", scale: 1.25 }
  ],

  /* ---- THE WHAT IF SERIES ----
     The episodes that are published, by slug. Every other file in
     assets/data/episodes/ stays saved and unbuilt. Add a slug here and run
     node build.js to publish it. Episodes are numbered among these only. */
  whatifLive: ["belize", "aurora", "parkroyal", "gstc"],

  /* the things the brief says to keep and reuse */
  bookingUrl: "https://cal.com/pratimnarayan/discovery-call",
  calLink: "pratimnarayan/discovery-call",
  formspree: "https://formspree.io/f/mwvzowbe",
  sendFileEndpoint: "/api/send-file",
  gaId: "G-5T8Y684KF6",
  ogImage: "/og-image-2026.jpg",

  /* offers */
  productName: "The 90 Day Feed",
  promiseText: "The 90 day promise. In week one we agree two targets from your own starting numbers, for example enquiries and registrations. If we miss them at day 90, month four is free.",
  postsPerMonth: { support: "", takeover: "", full: "" },
  markMostChosen: false,
  mostChosenTier: "takeover",
  openSpots: "",

  /* WhatsApp. International format with no spaces or plus sign, for example 919876543210.
     Leave empty and every WhatsApp element stays hidden. */
  whatsappNumber: "",
  whatsappMessage: "Hi Pratim, I'd like the free audit for my tourism brand.",

  /* profiles, used for sameAs and the footer. Empty URLs are skipped. */
  socialProfiles: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/pratimnarayan" },
    { name: "Instagram", url: "" /* [PLACEHOLDER Instagram profile URL] */ },
    { name: "Facebook", url: "" /* [PLACEHOLDER Facebook page URL, optional] */ },
    { name: "YouTube", url: "" /* [PLACEHOLDER YouTube channel URL, optional] */ }
  ],

  /* verification codes, printed as meta tags when set */
  searchVerification: {
    google: "" /* [PLACEHOLDER Google Search Console verification code] */,
    bing: "" /* [PLACEHOLDER Bing Webmaster Tools verification code] */
  },

  /* IndexNow. The key file is written to the site root by the build. */
  indexNowKey: "7c2f9a4e1b8d4f6a9e3c5b7d2a1f8e6c",

  /* dates shown as "Last updated" and used in the sitemap */
  lastUpdated: "2026-12-04",

  /* the checklist and quiz */
  checklistName: "The 40 point social checklist for tourism associations and DMCs"
};
