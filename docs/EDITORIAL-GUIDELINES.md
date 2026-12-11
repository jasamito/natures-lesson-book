# Editorial Guidelines

These are the standards every article must meet, whether a person or an AI agent writes it. The mission and principles behind them are in [PROJECT-VISION.md](PROJECT-VISION.md); the step-by-step process is in [ARTICLE-WORKFLOW.md](ARTICLE-WORKFLOW.md).

## 1. Voice: wonder without hype

**Our voice is:**
- **Calm and unhurried.** Measured sentences, room to breathe, no urgency.
- **Full of wonder, not sensational.** Let the real numbers and mechanisms carry the awe. Understatement is more powerful than exclamation marks.
- **Intellectually honest.** Report what scientists actually observed, tested and concluded, including limits and open questions. A working biologist should respect our accuracy.
- **Warm, reverent and welcoming.** No insider jargon; a reader new to faith or new to science should feel at home.

**Our voice is not:**
- **Clickbait.** Never "Scientists Are Stunned!" or "This Tiny Bug Proves Everything!"
- **Combative.** We don't argue, mock researchers or fight culture wars.
- **Careless with science.** Never exaggerate, extrapolate beyond the evidence, or attribute theological intent to a paper's authors.
- **Preachy.** No heavy-handed moralising. Let Scripture and creation speak together.

Articles are usually a **5–10 minute read** and should leave the reader with one thing worth remembering, ideally something they will recall the next time they meet that creature or object.

## 2. Scientific integrity

- Prefer **primary, peer-reviewed research** in reputable journals and from credible institutions. Press releases and news stories can point you to a paper but are not sources on their own.
- **Copy citation metadata** (title, authors, journal, volume, issue, pages, year, DOI) from Crossref or the publisher's page. Never type it from memory.
- **Every number** in the article must be traceable to a source logged in the research record. If a source doesn't report a figure, don't estimate it.
- Distinguish **established findings** from hypotheses and speculation. Use the paper's own level of certainty ("suggests" stays "suggests").
- Include at least one honest sentence on **what is still unknown** where it applies.
- Link to the **original research** (DOI or publisher URL) in the article's references.
- **Never fabricate** studies, authors, results, DOIs or quotations.

## 3. Biblical integrity

- Use the **King James Version** unless the owner says otherwise.
- **Verify every quotation verbatim** with the local `egw-library` tool (`bible`). Never quote from memory.
- KJV **supplied words** appear in [brackets] in the tool output; render them in *italics* in the article without changing any word or spelling.
- A **Psalm superscription** (e.g. "To the chief Musician, A Psalm of David.") may be left out of an epigraph without an ellipsis.
- **Paraphrase-by-reference** needs the same discipline as quotation: a paraphrase must not add claims the verse doesn't make.
- Let Scripture supply the spiritual truth; let nature illustrate it. Interpret passages in their context. Never derive new doctrine from animal behaviour or natural processes.
- Be clear about which kind of connection you are making:
  1. **Direct biblical illustration**: Scripture itself uses the image (the vine and the branches).
  2. **Biblical symbolism**: Scripture uses the image as a figure (mounting up with wings as eagles).
  3. **Contemporary spiritual analogy**: our own illustration (metamorphosis and transformation). Present it as such, never as an inspired interpretation.
- Do **not quote Ellen White** on the site, and do not use denominational acronyms or insider terms.

## 4. Keep science and reflection distinct

Readers should always know whether they are reading **what was observed** or **what we reflect on**. Scientific sections report only what the research shows. Reflection sections draw the spiritual lesson. Mark the handoff with a short bridge sentence, for example: *"The researchers make no claim about why. What follows is reflection."*

## 5. Flexible article structure

There is no fixed template. Use what serves the article. Typical components:

- Title and a one- or two-sentence introduction (the `description`)
- Hero image with alt text, caption and credit
- Optional Scripture epigraph
- The discovery: what it is, how it was studied, what was found
- Optional figures, diagrams or short videos
- Reflection: what this reveals about the Creator or which truth it illustrates
- Optional **"Something to think about"** box: one or two open questions for families, friends or personal reflection
- References and further reading (always present when science is cited)

Two approaches are equally valid:
- **A: From nature to Scripture.** Start with a discovery; reflect on the Creator; connect to Scripture where it fits naturally.
- **B: From Scripture to nature.** Start with a passage; find the related object or process; research it; show how it deepens understanding of the passage.

## 6. Images

- Prefer real, properly licensed photography (public domain, CC0, CC BY or CC BY-SA, or your own). Record the source, author and licence in the research record and in `hero.credit`, `creditUrl` and `license`.
- **Label illustrations as illustrations.** AI-generated or drawn images must set `isIllustration: true` and must never be presented as scientific photographs.
- Every image needs meaningful **alt text** describing what it shows.

## 7. AI assistance

AI tools help research and draft articles. Every article therefore ends with an **"About this article"** note (set in the article layout, wording approved by the owner on 2026-12-11) saying so, and saying what a person checks: the cited research, every Bible quotation, and the final approval before publishing. The note appears automatically (`aiAssisted: true` is the default); set `aiAssisted: false` only for an article written without AI. The note is only honest if the checks really happen, so this guideline does not replace sections 2 and 3.

## 8. Corrections

If a published article contains an error, fix it and add a dated **correction note** at the end of the article that says what changed. Never make silent edits to facts. Update `updatedDate` as well.

## 9. Tone checklist before review

- [ ] Every scientific claim matches its source, at the source's level of certainty.
- [ ] Every Scripture quotation is verified verbatim KJV.
- [ ] The line between science and reflection is clear.
- [ ] No hype, no argument, no Ellen White quotations.
- [ ] Images are licensed, credited, and labelled correctly.
- [ ] The reader is left with wonder and one memorable lesson.
