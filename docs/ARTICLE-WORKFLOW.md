# Article Workflow

From idea to published article. The standards each step must meet are in [EDITORIAL-GUIDELINES.md](EDITORIAL-GUIDELINES.md).

## The golden rule

Only the owner's merge into `main` publishes anything. These are **not** approval to publish: a local draft, a draft the owner has seen, a feature branch, a pull request, a preview build.

## Where an article lives at each stage

| Stage | Location | In git? | Visible where |
|---|---|---|---|
| Research record | `../private/research/<slug>/sources.md` | No | Only on this PC |
| Draft | `../private/drafts/<slug>/index.md` (+ images) | No | Local dev server only, labelled "Draft" |
| Ready for review | `source/articles/<slug>/` on a feature branch in the AI fork | Yes (public) | GitHub pull request |
| Published | `source/articles/<slug>/` on `main` | Yes | natureslessonbook.com |

Drafts stay outside the repository on purpose: git cannot see them, so they cannot be committed by accident. For local previews, the dev server copies them into `source/articles/_drafts/`; that copy is gitignored, and production builds ignore it completely (it never exists on GitHub or Cloudflare). Because the repository is public, anything committed (even on a branch) can be read by anyone.

## Steps

1. **Propose.** The agent suggests a topic, which approach (A: nature → Scripture, or B: Scripture → nature), the collection (one: Scripture first → Lessons from Nature, discovery first → Wonders of Creation; see [PROJECT-VISION.md](PROJECT-VISION.md#two-editorial-collections)), the topic category, and candidate sources. The owner picks.
2. **Research.** Create `../private/research/<slug>/sources.md` and record:
   - full citations, with metadata copied from Crossref or the publisher, and DOI or URL;
   - which parts of each source were read (abstract, full text, figures);
   - every figure used in the article and where it appears in the source;
   - the `egw-library` output for every Bible verse quoted;
   - each image's source URL, author, licence and attribution text.
3. **Outline.** Main points, the Scripture connection and what kind of connection it is (direct, symbolic, or contemporary analogy), and the one lesson to remember. The owner may review the outline before drafting.
4. **Draft.** Write `../private/drafts/<slug>/index.md` with the frontmatter from [AGENTS.md](../AGENTS.md#article-frontmatter-summary), and set `draft: true`. Put the images in the same folder.
5. **Local preview.** Run `npm run dev` (or `npm run dev:tailnet` for the iPhone) and send the owner the link to the draft. Revise until the owner approves the preview.
6. **Promote.** After approval, create a branch `article/<slug>` in the AI fork, move the draft folder into `source/articles/<slug>/`, and set `draft: false` and the intended `pubDate`. The research record stays in `../private/`.
7. **Test.** Run `npm test`. It must pass.
8. **Pull request.** Push the branch to the AI fork and open a pull request against the owner's `main`. In the description, give a summary, the list of sources, and a confirmation that every verse was checked with `egw-library`.
9. **Owner review, approval and merge.** The owner reviews the pull request (the GitHub Mobile app works well for this). If changes are needed, the agent pushes new commits to the same branch. **Only the owner merges.** GitHub requires the owner to **approve the latest version** (Review changes → Approve) before the merge button works; any new commit cancels an earlier approval.
10. **Deployment.** Cloudflare builds `main` and publishes it within a few minutes.

## Writing the article body (Markdown)

Plain Markdown, with a few small HTML pieces the site styles for you:

```markdown
## The discovery            ← section headings are ## (the page title is the frontmatter title)

![Describe the photo](./figure-1.jpg)
*Caption text. Photo: Name, licence*     ← an italic line right after an image becomes its caption

<blockquote>
<p>I am the vine, ye <em>are</em> the branches: …</p>   ← KJV supplied words in <em>
<cite>John 15:5</cite>
</blockquote>

<p class="bridge">The researchers make no claim about why. What follows is our reflection.</p>

<aside class="reflect">
<p>One or two questions to carry away.</p>   ← shown under the heading "Something to think about"
</aside>
```

Images placed beside `index.md` are optimised automatically (resized, converted to WebP, lazy-loaded).

## Demo articles

Articles with `demo: true` are layout placeholders. They live only in `../private/drafts/`, contain no researched science, and must never be promoted. The build check fails if one reaches the production output.

## Weekly rhythm (suggested)

- Early in the week: propose and research.
- Midweek: draft and local preview.
- By Thursday: pull request.
- Friday: the owner merges, and the article goes live before the Sabbath.

## Fixing a published article

Use a `fix/<slug>` branch, add a dated correction note to the article (see the guidelines), update `updatedDate`, and open a pull request as usual.
