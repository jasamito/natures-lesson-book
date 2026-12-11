// Site-wide settings. Everything here is public (it ends up in the built pages).
// Never put passwords, API secrets or personal email addresses in this file.

export default {
  name: "Nature's Lesson Book",
  tagline: "The wonders of His works, the wisdom of His Word.",
  url: "https://natureslessonbook.com",
  description:
    "Remarkable discoveries in the natural world, explored in the light of Scripture. Nature's Lesson Book helps readers know the Creator through His works and understand His Word through the things He has made.",
  defaultAuthor: "Nature's Lesson Book",
  locale: "en",

  // Web3Forms access key for the contact form. Public by design: it only lets the
  // form deliver messages to the owner's inbox. Leave empty until the owner creates it;
  // the form then shows a "not yet connected" notice instead of submitting.
  web3formsKey: "ca1b2f24-fef4-4170-bcc6-b7aa91a46137",

  // Cloudflare Web Analytics site token (cookieless visitor statistics). Public by design:
  // it appears in every page. Empty = the statistics script is not added. Only production
  // builds include it. If this changes, check the CSP in source/_headers.njk and /privacy/.
  analyticsToken: "d3a3afe6d5c3483184cf046626cda5a5",

  // Newsletter signup. Provider not chosen yet. When chosen, put only the provider's
  // PUBLIC form action URL here (never an API key).
  newsletterFormAction: "",

  collections: {
    "wonders-of-creation": {
      title: "Wonders of Creation",
      short: "Wonders",
      description:
        "Extraordinary discoveries in the natural world, and what they reveal about the wisdom, power and care of the Creator.",
      emphasis: "Knowing God through His created works.",
    },
    "lessons-from-nature": {
      title: "Lessons from Nature",
      short: "Lessons",
      description: "Natural objects and processes that help us understand the truths and promises of Scripture.",
      emphasis: "Understanding God's Word through His created works.",
    },
  },

  // Topics. A topic appears in navigation only once it has published articles.
  categories: {
    "animal-kingdom": { title: "Animal Kingdom", description: "Birds, mammals, insects, marine life, reptiles and amphibians." },
    "plant-life": { title: "Plant Life", description: "Flowers, trees, seeds and the hidden workings of plants." },
    "human-body": { title: "Human Body", description: "We are fearfully and wonderfully made." },
    "earth-and-sky": { title: "Earth and Sky", description: "Weather, water, the atmosphere, the stars and the heavens." },
    "microscopic-world": { title: "Microscopic World", description: "Cells, microbes and the marvels too small to see." },
  },
};
