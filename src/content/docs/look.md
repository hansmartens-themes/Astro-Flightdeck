---
title: Colour, fonts and logo
description: The colour, the typefaces, and the letter logo or your own.
group: Make it yours
order: 2
---

## The colour

The site's colour is blue or violet, Tailwind CSS's blue and violet scales (v4): `color: 'blue'` (the default) or `color: 'violet'` in `src/config/theme.config.mjs`. Visitors get no colour switch, and nothing about the colour is kept in the browser. It runs through the whole site: the buttons, the links, the hero, the dashboard in the homepage's hero, the cards' edges, the closing band, the post covers, the logo and the favicon.

The colour is a scale, `--brand-50` to `--brand-950`, in `src/styles/theme.css`, under `[data-color="blue"]` and `[data-color="violet"]`, with its hue in `--rk-hue`. To use a colour of your own, change one of the scales and its hue there. `src/config/colors.mjs` holds the 600 and 800 shades as hex, for what can't read CSS: the browser's toolbar colour, the share images and the favicon. Change them together with the scale.

Grey text keeps at least 4.5:1 on the sections and the cards in both modes. Measure the contrast after changing a scale.

The announcement bar, the hero (unless `hero` is `'daylight'`), the call to action before the footer and the footer stay dark in light mode too. The footer has dark mode's dark grey, with a hint of the site's colour, and its light text, so it's the same in both modes (`src/components/site/SiteFooter.astro`).

## The fonts

Astro Flightdeck uses [Geist](https://vercel.com/font) for text and headings and Geist Mono for code, served from the site itself. They're registered in `fonts` in `astro.config.mjs`, and `src/styles/themes/midnight.css`, the theme `src/styles/theme.css` loads, maps them (`--theme-font-sans`, `--theme-font-display`, `--theme-font-mono`).

Headings come in two weights: 600 for the large ones (every hero's title, a section's heading, the closing card's, the big figures and the word on the drawn covers, `.rk-title-lg` and `.fx-cover__label`), and 500 for every other title (the cards', the headings in a post or a customer story, the forms'). Bold words in the text are 600. A post's and a story's text is 19px with lines 1.4 apart (17px on a phone), 20px between paragraphs and list items, and its headings 22px with 50px above and 20px under (`.rk-text` in `src/styles/theme.css`).

For another font: install its `@fontsource-variable` package, register it in `astro.config.mjs`, and point the theme variable at it. Don't `@import` font CSS. The share images use Geist too, from `@fontsource/geist` (`integrations/og-images.mjs`), and the favicon's letter is drawn from a Geist subset in `src/lib/favicon/font-data.ts`; change those with the font.

## The logo

With `letter: true` under `branding.logo` in `site.config.ts`, the logo is the first letter of your `name` in a badge in the site's colour, and the build writes the favicon with the same letter and colour. While `name` is still the theme's own, "Astro Flightdeck", the badge and the favicon show Lucide's gauge instead (`src/config/brand-mark.mjs`); put in your own name and they show its first letter.

For your own logo, set `letter` to `false` and put your files in `src/assets/branding/`:

| File | Where |
|------|-------|
| `logo-full.svg` | Your logo with your name, on light backgrounds |
| `logo-full-dark.svg` | The same, on dark backgrounds |
| `logomark.svg`, `logomark-dark.svg` | The mark alone; the share images use it |

Your own favicon goes in `public/favicon.svg`; with `letter: false` the build leaves it alone.
