# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## Unreleased

### Added

- **The light/dark switch without an animation:** the button switches the mode at once, and nothing fades while the colours change, so the header doesn't flash a colour between the two modes (`ThemeToggle`).
- **The closing card's status panel at work**, as the homepage's uptime card (`src/components/fx/ClosingCta.astro`): as it comes into view its bars rise, each site's last bar (today) glows, and every four seconds a new day slides in on one site while its oldest folds away; the green lights in the pill and the panel pulse as the dashboard's lights do. It pauses off screen and in a hidden tab; under reduced motion nothing moves.
- **A live dashboard in the homepage's hero**, built from the theme's own components (`src/components/saas/AppMock.astro`, its figures in `src/components/saas/app-mock-data.ts`): as it comes into view its figures count up, the visitors line draws itself and the response bars grow. Its chart has dates under it and values beside it, and pointing at it shows the day's or hour's visitors in the Tooltip's bubble, with a guide line and a dot. Its figures come from the date: visitors that rise with a weekly rhythm, response times a few ms apart, uptime at 99.9x%, so the 7-day view is the last week of the 30-day view and each period's totals and changes add up. Every 7.5 seconds it moves on to the next period with a `ToggleGroup` (30 days, 7 days, 24 hours), loading for half a second behind `Skeleton` blocks before the new chart, figures and bars come in; once a visitor picks a period it stays there. Every 3 seconds the next site is checked: a `Spinner` in place of its light, then its new time and the place it was checked from (twelve regions); "Last checked … s ago" counts up and a `Progress` bar fills up to the next check. Today's visitors go up with each check, and once per period the current day (or hour) slides into the chart with a bright dot riding the line's end. Every 12 seconds an `Alert` slides in at the bottom right: the API is slow, its row's `Badge` reads Slow; then it's back up and reads Up. It pauses off screen and in a hidden tab; under reduced motion nothing moves (a chosen period shows at once). It stays a picture for screen readers, and nothing in it takes the keyboard's focus.
- **The feature cards at work** (`src/components/saas/Bento.astro`), each as it comes into view: the 90 days of uptime fill in from left to right, a new day slides in every four seconds with today's bar glowing, and pointing at a bar shows its date and uptime; the Web Vitals' rings draw themselves, their values count up and now and then move a little (LCP 1.8–2.1 s, INP 70–95 ms, CLS 0.01–0.03), each marked Good with a `Badge`; the alert slides in, Investigating with a `Spinner`, the all-clear follows and the alert reads Resolved, then it starts again; the top pages' counts go up and a page that overtakes another moves up; on the status page the API reads Degraded for a few seconds every 20 seconds; the monthly report's `Progress` bar fills while its figures count up, then it's ready to send. One timer for the grid, paused off screen and in a hidden tab; nothing moves under reduced motion.
- **Sign in:** a "Sign in" link beside the header's button, an outline Sign in button in the phone menu, and a sign-in page at `/login/` with an email and password form (`src/views/LoginView.astro`, words under `login` in the four languages). The form posts straight to your app's own sign-in address, `signIn.action` in `src/config/theme.config.mjs`, so the site never sees what's typed; the Content Security Policy's `form-action` allows that address, and the privacy page gets a "Signing in" section that names it. Without an address, as in the demo, the fields are switched off and a note says sign-in isn't connected yet. `signIn.show: false` removes the link and the page.
- **Sign up:** `signUp` in the settings is your app's sign-up page. The "Start free" buttons lead there (the header's and the phone menu's, the homepage hero's first button, the closing bands' first button, the Starter and Team plans and the line under the sign-in form), in the same tab; without an address they lead to Pricing, as before (`src/lib/sign-up.ts`).
- **The sign-in form on the components page:** `SignInForm` (`src/components/patterns/`), in the Patterns group beside the contact form and the newsletter, with its description and example in `component-registry.json` and `.agents/components.md`: 85 components in all.
- **Docs:** Settings has Sign in and Sign up sections, and Forms, Deploying, Languages, Pages and words, Name, links and menu, The header and the bar, the components page and the post "Make Astro Flightdeck yours" describe them.

### Changed

- **Traffic lights on the dashboard's window:** the three buttons at the top left of the homepage's dashboard are red, amber and green, as on a Mac window, in place of faint dots in the site's colour, which read as lights switched off (`src/components/saas/AppMock.astro`). The README's banner shows them.
- **Headings in two steps, one step up:** the large headings (every hero's title, a section's heading, the closing card's), the big figures and the word on the drawn covers are 600, and every other heading and title is 500, so the theme follows one rule; in 1.1.6 most headings were 700 or 600, the figures and the covers' word 700 (`.rk-title-lg` in `src/styles/theme.css`, `RocketHero`, `ProjectCover`). The README's banner shows them.
- **The announcement bar and the header stay in place:** they no longer drop in from above when a page opens, which left an empty band where they would be while they slid in (`src/components/fx/Motion.astro`; the `nav-within` class in `src/layouts/theme-script.js`, used only for that, is gone).
- **The pictures show a MacBook Pro 16 inch:** the README's banner and the customer stories' gallery pictures show the page in Safari on a MacBook Pro 16 inch, seen straight from the front, at the size the MacBook shows it (1728 × 1117). Four old pictures that nothing used any more are gone from `.github/`.
- **The sign-in card in two halves:** on the left a panel in the closing band's look with the logo, the site's line and the closing card's three points; on the right the form, its fields with a mail and a lock icon. On a phone the panel is above the form (`LoginView`, `SignInForm`).
- **A lighter icon on the covers:** the icon on the drawn covers has a line of 1.5 in place of 2 (`ProjectCover`).
- **A post's and a story's text closer together:** 19px with lines 1.4 apart (17px on a phone) in place of 18px at 1.78, 20px between paragraphs and list items in place of 24, and the headings in the text 22px with 50px above and 20px under in place of 30px with 56 and 32 (`.rk-text` in `theme.css`).
- **The homepage's first line in the heading's silver:** "Know your sites are" is set as the rest of the heading, near-white with a trace of the site's colour, in place of a softer grey (`RocketHero`).
- **A free theme under the MIT licence:** Astro Flightdeck is free and its repository public. [LICENSE](LICENSE) is the MIT licence (it was the premium licence for buyers on Polar), `package.json` says `MIT`, and the README says so and no longer asks for read access to a private repository.
- **The header no longer turns grey between the hero and the page:** in light mode the see-through header, its blur and its fade from dark to light mixed the dark hero and the light page into grey, most of all on a phone. It's nearly solid now (96%), changes colour at once, and turns light once the hero's edge is halfway under it (`src/components/site/SiteHeader.astro`).
- **The reading progress bar is off** (`readingProgress: false` in `src/config/theme.config.mjs`): a post no longer shows the bar along the foot of the header. `true` brings it back.
- **The demo deploys through Cloudflare's own builds:** Cloudflare builds and deploys the theme's demo when main changes, so the workflow's `deploy-demo` job is gone and the release waits for `validate` instead. Your copy is unchanged: it never ran that job.
- **The deploy page on Cloudflare:** it gives the Worker's build and deploy commands (`pnpm run build`, `npx wrangler deploy --keep-vars`). The README says the same.

### Fixed

- **Room round the gallery's buttons, and rounded pictures:** on a project's page the capsule with the gallery's buttons has the same room above and below it, 12px on a phone and up to 20px on a large screen, on every device upright and on its side; on a phone and a tablet it touched the picture, and on a phone on its side it overlapped it. Every picture in the gallery, the small ones under it too, has rounded corners (`src/components/site/ProjectCarousel.astro`).
- **The announcement bar drops in with the header:** when a visitor arrives, the bar and the header slide down from above together, as one block, with the same timing as the header had; before, the header slid in under a bar that stood still (`Motion`).
- **Form fields show in dark mode:** they had the card's own background and an edge barely lighter than it; they now have the cards' edge in the site's colour, white in light mode and the other of the two backgrounds in dark mode (`theme.css`, as in Astro Rocket).

## 1.1.6 (25 December 2026)

- **Fourteen more components from Velocity, 84 in all:** ButtonGroup, InputGroup, Combobox, CheckboxGroup, Toggle, Slider and Label (form), AlertDialog and HoverCard (overlay), NavigationMenu and ThemeToggle (a new Navigation group), ScrollArea, AspectRatio and Prose (content and layout), each in `src/components/ui/`, in `component-registry.json` and live on the components page. The combobox's words are under `form` in the four languages. Velocity's `Dialog` is brought up to date for AlertDialog (its new options change nothing for the dialogs already there). The theme toggle's sample has its own anchor (`#theme-toggle-component`), since the header's button is `#theme-toggle`.

## 1.1.5 (24 December 2026)

- **A jump to a heading stops under the header:** clicking a link in a post's table of contents (or opening an address with `#heading`) put the heading at the very top of the window, behind the header. Headings in `.prose` (posts, projects, the docs) now keep 90px above them (`scroll-margin-top`, the end of `src/styles/theme.css`), so they stop just under it, on a desktop and a phone.

## 1.1.4 (24 December 2026)

- **Two more lights on the gallery's panel:** the neutral grey panel behind the gallery's pictures (Studio) is lit from both bottom corners as well as from the top, in white, so it keeps no colour of its own and still sits with pictures of any colour (`src/components/site/ProjectCarousel.astro`).

## 1.1.3 (23 December 2026)

### Added

- **The announcement bar in the site's colour:** as Astro Galaxy's, one even sweep from the brand's 800 into its 600 and a lighter 600 at the right end, with white text, the title underlined and a near-black NEW label, in place of the black strip (`src/components/fx/AnnounceBar.astro`). White keeps 4.5:1 on every part of it: 4.56:1 at its lightest in blue, 4.81:1 in violet.
- **Five stars on each quote:** the three cards under What people say on the homepage have five filled stars above the quote, in the site's colour, read out as "5 out of 5 stars" in the four languages (`src/views/HomeView.astro`). They're drawn only, with no rating data for search engines, as the demo's quotes are made up.

### Changed

- **The reading progress bar along the foot of the header:** on a post the bar now runs along the bottom edge of the sticky header and moves with it, as on Astro Galaxy, in place of the top of the window (`src/components/site/ReadingProgress.astro`).

### Fixed

- **The reading progress bar shows in dark mode:** on a post it was invisible in dark mode, because its dark-mode colour pointed at a variable the theme doesn't have (`--brand-text`). It takes the colour's lighter 400 now (`--brand-400`, `src/components/site/ReadingProgress.astro`).
- **Artalk's comments keep the site's colour:** their accent pointed at the same missing variable, in both modes. It's the colour's 600 on the light page and its 400 in dark mode now (`src/components/site/CommentsArtalk.astro`).

## 1.1.2 (23 December 2026)

### Fixed

- **`pnpm check` passes again:** fontkit, which draws the favicon's letter, now ships its own types, so the `@ts-expect-error` in `src/lib/favicon/svg.ts` that said it had none became an error of its own. It's gone.

### Changed

- **The Vercel adapter is version 12** (`@astrojs/vercel` 12.0.3, was 11.0.22). Built on Node.js 22 or 24 nothing changes. If your host builds on Node.js 26, which the open `engines` range (`>=22.23.4`) allows, Vercel's functions now run on Node.js 26 too; to keep them on 24, set `"engines": { "node": "24.x" }` in `package.json`.

## 1.1.1 (23 December 2026)

### Added

- **Pictures in the demo stories' galleries:** every demo customer story's gallery shows four pictures of the theme's own pages (Home, Pricing, Customers and Docs) on a laptop, so the slider can be seen at work (`src/assets/customers/`). Replace them with pictures of your customers' own work.

### Changed

- **The gallery's panel is a neutral grey:** the panel behind the gallery's pictures was lit in the site's colour, which clashed with pictures of the same colour. It's a neutral grey with a faint white light from the top now, a light grey in light mode, with a fine edge, so it sits with pictures of any colour (`src/components/site/ProjectCarousel.astro`).

## 1.1.0 (23 December 2026)

### Added

- **A floating share bar on a post:** while a post is read, a capsule at the foot of the screen offers the device's own share menu (where there is one), copy the link, X and LinkedIn (`src/components/blog/ShareBar.astro`, words under `shareBar` in the four languages). It shows once the hero has scrolled away and hides once the end of the text has risen above it. It replaces the share buttons beside the way back to the blog (`ShareButtons.astro` is gone). It stores nothing.
- **Violet as a second colour:** `color: 'violet'` in `src/config/theme.config.mjs` gives the whole site Tailwind CSS's violet scale (v4) in place of the blue: the hero's glow, the buttons, the links, the cards' edges, the dashboard picture, the closing band, the covers, the logo, the favicon and the share images. Blue stays the default. Visitors get no colour switch, and nothing is kept in the browser. White keeps at least 4.5:1 on the violet's 600 and 700 (5.9:1 and 7.3:1); every page passes the accessibility checks in violet, in both modes, on a laptop and a phone (`src/styles/theme.css`, `src/config/colors.mjs`).

## 1.0.0 (17 December 2026)

The first release of Astro Flightdeck as a premium theme.

### Fixed

- **The homepage no longer moves sideways on a phone:** the glow behind the dashboard reaches past it on each side, and on a phone it ran past the screen, so the page was wider than the screen (453px on a 390px phone). The hero clips it at the screen's edges now (`src/views/HomeView.astro`); on a laptop it looks as before.
- **Code blocks without empty lines:** `CodeBlock` showed an empty gap above and below every line of code, because the line breaks and indents of its own template were kept inside its `<pre>`. Each line is written on one line now (`src/components/ui/content/CodeBlock/CodeBlock.astro`).
- **No flash between pages:** moving from one page to another, the browser cross-faded the two, and halfway through both showed at half strength over the light page's colour, so in light mode the near-black hero washed out to grey for a moment. The old page now goes at once and the new one shows straight away with its own rise, as on a first visit (the end of `src/styles/theme.css`). The header over a Night hero is also drawn dark from the start (`hero` on `SiteHeader`, which `LandingLayout` passes), so in light mode it no longer shows its light bar for a moment before its script runs.
- **No line above the header:** once the page scrolls, no thin strip of the announcement bar shows above the header any more, in dark or light mode. The bar is often a fraction of a pixel taller than a whole number (40.4px), and its height was rounded down, so the header stuck just below the top of the screen with that fraction of the bar above it. It's rounded up now (`src/components/site/SiteHeader.astro`).

### Changed

- **A new components page:** it shows all 70 components, not 45: the contact form and the newsletter signup, a group of page parts (the header, the footer, the logo, the hero, the page header, the breadcrumbs and the cookie banner) and the page sections, with the page hero, the section and the call-to-action band added. It opens with the theme's hero, with a search by name and links to the groups; on a laptop an index beside the page lists every component and lights up the one in view; each component has a row of its own with Preview and Code tabs (`src/pages/components/[...slug].astro`, `src/components/site/Specimen.astro`, `src/lib/showcase.ts`).
- **New options for the samples:** `headingLevel` on `PageHeader` and `PageHero`, `schema` on `Breadcrumbs` and `preview` on `ConsentBanner`, so these show on a page that has its own heading and structured data. Their defaults are unchanged.
- **The terminal sample types Astro Flightdeck's setup:** `TerminalDemo` replays the commands in the README (clone, install, copy the environment file, start the dev server) in place of Velocity's `create-velocity-astro`.
- **A new picture at the top of the README:** the homepage in dark mode on a laptop (`.github/banner.webp`).
- **A hero on a post and a customer story:** a blog post and a customer story open with the hero every other page has, centred: the breadcrumbs, the category in the pill, the title and the description, then for a post the author with the date and the reading time, for a story the buttons to the site and the code (`entry` and `overlap` on `RocketHero`, `src/layouts/BlogLayout.astro`, `src/views/ProjectView.astro`). A post's cover rises out of the hero's foot.
- **A gallery slider on a customer story:** under the hero, a card holds the story's gallery at its full width with the facts under it. One large picture shows at a time on a panel lit in the site's colour, with the previous and next buttons, a count and a pause button at its foot and a row of small pictures under it; it moves on by itself every five seconds and stands still under reduced motion (`src/components/site/ProjectCarousel.astro`, words under `projectsPage.gallery` in the four languages).
- **A premium theme:** Astro Flightdeck comes with its own licence now ([LICENSE](LICENSE)), the same for every buyer: build as many websites with it as you like, for yourself and for your clients, and change it as much as you like; don't share or sell the theme itself. The parts from others keep their own licences ([THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)). The README, the docs, `site.config.ts`, `package.json` and the footer say so, and link to the theme's page on hansmartens.dev and its repository in hansmartens-themes. The open-source files (contributing, code of conduct, funding, the security policy and the pull request template) are gone.
- **Ready for Cloudflare:** the Cloudflare adapter and Wrangler come with the theme (`wrangler.toml`), and the demo runs at astro-flightdeck.hansmartens.workers.dev.
- **The hero scrolls away with the page:** its words, buttons and the homepage's dashboard picture stay as they are while the page scrolls, without shrinking, sliding back, blurring or fading out (`src/components/site/RocketHero.astro`), on every page.
- **The AI kit, written for your site:** `AGENTS.md`, the rules (now `.agents/rules.md`), the seven skills (now `start-site`, `add-page`, `add-component`, `add-content`, `add-locale`, `connect-forms` and `rebrand`, without the `velocity-` prefix) and the docs page "Working with Claude Code" describe the theme as it is, for building your own site with an AI assistant. Steps and settings that weren't true of the theme are corrected, and neither the rules nor the comments in the code describe an upgrade tool.
- **`/llms.txt`:** a plain-text summary of the site for AI tools, built from `site.config.ts`, the menu, the projects and the posts (`src/pages/llms.txt.ts`).
- **Horizon in every dark hero:** the Night hero (and Daylight in dark mode) has the site's colour coming in at its top edge as a soft wash, without a line along the edge, and small, faint dots below it that fade out towards the foot and the sides, on every page (`.rk-hero__horizon` and `.rk-hero__dots` in `RocketHero.astro`). They take the place of the grid of fine lines and the column of dots; the glow at the hero's foot stays. A Daylight hero in light mode keeps its faint lines.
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
