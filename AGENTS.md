# AGENTS.md — Nature's Lesson Book

Rules for every AI agent (Claude Code, Codex, Gemini or any other) working on this repository. Read this first, then whichever `docs/` file fits your task (see the README's documentation table).

## Non-negotiable rules

1. **Never publish.** Do not push to `main`, merge a pull request, approve a pull request, or change repository, ruleset or Cloudflare settings. Only the site owner merges into `main`, and that merge is the **only** approval to publish. A local draft, a branch, a pull request or a preview is not approval.
2. **Work in the AI fork.** Create a feature branch, commit there, push it to the AI account's fork, and open a pull request against the owner's `main`. Branch names: `article/<slug>`, `site/<short-description>` or `fix/<short-description>`.
3. **Never commit private material.** Nothing from `../private/` (drafts, research notes, archives) goes into this repository until the owner has approved the article's local preview. Never commit passwords, tokens, keys, subscriber data or personal email addresses. This repository is **public**.
4. **Never invent sources.** No made-up studies, authors, DOIs, figures or quotations. Copy citation metadata from Crossref or the publisher's page, never from memory. If you can't verify something, leave it out and say so.
5. **Verify every Bible quotation** (King James Version) with the local `egw-library` MCP tool `bible`, or `python E:\02_SHARED\tools\egw-ai-app\egw.py bible "<reference>"`. Never quote Scripture from memory. Do not quote Ellen White on the site.
6. **Run `npm test` before opening a pull request**, and report the real result. Never claim something was tested if it wasn't.
7. **Keep `docs/PROJECT-STATUS.md` current** when you finish a piece of work or a decision is made.
8. **Follow the workspace rules** in `E:\AGENTS.md` when working on the owner's PC (one writer per folder, secrets are never read, `05_OPERATIONS` is off limits, and so on).
9. **Ask before** adding a dependency, changing `.github/workflows/`, the build scripts or the security setup. The owner reviews such changes with extra care.

## Where things live

```
E:\04_PERSONAL\websites\natures-lesson-book\
├── website\                  ← this git repository (public on GitHub)
│   ├── source\articles\<slug>\index.md        published articles + their images
│   ├── source\articles\articles.11tydata.js    shared article settings (layout, permalink, slug)
│   ├── source\_data\site.js                    site settings, topics, collections, form key
│   ├── source\_includes\layouts\  partials\    page layouts and reusable pieces
│   ├── source\assets\css\  source\assets\js\   styles and scripts
│   ├── eleventy.config.js                     build settings + article check (validateArticles)
│   ├── scripts\                               clean, verify and local-only preview servers
│   ├── site\                                  build output (gitignored)
│   └── docs\                                   project documentation
└── private\                  ← NOT in git
    ├── drafts\<slug>\index.md                  drafts (shown only by the local dev server)
    ├── research\<slug>\sources.md              research record for each article
    └── archive\                                earlier concept and the first (Astro) build, reference only
```

## Previews

- `npm run dev`: local preview at `http://localhost:8080`, reachable from this PC only. Shows published articles **and** drafts from `../private/drafts/`, with draft and demo labels.
- `npm run dev:tailnet`: the same, reachable only from the owner's Tailscale devices (for example the iPhone). Never bind a server to `0.0.0.0` or expose it to the internet.
- `npm test` then `npm run preview` (or `preview:tailnet`): the production build, without drafts. Search works only here.

## Article frontmatter (summary)

The article check (`validateArticles` in `eleventy.config.js`) and the allowed topics and collections in `source/_data/site.js` are the source of truth. Full guidance is in [docs/ARTICLE-WORKFLOW.md](docs/ARTICLE-WORKFLOW.md).

```yaml
title: "Apart from the Vine"
description: "One or two sentences used on cards, in search and in link previews."
pubDate: 2027-01-08
updatedDate: 2027-01-15          # optional
draft: false                      # true = never built for production
demo: false                       # true = layout placeholder only (lives in ../private/drafts)
author: "Nature's Lesson Book"    # default
category: plant-life              # animal-kingdom | plant-life | human-body | earth-and-sky | microscopic-world
collection: [lessons-from-nature]    # one only: started from a Bible verse = lessons-from-nature; from a discovery = wonders-of-creation (docs/PROJECT-VISION.md)
tags: [vines, water transport]
scripture: ["John 15:4-5"]
featured: false
aiAssisted: true                  # default; shows the "About this article" AI note. false only if no AI was used
hero:
  image: ./hero.jpg
  alt: "Describe what the image shows"     # required
  caption: "Optional caption"
  credit: "Photographer / source"           # required
  creditUrl: "https://…"
  license: "CC BY 4.0"
  isIllustration: false                     # true for drawings or AI-generated art
references:
  - title: "Exact paper title"
    authors: "As printed by the publisher"
    journal: "Journal name"
    year: 2025
    doi: "10.xxxx/xxxxx"
    url: "https://…"
    note: "Optional note"
related: [another-article-slug]             # optional
```

The slug is the article's folder name. Reading time is calculated automatically.

## Approval and handoff

1. The owner approves an article's **local preview** before it moves into `source/articles/`.
2. The owner reviews and approves the pull request, then **the owner merges**. GitHub requires the owner's approval of the latest commit, so any commit you push after an approval needs a fresh approval. Cloudflare deploys `main` automatically.
3. If you are blocked or unsure whether something counts as approval, stop and ask the owner in chat.
