/* Quoted exactly, with the existing photos.

   status   "verified" or "placeholder". A placeholder testimonial is left out
            of the live build and shown, tagged, in node build.js --preview.
   A testimonial with an empty quote appears nowhere, in either build. */
module.exports = {
  murray: {
    status: "verified",
    name: "Murray Bartholomew",
    title: "Then Director at the Adventure Travel Trade Association",
    quote: "Owning the process and results, Pratim creatively and collaboratively led the social media marketing which quickly and consistently achieved the results we were looking for.",
    /* the words of the quote above that carry the highlighter on the homepage,
       and the one line under the hero form */
    highlight: "quickly and consistently achieved the results we were looking for.",
    photo: "/assets/img/murray-400",
    url: "https://www.linkedin.com/in/murraybarth/"
  },
  diego: {
    status: "verified",
    name: "Diego Arellano",
    title: "Senior Marketing Manager at the Adventure Travel Trade Association",
    quote: "Pratim played a key role in implementing our social media strategy and supported content creation efforts with creativity, dedication, and attention to detail.",
    /* the closing words of the quote above */
    excerpt: "…with creativity, dedication, and attention to detail.",
    photo: "/assets/img/diego-400",
    url: ""
  },
  /* The slot for Ashley Chen. It stays hidden everywhere until the quote is
     filled in. Then add her title, and a photo at /assets/img/ashley-400.jpg
     and .webp if there is one (leave photo empty for none). Set status to
     "verified" once she has approved the wording. The quote and the title are
     the only words about Druk Asia the site may carry. */
  ashley: {
    status: "placeholder",
    name: "Ashley Chen",
    title: "",
    quote: "",
    photo: "",
    url: ""
  }
};
