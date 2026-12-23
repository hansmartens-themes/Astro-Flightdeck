---
name: rebrand
description: Rebrand this site with a new brand colour, hero look, fonts, logo, favicon, site name and share-image colour. Use when asked to change the brand, colours, typography, logo or site name, or to make the site match a style guide. To make the whole site the user's own, use start-site.
---

# Rebrand the site

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

In this theme the site's colour is the brand scale in `src/styles/theme.css`, the rest of the colours and the fonts' tokens are in Velocity's `src/styles/themes/midnight.css`, which `theme.css` imports, the fonts are registered in `astro.config.mjs`, and the logo, name and details are in `src/config/site.config.ts`, `src/assets/branding/` and `public/favicon.svg`. Edit these files directly.

## 1. The theme's look

- **The hero:** `hero` in `src/config/theme.config.mjs`: `'night'` (the default), near-black in both modes with a glow of the site's colour, or `'daylight'`, white in light mode and Night in dark mode (`AGENTS.md` → Pages).
- **Default light or dark:** set `defaultTheme: 'light'`, `'dark'` or `'system'` in `src/config/site.config.ts`. `src/layouts/theme-script.js` applies it before the page is drawn; the setting is all it needs.
- Visitors get no colour switch, and no colour is kept in the browser.

## 2. Set the brand colour

`color` in `theme.config.mjs` is `'blue'` (the default) or `'violet'`: Tailwind CSS's blue and violet scales (v4). Each scale is set step by step in `src/styles/theme.css`, under `:root, [data-color="blue"]` and `[data-color="violet"]`, and every shade of the site's colour comes from the chosen one:

| Token | What it is |
|-------|------------|
| `--brand-50` to `--brand-950` | The scale. The 600 is the buttons on a light page and the homepage heading's highlight block, with white text; the 700 their hover and the outline buttons' text in light mode; the 300 the cards' edges in light mode and the Daylight hero's glow; the 500 to 950 the hero's glow, the covers and the closing band. |
| `--rk-hue` | The colour's hue, for the places that mix their own tint of it: the zebra's second background (`--rk-alt`), the dark backgrounds, the hero's silver and the covers. |

To switch between the two, set `color`. To use a colour of your own, replace the values of one scale with the new colour's scale in OKLCH (a Tailwind CSS v4 scale, or one built at the same lightness steps), and set its `--rk-hue` to its hue. Then put its 600 and 800 as hex in `src/config/colors.mjs` (`colorHex.blue` or `colorHex.violet`): the favicon, the browser's `theme-color` and the share images read them.

- The names `blue` and `violet` stay in `theme.config.mjs`, the `[data-color]` selectors and `colors.mjs` whatever the colour is. To rename one, change all three, and the type of `color` at the top of `theme.config.mjs`.
- Measure again, for at least 4.5:1: white on the 600 and the 700, the 700 on the light page and on `--rk-alt`, and the hero's words over the new glow in both hero looks (`AGENTS.md` names the numbers to keep).
- Yellow and lime hues (about 85 to 130) look much lighter at the same OKLCH lightness; white text on them rarely reaches 4.5:1.
- The cover tones `magenta` and `emerald` (`src/lib/post-tone.ts`) are fixed colours for the engineering and writing posts; the cover tone `violet` is always the site's colour, whether that's blue or violet.
- Any other token can be overridden in `theme.css` after the import, such as `--theme-radius-md` or `--theme-heading-weight`. Put light-mode values in `:root` and dark-mode values in `.dark`.

## 3. Change the fonts

The theme's fonts are Geist for the text and headings and Geist Mono for code and small labels, registered in `fonts` in `astro.config.mjs` with the `fontsourceVariable()` helper, which self-hosts an installed `@fontsource-variable/*` package, as `--font-geist` and `--font-geist-mono`. `BaseLayout` renders every registered family and preloads the first, so the body font goes first. `midnight.css` points `--theme-font-sans`, `--theme-font-display` and `--theme-font-mono` at them.

To use another face:

1. Install the package: `pnpm add @fontsource-variable/inter`. The helper only reads variable packages.
2. Register it, copying the weight range from `font-weight` in the package's `index.css`:

   ```js
   fontsourceVariable({ name: 'Inter', pkg: 'inter', cssVariable: '--font-inter', weight: '100 900', fallbacks: ['sans-serif'] }),
   ```

3. Point the font tokens at it in `src/styles/theme.css`:

   ```css
   :root {
     --theme-font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
     --theme-font-display: var(--font-inter), var(--theme-font-sans);
   }
   ```

4. Remove the family you stopped using from `fonts` and uninstall its package, once no token names it. Restart the dev server: the config is read once.

The share images are drawn in Geist when the site builds, from the static `@fontsource/geist` package (WOFF, which they need; `integrations/og-images.mjs`), and the favicon's letter from a subset of Geist embedded in `src/lib/favicon/font-data.ts`. They stay in Geist unless you change those files too.

Don't `@import` font CSS or add `<link>` tags for font services. CSP only allows styles from the site itself, and the preload depends on the Fonts API.

## 4. Replace the logo and favicon

With `branding.logo.letter: true` in `site.config.ts` (the demo), the logo is the first letter of `name` in a badge in the site's colour, and the build writes `favicon.svg` with the same letter; while `name` is still "Astro Flightdeck" they show a gauge instead (`src/config/brand-mark.mjs`). For a logo of your own, set `letter: false` and replace the files in `src/assets/branding/`, keeping their names:

| File | Used for |
|------|----------|
| `logomark.svg` | Icon on light backgrounds |
| `logomark-dark.svg` | Icon on dark backgrounds, and the logo on generated share images |
| `logo-full.svg`, `logo-full-dark.svg` | Full logo (`<Logo variant="full" />`) |

- The SVGs are rendered inline, so they can use `currentColor` and `var(--logo-accent, #hex)` to follow the theme.
- Keep a `viewBox`, because share images read it for the aspect ratio.
- Use presentation attributes such as `fill="…"`. Remove `<style>` blocks, `<script>` and event attributes, because CSP blocks them in inline markup. Design-tool exports often contain them.
- Share images draw the logo on a near-black card. `currentColor` becomes white and `--logo-accent` becomes the theme colour, so make sure `logomark-dark.svg` reads well on black.

Replace `public/favicon.svg` (the path is set in `branding.favicon.svg`) and set `branding.logo.alt` to the brand name.

## 5. Update the site details

In `src/config/site.config.ts`:

- `name`: page titles, the web manifest, structured data, and the title of the home page's share image.
- `description`, `author`, `email`, `phone`, `address`, `socialLinks`, `twitter`: replace the demo values, or remove the optional ones.
- `branding.colors.themeColor` (hex): the browser toolbar colour, the manifest, and the accent on every generated share image. It reads the 600 from `src/config/colors.mjs`, so it follows step 2.
- `branding.colors.backgroundColor` (hex): the PWA splash screen.

Then search for what's left of the demo's name: `grep -rni flightdeck src/config src/i18n/translations src/components/site`. The footer's credit to the theme stays. The header's GitHub icon comes from `socialLinks`, and its "Start free" button is `headerConfig.cta` in `src/config/nav.config.ts`. Ask the user before deleting the demo's blog posts in `src/content/blog/` or customer stories in `src/content/projects/`; the `start-site` skill replaces them.

## 6. Use semantic classes

When restyling pages or components, use semantic classes such as `bg-background`, `text-foreground-muted`, `border-border` and `bg-brand-600`. Never use raw colours such as `bg-orange-500`, `#f94c10` or `text-[oklch(…)]`, because they ignore the theme and dark mode. If the design needs a role the theme doesn't have, define a token for it in `src/styles/theme.css` rather than hardcoding the value.

## 7. Check your work

1. Run `pnpm validate`. It ends with `check:agent`, which scans the source and build output for raw translation keys, CSP problems, broken internal links, placeholders and more, and prints the file, the rule and the fix for each. Fix everything it reports.
2. Run `pnpm build && pnpm test:e2e`. Axe fails on colours with too little contrast, and the suite fails on any CSP violation. If Playwright has no browser, run `npx playwright install chromium`.
3. Axe runs in light mode. Start the dev server, toggle dark mode and check the colour, the logo and the fonts there too, with both hero looks.
4. Open a generated share image from the build, such as `og/index.png` in the client output folder, and check the logo and colour.
