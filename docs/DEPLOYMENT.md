# Deployment and Previews

## Local commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 24; see `.node-version`) |
| `npm run dev` | Eleventy dev server at `http://localhost:8080`, with live reload, bound to this PC only (127.0.0.1). Includes drafts from `../private/drafts/`, labelled "Draft" or "Demo" |
| `npm run dev:tailnet` | The same dev server, bound to this PC's Tailscale address only |
| `npm run build` | Deletes `site/` → `eleventy` (the article check runs here and stops the build on bad frontmatter or a demo article; the local draft copy is ignored) → Pagefind search index. Never includes drafts |
| `npm run verify` | Checks the `site/` output: no draft or demo pages, no `drafts` paths, no broken internal links, alt text on every image, no stray images, RSS, sitemap and search present |
| `npm test` | `build` + `verify`. Run before every pull request |
| `npm run preview` | Serves the built `site/` at `http://localhost:8080`, this PC only. Search works here |
| `npm run preview:tailnet` | The same, on the Tailscale address |

Eleventy's own dev server listens on every network interface, so this project starts it through its own script, which binds only to 127.0.0.1 or the Tailscale address. Don't run `npx eleventy --serve` directly.

Search uses Pagefind, which indexes the **built** site. Search therefore does not work under `npm run dev`; use `npm test` followed by `npm run preview`.

## Previewing from the iPhone (Tailscale)

1. On the PC, run `npm run dev:tailnet` (or `npm run preview:tailnet`).
2. The script finds this PC's Tailscale address with `tailscale ip -4` and binds the server **only** to that address (100.x.x.x), port 8080. It refuses to start if the address isn't a Tailscale one. It prints the URL to open.
3. On the iPhone, with Tailscale connected, open `http://<that address>:8080`.

Rules:
- Never bind to `0.0.0.0` or set up port forwarding. The preview must be reachable only from the owner's own tailnet devices.
- The first time, Windows may ask whether Node.js may use the network. Allow **Private networks** only.
- If the iPhone can't connect, check that Tailscale is on, on both devices.

## Cloudflare Pages (production)

**Connected 2026-12-10**, after security tests 1–14 passed and the owner authorized launch. Project `natures-lesson-book` on the owner's personal Cloudflare account (Free plan), live at `https://natureslessonbook.com/` and `https://natures-lesson-book.pages.dev/`.

At the owner's request the agent clicked through this setup in the owner's signed-in Chrome; the owner changed the nameservers at NameSilo. The default remains: Cloudflare and registrar changes are made by the owner, or by an agent only when the owner asks in that session. Sign out of Cloudflare in any browser an agent can drive once the work is done.

Settings:
- Framework preset: **None** (the Eleventy preset assumes a different output folder)
- Build command: `npm run build`
- Build output directory: `site`
- Node version: taken from `.node-version` (24)
- Production branch: `main`; automatic production deployments on
- Preview branch control: **None**
- Environment variables and secrets: none
- Cloudflare GitHub app: installed on the owner's personal account with **only** `natures-lesson-book` selected

Custom domain:
- Registrar: NameSilo. Nameservers: `chris.ns.cloudflare.com`, `hope.ns.cloudflare.com` (changed 2026-12-10; DNSSEC was off and stays off unless re-enabled through Cloudflare).
- The Cloudflare zone holds only the two records Pages created: `natureslessonbook.com` and `www` as proxied CNAMEs to `natures-lesson-book.pages.dev`. NameSilo's parking records were not carried over. There are no email (MX) records.
- Both `natureslessonbook.com` and `www.natureslessonbook.com` are custom domains of the Pages project.
- Redirect rule "Redirect from WWW to root": `https://www.*` → `https://${1}`, 301, query string kept. `url` in `source/_data/site.js` uses the apex URL.
- HTTP is redirected to HTTPS; the certificate is Cloudflare's free Universal SSL.
- On adding the zone, "Share site and page insights" was turned off; the AI crawler settings were left at Cloudflare's defaults (allow), which the owner can change under AI Crawl Control.

## Rolling back

In the Cloudflare dashboard: Workers & Pages → the project → Deployments → choose an earlier production deployment → **Rollback**. Then fix the problem with a pull request as normal.

## Recurring costs

| Item | Cost |
|---|---|
| Domain renewal | Yearly, at the registrar's price |
| Cloudflare Pages | Free plan |
| GitHub (public repo, rulesets, Actions) | Free |
| Web3Forms (contact form) | Free tier |
| Newsletter | To be chosen; free tiers exist |
