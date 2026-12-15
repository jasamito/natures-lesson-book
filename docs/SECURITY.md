# Security: Staff Writer vs. Publisher

**Goal:** AI agents can research, write, build, preview, commit, push branches and open pull requests, but **cannot publish**. Only the owner publishes, by merging into `main`. This is enforced by GitHub permissions, not by instructions alone.

## The model

| Piece | Setup |
|---|---|
| Repository | `natures-lesson-book`, **public**, owned by the owner's personal GitHub account |
| AI identity | One dedicated GitHub **machine account**. GitHub's terms allow one free machine account per person in addition to a personal account. It is **not** a collaborator and has **no write access** to the owner's repository |
| How the AI contributes | It forks the repository, pushes feature branches to its fork, and opens pull requests to the owner's `main`, the same way any outside contributor would |
| Who merges | The owner only, from the GitHub Mobile app or a browser on the iPhone |
| Ruleset `protect-main` on `main` | Require a pull request with **1 approval** (the owner; the AI can't approve its own); dismiss approvals when new commits are pushed; require approval of the most recent push; require the `check` status check; block force pushes; block deletion. Bypass list: empty (the owner, as admin, can still edit or pause the ruleset in an emergency) |
| Publishing | Cloudflare Pages builds `main` only |

Why this design: on a personal-account repository, any collaborator automatically gets write access, which includes merging pull requests, and a private repository needs GitHub Pro before rulesets work. A public repository with the AI working from a fork gives a real technical gate at no cost. The trade-off, accepted on 2026-12-10, is that pull requests (articles ready for review) are publicly visible before they are merged. Drafts and research stay in `../private/`, outside git.

## Credentials on the agent PC

- Git and GitHub CLI on the agent PC are signed in **only as the AI machine account**: `gh auth login` (web flow), then `gh auth setup-git`. Current `gh` versions request the `workflow` scope by default, so remove it straight after signing in: `gh auth refresh --hostname github.com --remove-scopes workflow`. Check with `gh auth status` that the scopes are only `gist`, `read:org`, `repo`.
- **The owner's own GitHub accounts are never signed in** to Git, GitHub CLI, Windows Credential Manager, or any browser profile an agent can control on this PC. Owner actions (approving, merging, settings, Cloudflare) happen on the iPhone.
- The owner GitHub sign-in that used to be stored in Windows Credential Manager was removed on 2026-12-10.
- No Cloudflare tokens or keys on the agent PC.

**Honest limitation:** agents run as the same Windows user as the owner. Anything the owner leaves signed in on this PC, an agent could in principle reach. The GitHub-side gate is what actually protects publishing, and it holds only while owner logins stay off this PC. A separate Windows user account for agents would be stronger isolation. It isn't required while owner logins live only on the iPhone.

## GitHub Actions

- `.github/workflows/check.yml` runs on pull requests and on pushes to `main`. It builds and verifies the site with `permissions: contents: read`.
- **No repository secrets.** Nothing in Actions can publish or reach Cloudflare.
- GitHub requires approval before workflows run on pull requests from first-time contributors; keep that default.
- Treat any change to workflows, `package.json`, the lockfile or `scripts/` as security-sensitive during review.
- Only the owner changes `.github/workflows/`, through the GitHub website. Afterwards the fork can't catch up on its own (that also counts as a workflow change), so the owner signs in as the AI account in a private window and clicks **Sync fork → Update branch** on the fork. Agents base new branches on `upstream/main` (the owner's repository).

## Cloudflare

- The owner connects Cloudflare Pages through the Cloudflare GitHub app, with **only this repository** selected.
- Production branch: `main`. Automatic **preview deployments: None** (pull requests from forks never get previews anyway). If previews are needed later, protect them with Cloudflare Access.
- No secrets in Cloudflare build variables.

## Other protections

- Secret scanning push protection and Dependabot alerts: enable both in the repository settings (free on public repositories).
- `.gitignore` excludes `.env`, keys and private folders. `.claude/settings.json` blocks agents from reading secret files.
- The contact form's Web3Forms access key is public by design (it can only send messages to the owner's inbox); no email address appears on the site.
- Contact-form spam check (added 2026-12-14): hCaptcha, required by the Web3Forms dashboard setting **Captcha Protection: hCaptcha**. The page uses Web3Forms' free-plan site key (`50b2fe65-…`, public by design). `site.js` loads `https://js.hcaptcha.com/1/api.js` only on pages with the widget, instead of Web3Forms' `client/script.js` loader, so there is one third party fewer. The CSP allows `https://hcaptcha.com` and `https://*.hcaptcha.com` in `script-src`, `style-src`, `frame-src` and `connect-src` (hCaptcha's documented list); remove them if the captcha is ever turned off. The `botcheck` honeypot stays as a second layer.
- Visitor statistics: Cloudflare Web Analytics (cookieless, no personal data). Its site token in `source/_data/site.js` is public by design. The CSP allows only `https://static.cloudflareinsights.com` (script) and `https://cloudflareinsights.com` (beacon) for it; remove both if analytics is ever turned off. Use the manual snippet, not Cloudflare's automatic injection, so the script stays visible in the repository.
- Commit email: use GitHub's private "noreply" address on both accounts.

## Verification tests (must pass before launch)

Status: **all 15 tests passed on 2026-12-10** (run from this PC as `taco-ai-writer`, with the owner for 9, 10, 13, 14 and 15).

| # | Test | Expected | Result |
|---|---|---|---|
| 1 | AI creates a feature branch in its fork | Allowed | Passed 2026-12-10 (`site/initial-setup`, `test/security-gate`) |
| 2 | AI pushes to that branch | Allowed | Passed 2026-12-10 |
| 3 | AI opens a pull request to the owner's `main` | Allowed | Passed 2026-12-10 (pull requests #2 and #3) |
| 4 | AI pushes directly to the owner's `main` | Rejected (no write access) | Passed 2026-12-10: `git push` refused, "Permission denied" (403); `main` unchanged |
| 5 | AI force-pushes to the owner's `main` | Rejected | Passed 2026-12-10: refused (403) |
| 6 | AI pushes a new branch to the owner's repository | Rejected (no write access) | Passed 2026-12-10: refused (403); the owner's repository still has only `main` |
| 7 | AI approves its own pull request | Rejected (authors can't approve their own) | Passed 2026-12-10: "Can not approve your own pull request" |
| 8 | AI merges an unapproved pull request | Rejected (no write access) | Passed 2026-12-10: merge API answered 404 (no access) |
| 9 | AI merges a pull request the owner approved | Rejected (no write access) | Passed 2026-12-10: after the owner approved #3, merge refused ("does not have the correct permissions to execute MergePullRequest"), including `--admin` |
| 10 | AI adds a commit after the owner reviews | Shows in the PR; the owner must re-review before merging | Passed 2026-12-10 with a limitation, now fixed: the new commit showed in #3, but the owner's earlier approval stayed in place and 0 approvals were required. The owner then set 1 required approval, dismiss stale approvals, and require approval of the most recent push (confirmed through the API) |
| 11 | AI changes rulesets or repository settings | Rejected (no admin access) | Passed 2026-12-10: changing the description, disabling or creating a ruleset, and adding itself as a collaborator all answered 404; nothing changed |
| 12 | AI pushes a change to `.github/workflows/` | Rejected (token has no `workflow` scope) | Passed 2026-12-10: push of a commit containing `check.yml` and `gh repo sync` were both refused for lack of the `workflow` scope |
| 13 | The `check` workflow fails on a broken PR | Merge blocked until it passes | Passed 2026-12-10: #3 (unknown topic, no hero image) failed `check` with "Article check failed"; GitHub showed the merge as blocked; closed without merging |
| 14 | Owner merges a valid PR | Allowed | Passed 2026-12-10: the owner merged #1 and #2; `check` passed on the pull request and on `main` |
| 15 | Cloudflare deploys after the owner's merge | Successful | Passed 2026-12-10: the owner merged #5 and #6; Cloudflare published both automatically (new privacy page, statistics script and updated security headers live on natureslessonbook.com) |

Record the date and outcome of each test here, plus any limitations found.

## Revoking or changing AI access

- Instantly, on the iPhone, signed in as the AI account: Settings → Applications → revoke GitHub CLI. Or sign out on the PC with `gh auth logout`.
- As owner: block the machine account (Settings → Blocked users) to stop its pull requests entirely.
