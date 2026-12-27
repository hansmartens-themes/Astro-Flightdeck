<p align="center"><img src=".github/banner.webp" alt="Astro Flightdeck: a premium Astro theme for a software product. Its homepage in dark mode on a laptop, with a dashboard in its near-black Night hero." width="100%"></p>

# Astro Flightdeck

A premium Astro 7 theme: a ready-made website for a software product (SaaS). It has a homepage with a dashboard in its hero, a pricing page with a Monthly / Yearly switch and a table of plans, docs, customer stories, a blog, About, Contact, a sign-in page and a privacy page. It comes in blue and in one of four languages. Put your product's name in place of "Astro Flightdeck" and change the text.

**Demo:** [astro-flightdeck.hansmartens.workers.dev](https://astro-flightdeck.hansmartens.workers.dev). **About the theme:** [hansmartens.dev/themes/astro-flightdeck](https://hansmartens.dev/themes/astro-flightdeck/). The demo's product, Flightdeck, is made up, and so are its companies, people, quotes, prices and figures.

## What's in it

- **A homepage for a product:** a hero with a dashboard that works like the app, built from the theme's own components (period tabs that load behind skeletons, sites checked one by one with a spinner, alerts that slide in, a chart with a tooltip), a row of customer names, the features as a bento grid of six cards, each with a small picture at work (uptime, Web Vitals, an alert, top pages, a status page, a monthly report), a split section about alerts, three steps, figures that count up, the plans, quotes, questions and a closing band.
- **Pricing:** three plans with the middle one marked, a Monthly / Yearly switch, a table of what each plan includes, the questions and a closing band. Prices and features are in the translations file.
- **Questions with structured data:** the FAQ on the homepage and the pricing page sends its questions to search engines as `FAQPage`.
- **Two colours:** blue or violet, Tailwind CSS's blue and violet scales, one per site (`color` in the settings). It colours the whole site: the hero, the dashboard, the buttons, the cards' edges, the covers, the favicon and the share images.
- **Light and dark mode,** the same layout in both, with a button in the header.
- **Two heroes:** Night, the default, near-black in both modes with a soft glow of the site's colour rising behind the dashboard, or Daylight, white in light mode. The homepage's heading ends in a line highlighted in the site's colour, with white words.
- **A calm page:** no moving light or patterns behind it. The sections take turns on two quiet backgrounds, and cards have an edge in the site's colour. The footer is dark in both modes.
- **A fixed header:** a see-through bar with a blur, below a black announcement bar, with no line under either. The menu is Features, Pricing, Docs, Customers and Blog, with a "Sign in" link and a "Start free" button.
- **Sign in and sign up:** a sign-in page at `/login/` with an email and password form that posts straight to your app's own sign-in address (`signIn.action`), so the site never sees what's typed; until you set one, the form sends nothing. The "Start free" buttons lead to your app's sign-up page (`signUp`), or to Pricing without one.
- **Docs** at `/docs/`: one Markdown file per page, in groups.
- **Blog:** tags, pages of twelve posts, covers the theme draws from a word and an icon, a table of contents beside each post, a reading bar, share buttons, related posts, comments from Giscus or Artalk, an RSS feed and a newsletter signup under each post.
- **Customer stories** at `/customers/`: six example stories, each with Before, What changed and The result, a quote and the plan's features it uses. A story can have a gallery of pictures and videos.
- **Search** with Pagefind, with filters for posts, customer stories and pages.
- **Forms:** a contact form and a newsletter with double opt-in, both through Resend, with a limit of five submissions a minute per IP address.
- **Animations:** the hero's parts slide up one after another, and sections and cards rise into view as they're scrolled to. Under reduced motion everything shows at once.
- **Four languages:** English, Spanish, French and Dutch, every word of the theme included.
- **85 components:** Velocity's 84 and the theme's sign-in form, listed in `component-registry.json` and shown live on the components page.
- **Geist and Geist Mono** by Vercel, served from the site itself.
- From Velocity: Astro 7, Tailwind CSS 4, TypeScript, a strict Content Security Policy, share images made at build time, structured data and a sitemap.

## Getting started

You need Node.js 22.23.4 or later, pnpm 10 and read access to the theme's repository on GitHub, which comes with your purchase.

```bash
git clone https://github.com/hansmartens-themes/Astro-Flightdeck.git my-site
cd my-site
pnpm install
cp .env.example .env
pnpm dev
```

The site runs at http://localhost:4321. Set `SITE_URL` in `.env` and on your host to your site's address: the canonical links, the sitemap, the share images and the newsletter's confirmation link use it.

## Make it yours

1. **Your product's name and details:** `name`, `description`, `email` and `socialLinks` in `src/config/site.config.ts`. The name is the logo and the favicon's letter. The GitHub link in `socialLinks` is the GitHub icon in the header.
2. **Your colour:** `color` in `src/config/theme.config.mjs`.
3. **Your words:** every word on the pages is in `src/i18n/translations/<language>.ts`, grouped by page: `home` for the homepage, `plans` for the plans and prices, `pricingPage`, `about`, `contact` and so on.
4. **Your posts:** replace the demo's files in `src/content/blog/en/`.
5. **Your own logo,** if you have one: set `letter` to `false` under `branding.logo` in `site.config.ts`, put `logo-full.svg` and `logo-full-dark.svg` in `src/assets/branding/`, and your icon in `public/favicon.svg`.

The demo post "Make Astro Flightdeck yours" goes through the same steps.

## Settings

The theme's switches are in `src/config/theme.config.mjs`. Each one is explained in the file.

| Setting | What it does |
|---|---|
| `language` | The site's language: `'en'`, `'es'`, `'fr'` or `'nl'` |
| `color` | The site's colour: `'blue'` (the default) or `'violet'` |
| `signIn` | `show: false` removes the Sign in link and the `/login/` page; `action` is your app's sign-in address, where the form posts (`''` in the demo: the form sends nothing) |
| `signUp` | Your app's sign-up page, where the "Start free" buttons lead; `''` leads them to Pricing |
| `projects` | `false` removes the customer stories at `/customers/` and their menu item |
| `docs` | `false` removes the docs at `/docs/` and the links to them |
| `motion` | `false` turns the animations off |
| `newsletter` | `false` removes the newsletter signup under each blog post |
| `readingProgress` | `true` shows the reading bar on blog posts (off in the demo) |
| `backToTop` | `false` removes the back-to-top button with its progress ring |
| `comments` | Comments under posts: `enabled`, `provider` (`'giscus'` or `'artalk'`) and its settings. A post with `comments: false` has none |
| `showcase` | `false` leaves the components page out of the built site; `pnpm dev` still shows it |
| `announcement` | The bar above the header: `show`, `mobile` (`false` hides it on a phone), `closable` (`false` leaves out the close button), an `id`, and its `items`, each with a link and the key of its words in the translations |

The rest is where Velocity puts it:

- **The menu, the routes and the header button:** `src/config/nav.config.ts`.
- **The footer:** `src/components/site/SiteFooter.astro`.
- **Light or dark on a first visit:** `defaultTheme` in `site.config.ts`: `'dark'` (the demo), `'light'` or `'system'`.
- **The colour scales:** `src/styles/theme.css`.

## Content

**Posts** are `.md` or `.mdx` files in `src/content/blog/<language>/`; the file name is the address. Besides Velocity's fields (`title`, `description`, `publishedAt`, `author`, `tags`, `image`, `featured`, `draft`), a post takes `category`, `cover` (the word on the drawn cover), `icon` (a [Lucide](https://lucide.dev/icons) name or a brand mark such as `brand-astro`) and `comments: false`.

**Customer stories** are Markdown files in `src/content/projects/<language>/`, with a `category` (`agency`, `shop` or `software`), the customer's name, the year and what they use.

**Docs** are Markdown files in `src/content/docs/`, with a `group` and an `order`. The groups and their order are `docsGroups` in `src/config/theme.config.mjs`.

**Old addresses** go in `src/config/redirects.mjs`, as `'/old/': '/new/'`.

## Forms

The contact form and the newsletter send through [Resend](https://resend.com). Set these in `.env` and on your host:

| Variable | |
|---|---|
| `RESEND_API_KEY` | Your Resend key |
| `RESEND_FROM_EMAIL` | The sender, on a domain you verified in Resend; without it, `email` in `site.config.ts` |
| `RESEND_SEGMENT_ID` | Optional: the segment confirmed subscribers go into |

Contact messages go to `email` in `site.config.ts`. The newsletter is double opt-in: a signup gets an email with a link to `/newsletter/`, and the address goes into Resend's contacts only after the click.

Without Resend, `CONTACT_FORM_ENDPOINT` and `NEWSLETTER_ENDPOINT` forward each submission as JSON to your own endpoint. With neither, a live site refuses a submission instead of losing it, and the form shows an error.

## Languages

A site has one language, `language` in `theme.config.mjs`: English, Spanish, French or Dutch. The menus, the pages, the plans, the forms and their emails, and the privacy page come from `src/i18n/translations/<language>.ts` and `src/i18n/privacy/<language>.astro`. The demo's posts are in English only, so a site in another language starts with an empty blog.

For several languages on one site, list them in `src/i18n/locales.mjs` (Velocity's multilingual routing); the `add-locale` skill in `.agents/skills/` walks through it.

## Deploying

The forms run on a server, so the site needs a host that runs one. The build picks its adapter from the host: Vercel, Netlify and Cloudflare are detected, and anything else gets Astro's Node server. `DEPLOY_TARGET` (`node`, `vercel`, `netlify` or `cloudflare`) overrides it. The theme comes with the Cloudflare adapter and Wrangler (`wrangler.toml`). On Cloudflare, set the Worker's build command to `pnpm run build` and its deploy command to `npx wrangler deploy --keep-vars`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | The dev server at http://localhost:4321 |
| `pnpm build` | The production build, with the search index |
| `pnpm preview` | Serves the build |
| `pnpm check` | Astro and TypeScript diagnostics |
| `pnpm lint` | ESLint |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | End-to-end and accessibility tests, after `pnpm build` |
| `pnpm validate` | Lint, check, unit tests, build and `check:agent` |

## Working with AI assistants

`AGENTS.md` (which `CLAUDE.md` points Claude Code to) and `.agents/rules.md` tell an AI coding assistant (Claude Code, Codex, Cursor and others) what the theme is, that the demo's product, customers, people, quotes, prices and figures are made up, where things live, and which rules keep a change working in light and dark mode and in both hero looks. `.agents/components.md` describes each of Velocity's components.

The skills in `.agents/skills/`, with the same in `.claude/skills/` for Claude Code, walk it through common tasks. Start with `start-site`: it asks about your product, writes a short brief to `.agents/site.md` and replaces the demo with your own name, words, plans and content, leaving a marked placeholder wherever a fact is missing. The others are `add-page`, `add-component`, `add-content`, `add-locale`, `connect-forms` and `rebrand`.

`pnpm validate` ends with `check:agent`, which checks the source and the build for missing words, scripts the Content Security Policy would block, broken links, placeholders and more, and says for each finding what to fix.

## Updates and support

Every release is listed in [CHANGELOG.md](CHANGELOG.md) and under this repository's Releases. For a bug or a question, open an issue in this repository.

## Licence and credits

Astro Flightdeck is a premium theme by [Hans Martens](https://hansmartens.dev). With your licence you may build as many websites with it as you like, for yourself and for your clients, and change it as much as you like; you may not share or sell the theme itself. [LICENSE](LICENSE) has the full terms.

Astro Flightdeck is built on [Astro Rocket](https://github.com/hansmartensdev/Astro-Rocket), a theme for freelancers by the same author, and on [Velocity](https://github.com/southwellmedia/velocity), the Astro starter by [Southwell Media](https://southwellmedia.com). Built with [Claude Code](https://www.anthropic.com/claude-code). [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) lists the code and assets from others, each under its own licence. The demo's product, companies, people and posts are made up.
