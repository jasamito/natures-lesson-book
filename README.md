# Nature's Lesson Book

*The wonders of His works, the wisdom of His Word.*

Source code for [natureslessonbook.com](https://natureslessonbook.com/): an online magazine about remarkable discoveries in the natural world, read in the light of Scripture. There are no advertising networks, no tracking cookies and no accounts; visits are counted with cookieless statistics.

## Quick start

Requires Node 24 (see `.node-version`).

```powershell
npm install
npm run dev            # local preview at http://localhost:8080 (includes local drafts)
npm test               # full production build + checks (run before every pull request)
npm run preview        # serve the production build (search works here)
```

To preview from a phone on the private Tailscale network, use `npm run dev:tailnet` or `npm run preview:tailnet`. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## How it is built

- **Eleventy 3** static site (the same generator as the owner's other website), with Nunjucks templates. Articles are Markdown files in `source/articles/<slug>/index.md`. Their frontmatter is checked at build time by `validateArticles` in `eleventy.config.js`; a missing or invalid field stops the build.
- **Images** are resized and converted to WebP by `@11ty/eleventy-img`.
- **Pagefind** search, generated after each build.
- **Self-hosted fonts**: Newsreader for headlines and body text, Inter for small labels.
- **Hosting**: Cloudflare Pages, which builds automatically from `main`.
- No CMS, no database, no server code.

## Where things are

| Path | What it holds |
|---|---|
| `source/articles/` | Published articles only (one folder per article) |
| `source/_data/site.js` | Site name, URL, topics, collections, contact form key |
| `source/_includes/layouts/`, `source/_includes/partials/` | Page layouts and reusable pieces (header, cards, carousel…) |
| `source/*.njk` | Pages (home, about, contact, topics, RSS, sitemap…) |
| `source/assets/css/`, `source/assets/js/` | Styles (design tokens included) and the small amount of JavaScript |
| `eleventy.config.js` | Build settings, filters, collections and the article check |
| `scripts/` | Build cleaning and verification, and the local-only preview servers |
| `site/` | Build output (not committed) |
| `docs/` | Project documentation (start with the table below) |
| `../private/` | Drafts, research notes and archives. **Outside this repository** and never committed |

## Documentation

| Document | Read it when |
|---|---|
| [AGENTS.md](AGENTS.md) | You are an AI agent about to work here (read first) |
| [docs/PROJECT-VISION.md](docs/PROJECT-VISION.md) | You need the mission, audience and guiding principles |
| [docs/EDITORIAL-GUIDELINES.md](docs/EDITORIAL-GUIDELINES.md) | You are researching or writing an article |
| [docs/ARTICLE-WORKFLOW.md](docs/ARTICLE-WORKFLOW.md) | You are moving an article from idea to publication |
| [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) | You are changing layout, colours or components |
| [docs/SECURITY.md](docs/SECURITY.md) | You touch GitHub, credentials, workflows or deployment |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | You need local previews or Cloudflare details |
| [docs/PROJECT-STATUS.md](docs/PROJECT-STATUS.md) | You want to know what is done and what is next |

## Publishing rule

Nothing is published until the site owner merges a pull request into `main`. A local draft, a branch, a pull request or a preview is **not** approval to publish.
