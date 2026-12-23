---
title: "Choose a colour of your own"
description: "Astro Flightdeck comes in blue or violet. One scale colours the whole site, and you can choose a colour of your own."
publishedAt: 2026-11-25
author: "Alex Morgan"
category: product
cover: "your colour"
icon: "palette"
tags: ["Settings", "Design"]
locale: en
---

Astro Flightdeck comes in two colours: blue, Tailwind CSS's blue scale, and violet, Tailwind CSS's violet scale. Blue is the default. The colour is set in `src/config/theme.config.mjs`:

```js
color: 'blue', // or 'violet'
```

A site has one colour: visitors don't get a switch, and nothing about the colour is kept in their browser.

## What follows the colour

Everything that has a colour on the site:

- the logo badge and the favicon
- the buttons and the links
- the hero and the closing band
- the dashboard in the homepage's hero, the feature pictures and the marked plan
- the covers the theme draws for posts and projects
- the browser's theme colour and the share images

## In dark and light mode

The colour is a scale of eleven shades, 50 to 950, from very light to very dark, in `src/styles/theme.css`. The site picks a shade for each place, so text keeps its contrast in dark and in light mode: white text sits on the darker shades, and coloured text on a dark page uses the lighter ones.

The hero at the top of each page stays near-black in light mode too, with a glow of the site's colour. With `hero: 'daylight'` it's white in light mode instead.

## A colour of your own

To use a colour of your own, change one of the two scales in `src/styles/theme.css`, and its hue in `--rk-hue`. The favicon and the browser's theme colour can't read that file while the site builds, so they take two plain values from `src/config/colors.mjs`: shade 600 and shade 800. Change those two along with the scale.
