/* The questions. homepage holds the six on the homepage. home holds the older,
   longer list, which the text file for assistants still carries. */
const costAnswer = "It depends on the scope. Plans are built around your budget, so tell me what you have in mind and I'll suggest a scope that fits. The audit costs nothing.";

module.exports = {
  /* the six questions on the homepage, word for word from the December 2026 brief */
  homepage: [
    { q: "Do you do the work, or only advise?", a: "I do the work. I plan, design, write, publish, reply and report. You approve everything before it goes live." },
    { q: "Are you an agency?", a: "No. I am one specialist. You work with me directly, and I take a small number of tourism brands at a time." },
    { q: "What does marketing cover here?", a: "Social media, email, video, paid ads, website updates and a monthly report. Most brands start with two or three of these and add the rest when the numbers support it." },
    { q: "You're in India and we're in the US or Europe. Will that work?", a: "ATTA is in the US and PATA is in Bangkok, and I worked remotely with both. WFTA's network spans more than 150 countries. I plan around your working hours and reply within one working day." },
    { q: "What does it cost?", a: "It depends on the scope. Tell me the budget you have in mind and I will shape the work to fit. The audit costs nothing." },
    { q: "What happens after the audit?", a: "You get the written audit and the fixes worth doing first. If you want me to do them, we agree a scope and start. If not, the audit is yours." }
  ],
  home: [
    { q: "What's in the free audit?", a: "Your website, social media, email and search, each scored out of 10 and explained in plain English. Then the three fixes worth doing first. It's written, so you can forward it to your board or owner without me in the room." },
    { q: "Is it really free? What's the catch?", a: "It's free. Some people read it and ask me to do the fixes. Plenty don't, and that's fine. You won't be added to a list or chased." },
    { q: "Is it only social media?", a: "No. Social builds attention, but email is where people actually book, register and join. I run both, and connect them with tracked links so you can see which posts lead to real enquiries." },
    { q: "How will I show my board it's working?", a: "With one page a month. For associations that means member signups, event registrations and newsletter growth. For DMCs and operators, enquiries and bookings traced from posts and emails. For hotels, direct booking clicks against the OTAs, plus revenue from email offers." },
    { q: "What does it cost to work together?", a: costAnswer },
    { q: "You're in India and we're in the US or Europe. Will that work?", a: "ATTA is in the US and PATA is in Bangkok, and I worked remotely with both. WFTA's network spans more than 150 countries. I plan around your working hours and reply within one working day." },
    { q: "Is it really just you?", a: "Yes. I write your audit, plan the calendar, make the posts and walk you through the numbers myself, every month." },
    { q: "Is it safe to hire a marketer based in India?", a: "PATA, ATTA and the World Food Travel Association have trusted me with their work. Every project starts with a free written audit, so you see how I think before you pay, and paid work runs on a signed agreement." },
    { q: "How do time zones work with my team?", a: "I work from India. For US clients, posts and replies are ready before your morning. For European clients, our afternoons overlap, and that's when we talk." },
    { q: "Will I approve every post before it goes live?", a: "Yes. You see each week's posts before they're scheduled, and nothing goes live without your approval." },
    { q: "Can I pause in my low season?", a: "Yes. Tell me 15 days ahead and we pause until your season starts again." }
  ]
};
