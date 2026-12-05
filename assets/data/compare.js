/* The compare page. true is a tick, false is a cross, "varies" prints Varies,
   and any other text is printed as it is. The row with money: true is the one
   place on the site where a currency sign is allowed (scripts/lint-copy.js).
   sources is the line under the table. Recheck the figures against both pages
   before each publish. */
module.exports = {
  columns: [
    { key: "pratim", label: "Pratim" },
    { key: "agency", label: "A Western travel marketing agency" },
    { key: "inhouse", label: "An in house hire or intern" },
    { key: "marketplace", label: "A freelance marketplace" }
  ],
  rows: [
    { label: "Tourism only focus", pratim: true, agency: true, inhouse: "varies", marketplace: false },
    { label: "Has worked with PATA, ATTA, WFTA and GBTA", pratim: true, agency: false, inhouse: false, marketplace: false },
    { label: "Free written audit before you pay", pratim: true, agency: false, inhouse: false, marketplace: "varies" },
    { label: "Strategy and monthly report included", pratim: true, agency: "varies", inhouse: "varies", marketplace: false },
    { label: "You talk to the person doing the work", pratim: true, agency: "varies", inhouse: true, marketplace: true },
    { label: "Month to month terms", pratim: true, agency: "varies", inhouse: false, marketplace: true },
    { label: "Typical yearly cost", money: true, pratim: "A fraction of a hire, month to month", agency: "A monthly retainer", inhouse: "About $74,000 in the US and about £29,000 to £34,000 in the UK, before benefits", marketplace: "varies" }
  ],
  sources: [
    { label: "Sprout Social, February 2026", url: "https://sproutsocial.com/insights/how-much-do-social-media-managers-make/" },
    { label: "Payscale, 2026", url: "https://www.payscale.com/research/UK/Job=Social_Media_Manager/Salary" }
  ]
};
