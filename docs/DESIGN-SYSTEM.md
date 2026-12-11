# Design System

The look and layout rules. Exact colour values and sizes are defined as CSS custom properties at the top of `source/assets/css/site.css`; that code is the source of truth. This document explains the intent.

## Direction

A sophisticated online nature-and-science **magazine**, not a traditional church website. It takes its layout inspiration from editorial science sites (New Atlas was the reference: a clear header, a lead story, a horizontal featured carousel, an image-led list of latest stories, and a comfortable mobile scroll), but has its **own visual identity**. Do not copy another site's branding, logo, fonts, colours or assets.

What we keep from the reference: the image-led cards, the category label above each headline, the excerpt length on mobile, the swipeable carousel, the light/dark toggle, and search in the header.
What we improve: no advert slots anywhere; a compact mobile header; a narrower reading column; one "Latest" heading, not two; excerpts trimmed cleanly with an ellipsis; nothing floats over the text.

## Principles

- Large, well-credited nature photography; consistent 3:2 image crops on cards.
- Clean editorial typography with a strong hierarchy.
- Generous but not excessive whitespace.
- Natural, restrained colour; no heavy gradients or decorative animation.
- Every pixel serves the reader. **No advertising networks, no sponsored blocks, no empty ad spaces.**

## Colour

Light mode: forest green, warm ivory and charcoal, with a muted gold accent.
Dark mode: neutral near-black and greys, matching the dark mode of New Atlas (the owner's choice, 2026-12-10). Green and gold appear only as small accents, so the page never looks green.

| Role | Light mode | Dark mode |
|---|---|---|
| Page background | warm ivory `#faf8f3` | near-black `#121212` |
| Cards and panels | white `#fff`, panel `#f1ede3` | `#1a1a1a`, `#1e1e1e` |
| Text | warm charcoal `#1f2521` | off-white `#e8e8e8` |
| Muted text (dates, captions) | grey-green `#5b655f` | neutral grey `#b0b0b0` |
| Brand (links, labels) | deep forest green `#1f4e3d` | light sage, labels and links only |
| Accent (collection labels) | dark gold `#8a6a2e`, text-safe | light gold, labels only |
| Rules and borders | pale warm grey `#e1dbcf` | dark neutral grey `#2c2c2c` |

The exact values live in `site.css`; this table records the intent. Dark mode is designed separately, not inverted. All text must meet WCAG AA contrast in both modes. Light gold and sage are for rules and ornaments only, never small text.

## Typography

- **Newsreader** (variable, self-hosted): headlines and body text.
- **Inter** (variable, self-hosted): small UI text, such as category labels, dates, buttons and navigation.
- Article body text is about 18–20px with a line height of about 1.6, in a column no wider than about 680px. Photos may run wider than the text.
- Fonts are served from the site itself (no Google Fonts requests), for privacy and speed.

## Layout

**Header.** The wordmark, then the navigation: Wonders of Creation · Lessons from Nature · Topics ▾ · About · Contact. On the right: search, the sun/moon theme toggle, and a Subscribe button. The Topics dropdown lists only topics that have published articles. On mobile, the header is compact and sticky, with a menu button that opens a drawer (navigation plus Subscribe), and search and the theme toggle stay visible.

**Homepage**, in order:
1. Tagline line
2. Lead story: the newest article, large
3. **Featured Discoveries**: a horizontal carousel of articles marked `featured`
4. **Latest Articles**: an image-led list with category, headline, short excerpt, date and reading time
5. Wonders of Creation and Lessons from Nature, side by side
6. Browse by topic
7. Subscribe band
8. Footer

If there are no published articles yet, the homepage shows a welcome message in place of the empty sections.

**Article page.** Category and collection labels, title, introduction, byline row (author · date · reading time), hero image with caption and credit, optional Scripture epigraph, body, optional "Something to think about" box, references, related articles, and a subscribe invitation.

## Components

- **Article card**: three variants (lead, carousel, list). 3:2 image, category label, headline, excerpt clamped to a fixed number of lines with an ellipsis, then meta.
- **Carousel**: native horizontal scroll with snap points, previous/next buttons, and keyboard and touch support. It never advances on its own and never makes the page scroll sideways.
- **Category label**: small uppercase Inter text in the brand colour. **Collection label**: in the accent colour.
- **Scripture blockquote**: serif italic, with the reference set apart; KJV supplied words in italics.
- **Theme toggle**: follows the device setting on the first visit, remembers the reader's choice in `localStorage`, and applies the theme before the page paints (no flash).
- **Search dialog**: Pagefind UI, loaded only when it is opened.

## Accessibility and performance

- Semantic HTML, visible focus styles, full keyboard navigation, and touch targets of at least 44px.
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.
- Responsive, lazy-loaded images in modern formats, and minimal JavaScript (only the theme toggle, menu, carousel buttons and search).
- Test at 375, 390, 430, 768, 1024 and 1440px wide, in both themes. There must be no sideways scrolling at any size.
