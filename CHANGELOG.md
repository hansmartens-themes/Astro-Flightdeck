# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## 1.0.0 (17 December 2026)

The first release of Astro Flightdeck as a premium theme.

### Fixed

- **No line above the header:** once the page scrolls, no thin strip of the announcement bar shows above the header any more, in dark or light mode. The bar is often a fraction of a pixel taller than a whole number (40.4px), and its height was rounded down, so the header stuck just below the top of the screen with that fraction of the bar above it. It's rounded up now (`src/components/site/SiteHeader.astro`).

### Changed

- **A premium theme:** Astro Flightdeck comes with its own licence now ([LICENSE](LICENSE)), the same for every buyer: build as many websites with it as you like, for yourself and for your clients, and change it as much as you like; don't share or sell the theme itself. The parts from others keep their own licences ([THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)). The README, the docs, `site.config.ts`, `package.json` and the footer say so, and link to the theme's page on hansmartens.dev and its repository in hansmartens-themes. The open-source files (contributing, code of conduct, funding, the security policy and the pull request template) are gone.
- **Ready for Cloudflare:** the Cloudflare adapter and Wrangler come with the theme (`wrangler.toml`), and the demo runs at astro-flightdeck.hansmartens.workers.dev.
- **The AI kit, written for your site:** `AGENTS.md`, the rules (now `.agents/rules.md`), the seven skills (now `start-site`, `add-page`, `add-component`, `add-content`, `add-locale`, `connect-forms` and `rebrand`, without the `velocity-` prefix) and the docs page "Working with Claude Code" describe the theme as it is, for building your own site with an AI assistant. Steps and settings that weren't true of the theme are corrected, and neither the rules nor the comments in the code describe an upgrade tool.
- **`/llms.txt`:** a plain-text summary of the site for AI tools, built from `site.config.ts`, the menu, the projects and the posts (`src/pages/llms.txt.ts`).
- **Horizon in every dark hero:** the Night hero (and Daylight in dark mode) has the site's colour coming in at its top edge: a thin bright line with a soft wash under it, and small, faint dots below it that fade out towards the foot and the sides, on every page (`.rk-hero__horizon` and `.rk-hero__dots` in `RocketHero.astro`). They take the place of the grid of fine lines and the column of dots; the glow at the hero's foot stays. A Daylight hero in light mode keeps its faint lines.
- **Notes for your site, not for the theme's making:** `AGENTS.md`, the README and the comments in the code describe the theme as it is, without the notes on how its design was chosen. Nothing in the site changes.
- **Cards on the first screen fade in and rise as in Astro Rocket 2.7:** on a phone a card at the foot of the first screen was drawn in place, then pulled down and risen, so it seemed to come up from deeper. The parts below the hero are now hidden from the first paint, only the top three-quarters of the screen count as the first screen, and what's there fades in and rises 250ms after load, 80ms apart.
- **Share buttons under a post, as in Velocity:** the floating share bar is gone (`ShareBar.astro` and its words in the four languages). Under the text, beside the way back to the blog, are Velocity's own share buttons again (`ShareButtons.astro`): X, LinkedIn and copy the link.

### Removed

- **One colour, blue:** Astro Flightdeck keeps only its blue. Purple is gone, with its scale in `theme.css`, its shades in `colors.mjs` and the colour switch in the footer (`colorSwitch` and `src/components/site/ColorSwitch.astro`), its words in the four languages and the privacy pages' sentence about the browser keeping the chosen colour. Nothing about the colour is kept in the browser now; a colour a visitor chose before is ignored. To use another colour, change the blue scale and `--rk-hue` in `theme.css`, and the two values in `colors.mjs`.
- **Emerald:** the theme has two colours now, blue and purple. `color: 'emerald'` is gone, with its scale in `theme.css`, its shades in `colors.mjs`, its dot in the colour switch and its name in the four languages. A visitor who had chosen emerald gets the site's own colour. The green covers of engineering posts are a post tone of their own and stay.

### Added

- **Two heroes, `hero` in the settings:** Night (`'night'`, the default) is near-black in both modes, with one soft glow of the site's colour rising from its foot; on the homepage the glow rises behind the dashboard, so the picture comes out of it. Daylight (`'daylight'`) is white in light mode, with a paler glow, faint dark lines, dark words and the button in the site's 600 with white text, and Night in dark mode.

### Changed

- **A fixed header:** the floating capsule is now a bar the full width of the page, with its contents in the page's width, a see-through background, a blur and a fine line under it, from the top of the page. It sticks once the announcement bar has scrolled away, as before. The hero's pill and heading sit 12px higher.
- **The announcement bar is black**, the same as the foot of the Night hero, instead of a gradient in the site's colour.
- **Purple in place of violet:** blue stays the default (`color: 'blue'`), and the other colour is now Tailwind CSS's purple scale (v4), warmer and redder than a violet. Violet is gone, with its scale in `theme.css`, its shades in `colors.mjs`, its dot in the colour switch and its name in the four languages. A visitor who had chosen violet gets the site's own colour. White text keeps 5.5:1 on purple's 600 (the buttons) and 7.1:1 on its 700.
- **Labels and outline buttons keep their contrast in light mode:** the small labels above the headings have their words in the brand's 700 instead of the 600, which kept only 4.2:1 to 4.3:1 on their pale pill, and the outline buttons in Velocity's dark band on the components page keep the band's own light text instead of the page's dark one.
- **A card moves as one, also on the first screen:** a list inside a card, such as a plan's features, no longer rises in line by line when the card is already on the screen as the page opens (the Starter plan on the Pricing page, on a phone). Each card rises in as one block, one after another.
- **One flat silver for buttons on every dark ground:** the hero's button, the header's, the announcement bar's tag, the closing band's button and every primary button in dark mode are now the same flat soft silver, with a thin edge and dark text (16.3:1), a step lighter on hover. The soft gradient is gone, and the closing band's button is no longer white. The outline buttons beside them have their text and icon in the same silver instead of white.
- **The demo shows the colour switch:** two dots in the footer, blue and purple, so a visitor can see the theme in each colour. The browser keeps the choice for the next page, and the privacy page says so. `colorSwitch: false` in `src/config/theme.config.mjs` takes the dots away and keeps the one colour in `color`.
- **No jump arriving on a post or a customer story in Safari:** moving from another page, the old page used to fade out over the new page's picture and title while they rose, and the story cards' covers stayed on top of the picture for a moment; Safari showed it as a jump. Arriving on a post or a story, the old page now goes at once and the page's own rise plays on its own, as on a first visit.
- **The homepage's heading is highlighted**, after deployvelocity.com: the last line, "up, fast and found", on a block of the site's 600 with white words (5.3:1 in blue, 5.5:1 in purple), and the line before it a softer grey. The heading's lines are balanced, so no word stands alone on a phone.
- **On an upright phone the header has no search icon**, so it has room to breathe: the phone menu opens with its search field instead. Held sideways, and on larger screens, the icon stays.

---

## 1.0.0

The first version of Astro Flightdeck, a theme for a software product, made from Astro Rocket 3.0.

### Added

- **A product homepage:** a hero with a dashboard drawn in HTML and CSS (`AppMock`), a row of customer names, the features as a bento grid of six cards, each with a small picture (`Bento`), a section about alerts, three steps, figures that count up, the plans (`Plans`), quotes, questions (`Faq`) and a closing band.
- **A pricing page** at `/pricing/`: the plans with a Monthly / Yearly switch, a table of what each plan includes, the questions and a closing band.
- **Questions with structured data:** `Faq` adds `FAQPage` for search engines.
- **Blue as the default colour,** Tailwind CSS's blue scale (v4). Violet and Emerald stay as the other two.
- **A gauge as the theme's mark:** the logo badge and the favicon show Lucide's gauge while the site is called Astro Flightdeck, and the first letter of your own name once you change it.
- **The demo's words in four languages:** English, Spanish, French and Dutch.

### Changed from Astro Rocket

- The header's menu is Features, Pricing, Docs, Customers and Blog, with a "Start free" button; About and Contact are in the footer and the phone menu.
- The footer's columns are Product and More.
- Projects are customer stories at `/customers/` (Clientes, Clients, Klanten): six example stories in three categories, Agency, Online shop and Software, each with Before, What changed and The result. Astro Rocket's demo projects and their screenshots are gone.
- The demo posts describe Astro Flightdeck.
- About tells the product's story: its figures, the rules it holds to and a timeline. Contact asks for a question about the plans or a trial.
- The call to action before the footer is an inset card with the grid, a light rim, three short points and a status panel of the demo's sites with their uptime; it says "Your first site is free", with buttons to Pricing and Contact.
- Geist for text and headings and Geist Mono for code, in place of Astro Rocket's Manrope, Outfit and JetBrains Mono; the share images and the favicon's letter use Geist too.
- The homepage's hero has the grid of fine lines too, like every other page.
- The docs describe Astro Flightdeck.
- A post's share bar is a rail beside the text from 1280px wide; on smaller screens it appears once the post's title and author have scrolled away, so it never covers them.
- Post titles, the blog's closing band and the 404 page's buttons are in sentence case.

### Removed

- Astro Rocket's freelancer homepage (`PortfolioHomeView`) and the Services page.
- Astro Rocket 2.7's old addresses in `src/config/redirects.mjs`.
