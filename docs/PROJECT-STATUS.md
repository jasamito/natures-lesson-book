# Project Status

Last updated: 2027-01-01

## Done

- **2026-12-10**: Project renamed from "Made With Wonder" to **Nature's Lesson Book** (natureslessonbook.com). Project folder set up at `E:\04_PERSONAL\websites\natures-lesson-book\`, with `website/` (git repository) and `private/` (drafts, research and archive, outside git). The earlier concept was archived in `private/archive/made-with-wonder/`.
- **2026-12-10**: First build made in Astro 7.5, then, at the owner's request, rebuilt in **Eleventy 3** (the same generator as the owner's other website). The Astro version is archived in `private/archive/astro-version-2026-12-10/`. Eleventy `npm install`: 0 vulnerabilities.
- **2026-12-10**: The owner GitHub sign-in stored in Windows Credential Manager on the agent PC was removed, at the owner's request. Pushes from this PC for another of the owner's sites are paused until that site moves to the same model.
- **2026-12-10**: Documentation written (README, AGENTS, docs/).
- **2026-12-10**: Site foundation built: header (dropdown for Topics, mobile drawer), sun/moon theme toggle (device setting first, remembered, no flash), homepage (lead story, Featured Discoveries carousel, Latest Articles, collection and topic sidebar, subscribe band), article layout (labels, byline, hero with credit, Scripture quotes, references, tags, related), topic and collection pages, all-articles archive, search dialog and page (Pagefind), About, Contact (Web3Forms, disabled until a key is set), Subscribe (RSS until a provider is chosen), Privacy (draft wording), 404, RSS, sitemap, Open Graph and Article JSON-LD.
- **2026-12-10**: Checks run on the **Eleventy** build, all passing:
  - `npm test` (build, article check, Pagefind, verify-build), with and without the local drafts copy present: 12 pages, no drafts.
  - A demo article copied into `source/articles/` stops the build ("Demo article in a production build").
  - A draft (`draft: true`) in `source/articles/` is left out, and no image from it reaches `site/`.
  - A published article builds, gets a search index entry, and passes verify-build.
  - Bad frontmatter (missing alt text, unknown topic) stops the build with a clear message.
  - Local preview (`npm run dev`) listens on 127.0.0.1 only and rebuilds about 2 seconds after a draft is saved.
  - Browser check: desktop (1280 px) in dark mode and phone (390 px) in light mode, including the menu drawer; no horizontal scrolling, no console errors, fonts load.
  - `npm run dev:tailnet` from the iPhone does not load yet: the Windows Firewall rule for Node allows only the Public network profile, and Tailscale counts as Private. Fixing it needs an admin firewall rule (owner decision). Not yet checked: clicking through the search UI on `npm run preview`.
- **2026-12-10**: Dark mode changed to New Atlas's neutral greys (`#121212` page) at the owner's request.
- **2026-12-10**: 10 demo articles in `../private/drafts/` (placeholders only, never to be published) with generated placeholder images.
- **2026-12-10**: The article field for collections is `collection:` (a list). Eleventy reserves the name `collections`.

- **2026-12-10**: Contact form connected (Web3Forms access key in `source/_data/site.js`; public by design). Not yet tested with a real message.
- **2026-12-10**: The owner revoked the old Git Credential Manager authorization on the owner's other GitHub account.
- **2026-12-10**: Header text in dark mode set to pure white at the owner's request.
- **2026-12-10**: GitHub accounts: owner (personal) `jasamito`; AI machine account `taco-ai-writer`.
- **2026-12-10**: Privacy page rewritten with the owner and cookieless visitor statistics (Cloudflare Web Analytics) added (#6). Checked live in a browser: the statistics script loads and its page-view report is accepted, no cookies are set, no console or security-policy errors. Security test 15 passed (merges publish automatically).
- **2026-12-11**: First two articles published (#8 dragonfly, #9 bear), dated 10 and 11 December 2026 at the owner's request.
- **2026-12-11**: AI-assistance note at the end of every article (longer wording approved by the owner), added once in the article layout with an `aiAssisted` setting, default on (#10).
- **2026-12-11**: Two more articles published, dated 11 December 2026 at the owner's request: Beauty for Ashes (#11) and The Orchid's Hidden Nursery (#12). New logo (#13).
- **2026-12-11**: **One collection per article** (owner decision): Scripture first → Lessons from Nature, discovery first → Wonders of Creation. The rule is in [PROJECT-VISION.md](PROJECT-VISION.md#two-editorial-collections). The four published articles are all Wonders of Creation (bear, pine and orchid moved out of Lessons). Pull request `site/one-collection`.
- **2026-12-10**: Site added through pull request #2; security tests recorded through #4.
- **2026-12-10**: **Launched.** Cloudflare Pages project `natures-lesson-book` connected to `main` (preview deployments off); `natureslessonbook.com` moved to Cloudflare DNS and connected, with `www` redirected to it. Checked 2026-12-10: `https://natureslessonbook.com/` serves every page with the security headers from `_headers`; `www` and `http://` redirect (301) to it; unknown pages get the 404 page. See [DEPLOYMENT.md](DEPLOYMENT.md).

## In progress

- Design review by the owner (local preview).
- **2026-12-11**: The first three Lessons from Nature articles, approved by the owner after local preview and dated 11 December 2026: The Stork Knows Her Appointed Times (Jeremiah 8:7), The Locusts Have No King (Proverbs 30:24–28) and The Sheep Know His Voice (John 10). One pull request each. Research records in `../private/research/<slug>/`; the remaining ideas are in `../private/ideas.md`.
- **2026-12-16**: Consider Her Ways (Proverbs 6:6–8; harvester ants storing seed: J. T. Moggridge's 1873 granaries, Tschinkel & Kwapich 2016, Reyes-López & Fernández-Haeger 2002), dated 18 December 2026. Owner approved the local preview on 2026-12-16; pull request opened for a Friday merge. Research record in `../private/research/consider-her-ways/`.
- **2027-01-01**: Through the Scent of Water (Job 14:7–9; how salmon learn and follow the smell of home, opening with the Prairie Creek hatchery salmon of 1964), Wonders of Creation, dated 1 January 2027. Owner approved the local preview on 2027-01-01; pull request opened the same day. Research record in `../private/research/through-the-scent-of-water/`.
- **2027-01-01**: The Wild Asses Quench Their Thirst (Psalm 104:10–12; wild donkeys that dig desert wells other animals drink from: Lundgren et al. 2021, with the published disagreement over donkeys' effects), Wonders of Creation, dated 1 January 2027. Owner approved the local preview on 2027-01-01; pull request opened the same day. Research record in `../private/research/the-wild-asses-quench-their-thirst/`.
- **2027-01-01**: Comely in Going (Proverbs 30:29–31; how the lion, the greyhound and the he goat go: Grinnell et al. 1995, Usherwood & Wilson 2005, Biancardi & Minetti 2017), Lessons from Nature, dated 1 January 2027. Owner approved the local preview on 2027-01-01; pull request opened the same day. Research record in `../private/research/comely-in-going/`.

## Known issues

- None recorded. (The Astro-only `npm audit` advisories went away with Astro.)

## Next steps

1. **GitHub setup** (walk the owner through it one step at a time):
   1. Done 2026-12-10: AI machine account `taco-ai-writer` created, two-factor on, email kept private, pushes exposing the email blocked.
   2. Done 2026-12-10: public repository `jasamito/natures-lesson-book` created (main branch, README only).
   3. Done 2026-12-10: fork `taco-ai-writer/natures-lesson-book` created.
   4. Done 2026-12-10: ruleset `protect-main` active on `main` (confirmed through the GitHub API): pull request required (0 approvals), `check` status required, force pushes and deletion blocked, empty bypass list.
   5. Done 2026-12-10 (owner reported): Dependabot alerts, secret scanning and push protection on; Actions workflow permissions read-only; Actions can't create or approve pull requests; fork workflows need approval for first-time contributors.
   6. Done 2026-12-10: the owner added `.github/workflows/check.yml` through the GitHub website (pull request #1, merged; the `check` run passed on the pull request and on `main`; the file matches this repository's copy byte for byte). The AI account has no `workflow` scope, so only the owner can change the automatic check. Until the site is added, the check passes only if the repository holds nothing but `README.md` and that file.
   7. Done 2026-12-10: this PC is signed in to GitHub CLI as `taco-ai-writer` only (token scopes `gist`, `read:org`, `repo`; the default `workflow` scope was removed with `gh auth refresh --remove-scopes workflow`). Git uses that sign-in (`gh auth setup-git`); commits use the account's noreply email. The first pull request (`site/initial-setup`, from the fork) adds the site.
   8. Done 2026-12-10: security tests 1–14 passed (see [SECURITY.md](SECURITY.md)). Test 10 led to a stricter ruleset: 1 required approval, stale approvals dismissed, approval of the most recent push required. Test 15 passed after Cloudflare was connected.
2. **Contact form**: key added. Send one test message after launch (or earlier, with the owner's OK).
3. **Newsletter**: choose a provider (requirements: confirmed opt-in, unsubscribe, privacy-respecting, free tier). Nothing gets activated without owner approval.
4. **Photography**: replace the placeholder images with licensed nature photography.
5. **First real article**: research → draft → local preview → PR, following [ARTICLE-WORKFLOW.md](ARTICLE-WORKFLOW.md).
6. Done 2026-12-10: **Privacy page** wording reviewed with the owner.
7. Done 2026-12-10: **Cloudflare Pages and domain** (see [DEPLOYMENT.md](DEPLOYMENT.md)). The owner should sign out of Cloudflare in Chrome, since agents can drive that browser.

## Decisions log

| Date | Decision |
|---|---|
| 2026-12-10 | Name: Nature's Lesson Book. Tagline: "The wonders of His works, the wisdom of His Word." (lowercase "works") |
| 2026-12-10 | Byline: "Nature's Lesson Book" |
| 2026-12-10 | Stack: Eleventy + Markdown + Pagefind on Cloudflare Pages; no CMS, database, tracking or cookies (Astro tried first, replaced the same day to match the owner's other website) |
| 2026-12-10 | Dark mode uses New Atlas's neutral palette (`#121212` page, `#e8e8e8` text), not green |
| 2026-12-10 | Security: public repo plus an AI machine account working from a fork, with owner-only merges (no GitHub Pro needed) |
| 2026-12-10 | Drafts and research live outside the repository, in `../private/` |
| 2026-12-10 | Visitor statistics with Cloudflare Web Analytics (free, cookieless, no personal data). Wording is "no advertising networks" and "no tracking cookies". The privacy page describes service providers by role, without naming them |
| 2026-12-10 | Homepage headings: "Featured Discoveries" (carousel) and "Latest Articles" |
| 2026-12-10 | Topics: Animal Kingdom, Plant Life, Human Body, Earth and Sky, Microscopic World. A topic appears in navigation only once it has published articles |
| 2026-12-10 | Contact via Web3Forms; no email address shown on the site |
| 2026-12-10 | No public comments at launch |
| 2026-12-10 | Canonical address is `https://natureslessonbook.com/`; `www` redirects to it |
| 2026-12-11 | New logo: a leaf in a frame, all green (one colour, follows the header colour in dark mode), replacing the open-book mark. Picked by the owner from 10 coded concepts and Magnific explorations, then redrawn as a clean vector (concepts in `../private/design/logo-concepts/`). Used in the header, footer, favicon and default sharing image |
| 2026-12-11 | One collection per article: started from a Bible verse → Lessons from Nature; started from a discovery → Wonders of Creation. Both collections kept |
| 2026-12-14 | Contact form gets an hCaptcha spam check (Web3Forms free plan), after SEO-sales spam arrived in the first days. The owner switched it on in the Web3Forms dashboard; the privacy page now mentions a spam-protection service on the contact page |

## Open questions

- Newsletter provider.
- Whether to move the owner's other website to the same machine-account model.
- Whether a separate Windows user account for agents is worth the extra isolation later.
