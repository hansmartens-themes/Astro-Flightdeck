---
title: The page, the cards and the animations
description: The calm page, the hero, the buttons, the cards and the animations.
group: The theme
order: 1
---

## A calm page

Behind the page is its own plain background, set by `src/components/fx/LightField.astro`. Nothing moves or glows behind it: the moving light, its still glow and the dot pattern are gone, so the page is calm. The rhythm comes from the sections, which take turns on two backgrounds (the zebra): a `default` section is the page's own background, a `secondary` one the second background, `--rk-alt` in `src/styles/theme.css`, a quiet solid shade with a hint of the site's colour, in both modes.

Every page opens with the same hero (`ground="gradient"`, the default on `RocketHero`), a blog post and a customer story included, in one of two looks, `hero` in the settings. Night, the default, is near-black in both modes, with one soft glow of the site's colour rising from its foot and Horizon at its top: the site's colour coming in at the hero's top edge as a soft wash, without a line along the edge, and small, faint dots below it that fade out towards the foot and the sides, on every page, the homepage too. On the homepage a glow of its own sits behind the dashboard picture (`src/components/saas/AppMock.astro`), under the buttons, so the picture rises out of it, and the dots stop above it. Daylight (`hero: 'daylight'`) is white in light mode, with a paler glow, faint dark lines (`grid={false}` on `RocketHero` removes them), dark words, and the button in the site's 600 with white text; in dark mode it's Night. `gradient` on its own fades into black instead. `ground="band"` gives the hero the closing band's look, and `ground="light"` a near-black ground with a soft band of the site's colour across it. Its heading can end in a highlighted line (`highlight` on `RocketHero`), as the homepage's does: the last line sits on a block of the site's 600 with white words (5.3:1), and the line before it is a softer grey.

A post's and a customer story's hero (`entry` on `RocketHero`) has the breadcrumbs above the pill, the category in the pill, the title and the description, centred; see [Posts](/docs/posts/) and [Customer stories](/docs/projects/).

The hero stays still as the page scrolls: it doesn't shrink, blur or fade, but scrolls away with the page.

## No lines between the parts

There are no lines between the parts of a page. The hero, the sections, the closing band and the footer each have their own background, and the change of background marks the border. The divider above the footer's copyright stays.

In dark mode the page's own background, the darker half of the zebra, is a dark grey with a hint of the site's colour rather than near-black, so the page doesn't feel heavy; the second background and the cards stay a step lighter.

## The buttons

A page has two kinds of button. The primary one is solid: on a light page in the site's 600, wherever the ground is dark (the hero, the header, the closing band and every primary button in dark mode) the hero's soft silver (a light grey with a trace of the site's colour), flat, with a thin edge and dark text. The hero's heading and the announcement bar's tag are the same silver, so the light parts of the hero match. The secondary one is an outline on a transparent ground. Both have a 1px border (the primary's is transparent), so a pair is exactly the same size. Outline buttons on the page have an edge in the site's colour in both modes, and in light mode their text too; wherever the ground is dark (the hero, the closing band, dark mode) their text is the hero's silver, and in the hero and the closing band their edge is light. A Daylight hero in light mode is a light page: there the primary is the site's 600 and the outline has the page's edge and text.

## The cards

Cards and tiles (elements with `data-spot`) have an edge in the site's colour, so they stand out from both backgrounds. Their background is always the other of the two backgrounds from what's behind them, in both modes: the second background on the page's own background, the page's own background in a section on the second one, and the other way round again for a card inside a card. The "On this page" box follows it too. Grey text on them keeps at least 4.8:1. `src/components/fx/Spotlight.astro` adds a soft light that follows the pointer across them.

A post's card ends in "Read the post" and a customer story's card in "Read the story", with an arrow that moves a little on hover. The whole card is one link.

The covers the theme draws for posts and customer stories (`src/components/fx/ProjectCover.astro`) are the site's colour, or a post's category's, from top to foot (a step under the 600 into the 950), with four corner marks, the word and the icon, the same in light and dark mode. On the cards they have no grid; a post's own page, and a story's page without a gallery or picture, show the cover with a grid of fine lines.

## The animations

The animations are in `src/components/fx/Motion.astro`:

- when a page loads, the hero's parts (the breadcrumbs on a post or a story, the pill, the heading, the line, the buttons and a post's author) slide up one after another, and a post's cover rises with them;
- the announcement bar and the header stay in place: they're there from the first moment, so the page never opens with an empty band where they will be;
- below the hero, every piece of a page rises into view as it's scrolled to, once: each heading, paragraph, list and picture of a post or a story, each card and tile, each link and line. Pieces that come into view together, such as cards side by side, follow one another 100ms apart. What's already on the top three-quarters of the first screen fades in and rises just after the hero, one piece after another.

In your own markup:

| Attribute | What it does |
|-----------|--------------|
| `data-reveal` | Rises into view. `left`, `right`, `down` or `scale` set the direction. |
| `data-reveal-delay="1"` to `"4"` | Comes in 100ms to 400ms later, for tiles in a row |
| `data-reveal-children` | Its children come in one after another |
| `data-no-reveal` | Never hidden or moved |

Rows of tags, in the blog's and the customers page's heroes, on the search page and under a post, stay still. Under reduced motion nothing is hidden or moved, and a jump to an anchor shows the section at once. `motion: false` in the settings turns the animations off.

## Moving between pages

Moving from one page of the site to another, the old page goes at once and the new one shows straight away, with its own rise, as on a first visit: there's no cross-fade (the `::view-transition-*` rules at the end of `src/styles/theme.css`). The browser's view transition stays on, so the old page stays on screen until the new one is ready. Over a Night hero the header is drawn dark from the start, so in light mode it never shows light for a moment as a page opens.
