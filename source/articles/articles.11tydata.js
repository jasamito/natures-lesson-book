// Shared settings for every article in source/articles/<slug>/index.md
// (and, during local previews only, source/articles/_drafts/<slug>/index.md).
import path from "node:path";
import site from "../_data/site.js";

const IS_PRODUCTION = process.env.NLB_PREVIEW !== "drafts";

const slugOf = (data) => path.basename(path.dirname(data.page.inputPath));
const hidden = (data) => IS_PRODUCTION && (data.draft === true || data.demo === true);

export default {
  layout: "layouts/article.njk",
  author: site.defaultAuthor,
  draft: false,
  demo: false,
  featured: false,
  // Shows the "About this article" AI-assistance note at the end of the article.
  // Set `aiAssisted: false` in an article's frontmatter only if no AI was used to research or draft it.
  aiAssisted: true,
  tags: [],
  scripture: [],
  references: [],
  related: [],
  eleventyComputed: {
    slug: (data) => slugOf(data),
    // Drafts and demos never get a page in a production build.
    permalink: (data) => {
      if (IS_PRODUCTION && data.demo === true) {
        throw new Error(`Demo article in a production build: ${data.page.inputPath}. Demos must stay in ../private/drafts/.`);
      }
      return hidden(data) ? false : `/articles/${slugOf(data)}/`;
    },
    eleventyExcludeFromCollections: (data) => hidden(data),
    // Absolute (from source/) path of the hero image, so cards on any page can use it.
    heroSrc: (data) => {
      if (!data.hero?.image) return "";
      const dir = path.relative("source", path.dirname(data.page.inputPath)).split(path.sep).join("/");
      return "/" + path.posix.join(dir, data.hero.image);
    },
    noindex: (data) => data.draft === true || data.demo === true,
    readingMinutes: (data) => {
      const text = (data.page.rawInput || "").replace(/<[^>]+>/g, " ");
      return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 220));
    },
  },
};
