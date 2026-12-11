import fs from "node:fs";
import path from "node:path";
import Image, { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import site from "./source/_data/site.js";

// Drafts are shown ONLY when a local preview script sets NLB_PREVIEW=drafts
// (scripts/serve.mjs). Every other build, including Cloudflare's, is a production build.
const IS_PRODUCTION = process.env.NLB_PREVIEW !== "drafts";

// Drafts live OUTSIDE the repository (../private/drafts) so git can never commit them.
// For local previews only, they are mirrored into source/articles/_drafts/ (gitignored).
// Production builds ignore that folder completely (and it never exists on GitHub or Cloudflare).
const DRAFTS_SOURCE = path.resolve("../private/drafts");
const DRAFTS_MIRROR = path.resolve("source/articles/_drafts");

function syncDrafts() {
  if (IS_PRODUCTION) return; // production builds ignore the mirror entirely (see below)
  fs.rmSync(DRAFTS_MIRROR, { recursive: true, force: true });
  if (fs.existsSync(DRAFTS_SOURCE)) fs.cpSync(DRAFTS_SOURCE, DRAFTS_MIRROR, { recursive: true });
}

const REQUIRED = ["title", "description", "pubDate", "category", "collection", "hero"];

/** Fails the build when an article's frontmatter is incomplete or invalid. */
function validateArticles(items) {
  const errors = [];
  const seen = new Map();
  for (const item of items) {
    const d = item.data;
    const where = item.inputPath;
    for (const key of REQUIRED) if (d[key] === undefined || d[key] === "") errors.push(`${where}: missing "${key}"`);
    if (d.category && !site.categories[d.category]) errors.push(`${where}: unknown category "${d.category}" (allowed: ${Object.keys(site.categories).join(", ")})`);
    if (!Array.isArray(d.collection) || d.collection.length === 0) errors.push(`${where}: "collection" needs a list with at least one of ${Object.keys(site.collections).join(", ")}`);
    else for (const c of d.collection) if (!site.collections[c]) errors.push(`${where}: unknown collection "${c}"`);
    if (d.pubDate && Number.isNaN(new Date(d.pubDate).getTime())) errors.push(`${where}: pubDate is not a valid date`);
    if (d.description && (d.description.length < 20 || d.description.length > 320)) errors.push(`${where}: description should be 20–320 characters`);
    if (d.hero) {
      if (!d.hero.image) errors.push(`${where}: missing hero.image`);
      if (!d.hero.alt || d.hero.alt.trim().length < 5) errors.push(`${where}: hero.alt needs meaningful alt text`);
      if (!d.hero.credit) errors.push(`${where}: missing hero.credit`);
      if (d.hero.image && !fs.existsSync(path.join(path.dirname(item.inputPath), d.hero.image))) errors.push(`${where}: hero image not found: ${d.hero.image}`);
    }
    for (const r of d.references || []) {
      if (!r.title || !r.authors || !r.year) errors.push(`${where}: each reference needs title, authors and year`);
    }
    if (seen.has(d.slug)) errors.push(`${where}: slug "${d.slug}" is also used by ${seen.get(d.slug)}`);
    seen.set(d.slug, where);
  }
  if (errors.length) throw new Error(`Article check failed:\n  - ${errors.join("\n  - ")}`);
}

export default function (eleventyConfig) {
  // Local previews: scripts/serve.mjs keeps the mirror in sync while you edit drafts.
  syncDrafts();
  // The drafts copy is gitignored on purpose, so Eleventy must not skip gitignored files.
  // (Input is source/ only; production builds ignore the drafts copy explicitly below.)
  eleventyConfig.setUseGitIgnore(false);
  if (IS_PRODUCTION) eleventyConfig.ignores.add("source/articles/_drafts/**");

  // Static files
  eleventyConfig.addPassthroughCopy({ "source/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "source/favicon.svg": "favicon.svg" });
  eleventyConfig.addPassthroughCopy({ "source/og-default.jpg": "og-default.jpg" });
  eleventyConfig.addPassthroughCopy({ "source/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2": "assets/fonts/newsreader-latin-opsz-normal.woff2",
    "node_modules/@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2": "assets/fonts/newsreader-latin-opsz-italic.woff2",
    "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2": "assets/fonts/inter-latin-wght-normal.woff2",
  });

  // Responsive images: every <img> in the output is resized and converted (WebP + JPEG).
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 800, 1200, 1600],
    failOnError: true,
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } },
  });

  // Social sharing image (1200px JPEG) for an article's hero.
  eleventyConfig.addAsyncShortcode("ogImage", async (src) => {
    if (!src) return new URL("/og-default.jpg", site.url).href;
    const meta = await Image(path.join("source", src), {
      widths: [1200],
      formats: ["jpeg"],
      outputDir: path.join(eleventyConfig.directories.output, "img"),
      urlPath: "/img/",
    });
    return new URL(meta.jpeg[0].url, site.url).href;
  });

  // Collections
  eleventyConfig.addCollection("articles", (api) => {
    const items = api
      .getFilteredByGlob("source/articles/**/index.md")
      .sort((a, b) => new Date(b.data.pubDate) - new Date(a.data.pubDate));
    validateArticles(items);
    // (A demo article in a production build stops the build: see articles.11tydata.js.)
    return items;
  });

  // Topics that have at least one article (used for navigation and topic pages).
  eleventyConfig.addCollection("topics", (api) => {
    const items = api.getFilteredByGlob("source/articles/**/index.md");
    return Object.entries(site.categories)
      .map(([key, c]) => ({ key, title: c.title, description: c.description, count: items.filter((a) => a.data.category === key).length }))
      .filter((t) => t.count > 0);
  });

  // Filters
  const dateFmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  eleventyConfig.addFilter("readableDate", (v) => dateFmt.format(new Date(v)));
  eleventyConfig.addFilter("isoDate", (v) => new Date(v).toISOString());
  eleventyConfig.addFilter("rfc822Date", (v) => new Date(v).toUTCString());
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("absoluteUrl", (p) => new URL(p, site.url).href);
  eleventyConfig.addFilter("categoryTitle", (key) => site.categories[key]?.title ?? key);
  eleventyConfig.addFilter("collectionTitle", (key) => site.collections[key]?.title ?? key);
  eleventyConfig.addFilter("inCollection", (list = [], key) => list.filter((a) => a.data.collection.includes(key)));
  eleventyConfig.addFilter("inCategory", (list = [], key) => list.filter((a) => a.data.category === key));
  eleventyConfig.addFilter("featuredOnly", (list = []) => list.filter((a) => a.data.featured));
  eleventyConfig.addFilter("limit", (list = [], n) => list.slice(0, n));
  eleventyConfig.addFilter("skip", (list = [], n) => list.slice(n));
  eleventyConfig.addFilter("usedCategories", (list = []) =>
    Object.entries(site.categories)
      .map(([key, c]) => ({ key, title: c.title, description: c.description, count: list.filter((a) => a.data.category === key).length }))
      .filter((c) => c.count > 0),
  );
  eleventyConfig.addFilter("relatedTo", (list = [], current, max = 3) => {
    const others = list.filter((a) => a.data.slug !== current.slug);
    const picked = [];
    const add = (a) => { if (a && !picked.includes(a) && picked.length < max) picked.push(a); };
    (current.related || []).forEach((s) => add(others.find((a) => a.data.slug === s)));
    others.filter((a) => a.data.category === current.category).forEach(add);
    others.filter((a) => a.data.collection.some((c) => current.collection.includes(c))).forEach(add);
    return picked;
  });
  eleventyConfig.addFilter("doiUrl", (doi) => (doi.startsWith("http") ? doi : `https://doi.org/${doi}`));
  eleventyConfig.addFilter("doiLabel", (doi) => doi.replace(/^https?:\/\/doi\.org\//, ""));

  eleventyConfig.addGlobalData("isProduction", IS_PRODUCTION);

  return {
    dir: { input: "source", output: "site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false, // article Markdown is never run through Nunjucks
    htmlTemplateEngine: "njk",
    templateFormats: ["njk", "md"],
  };
}
