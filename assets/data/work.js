/* ============================================================
   The wins. One entry per brand, shown on the homepage under Wins, on
   /work/ and, when it has sections, as a case study at /work/<slug>/.

   status     "verified" or "placeholder", on the entry itself and on every
              metric. The live build (node build.js) shows only what is
              verified. node build.js --preview shows everything, tagged.
              To publish a number, put the real value in and set its status
              to "verified". Nothing else needs to change.
   client     the brand's name
   logo       file name in assets/logos, without the extension. Optional
   kind       what the job was
   card       the one line on the card
   channels   where the work runs
   since      when it started
   sections   the case study, in order. Each is a title and one short paragraph
   metrics    the numbers. value is the figure, label the words after it. The
              "What happened" section of a case study only appears when at
              least one metric is in the build
   testimonial  a key in testimonials.js. Empty hides the slot
   images     before and after are the website, posts are three posts. Each is
              a path under /assets without the extension, with a .webp and a
              .jpg at that path, and an alt. An empty src hides the slot

   Druk Asia never gets an entry here. It appears by name only.
   ============================================================ */
module.exports = [
  {
    slug: "nurture",
    status: "verified",
    client: "Nurture Wellness Village",
    logo: "nurture",
    kind: "Website and social media rebrand",
    card: "I rebuilt how the brand looks on its website and its social channels, and I run the monthly posting.",
    channels: ["Instagram", "Facebook", "LinkedIn", "YouTube", "TikTok"],
    since: "September 2026",
    published: "2026-12-04",
    /* written from the lines above and nothing more. Pratim to read and correct. */
    sections: [
      { title: "The brief", text: "A website and social media rebrand for Nurture Wellness Village. The job covers the website and five social channels, and it began in September 2026." },
      { title: "What I changed", text: "I rebuilt how the brand looks in two places, on its website and on its social channels. Those channels are Instagram, Facebook, LinkedIn, YouTube and TikTok." },
      { title: "What runs every month", text: "I run the monthly posting on all five channels. It has been running since September 2026." }
    ],
    metrics: [
      { value: "+38%", label: "booking enquiries in 90 days", status: "placeholder" },
      { value: "2.6×", label: "Instagram reach", status: "placeholder" },
      { value: "+52%", label: "website visits from social", status: "placeholder" }
    ],
    testimonial: "",
    /* Case 01 on the homepage. facts are the three figures under the text,
       each with a status like every other number. site is the live website,
       shown in the browser frame and as the second link. Its status stays
       placeholder until Pratim confirms the live site is his build. shots are
       the two long screenshots that scroll inside the frames, without the
       extension, each with a .jpg and a .webp. */
    home: {
      place: "Wellness village in Tagaytay, Philippines",
      headline: "Since 2001. New website, and one look across five channels.",
      text: "I rebuilt how Nurture looks online, from the website to Instagram, Facebook, LinkedIn, YouTube and TikTok. Now I run the posting.",
      facts: [
        { value: "5", label: "channels", status: "verified" },
        { value: "4", label: "posts a week", status: "verified" },
        { value: "", label: "[NEEDED one result, with source]", status: "placeholder" }
      ],
      site: { url: "https://nurture.com.ph", label: "nurture.com.ph", status: "placeholder" },
      shots: {
        desktop: { src: "/assets/work/nurture/site-desktop-scroll", w: 960, h: 2400, alt: "The Nurture Wellness Village website, scrolling from the hero down through its stays" },
        phone: { src: "/assets/work/nurture/site-phone-scroll", w: 390, h: 2600, alt: "The same site on a phone" }
      }
    },
    images: {
      before: { src: "", alt: "" },
      after: { src: "", alt: "" },
      posts: [{ src: "", alt: "" }, { src: "", alt: "" }, { src: "", alt: "" }]
    }
  },
  {
    slug: "client-two",
    status: "placeholder",
    client: "Client two",
    kind: "Campaign",
    card: "",
    metrics: [
      { value: "+41%", label: "enquiries from social and email in 90 days", status: "placeholder" }
    ]
  },
  {
    slug: "client-three",
    status: "placeholder",
    client: "Client three",
    kind: "Campaign",
    card: "",
    metrics: [
      { value: "3.4×", label: "return on ad spend on one campaign", status: "placeholder" }
    ]
  }
];
