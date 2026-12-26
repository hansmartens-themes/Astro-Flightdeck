# Project rules

Velocity's rules, as this theme uses them. The theme's own notes are in `AGENTS.md`; put rules about the user's site there too.

## Stack

Astro 7 · Tailwind CSS v4 · TypeScript (strict) · React 19 islands · Node ≥22.23.4 · pnpm 10

## Commands

The theme uses pnpm (`packageManager` in `package.json`).

| Task | Command |
|------|---------|
| Dev server (background, safe for agents) | `pnpm dev:bg`, then `pnpm astro dev status`, `pnpm astro dev logs`, `pnpm astro dev stop` |
| Health check | `GET http://localhost:<port>/_astro/status` |
| Full validation | `pnpm validate` (lint → check → unit tests → build → agent-ready check) |
| Agent-ready check | `pnpm check:agent` after a build; `-- --json` for machine-readable output |
| Unit tests | `pnpm test` |
| E2E + a11y | `pnpm build && pnpm test:e2e` |

Get the port from the `dev:bg` output or `pnpm astro dev status`. If 4321 is taken, Astro uses the next free port, and a request to 4321 may be answered by a different site.

A lockfile prevents duplicate dev servers. Use `astro dev --ignore-lock` only if you deliberately need a second one.

## Where things live

- `src/components/site/`: the site's `SiteHeader` and `SiteFooter`, and the shared parts every page is built from (`RocketHero`, `Section`, `SectionHead`, `ProofTile`; see `AGENTS.md`). Every layout renders the header and footer, so change them here, never in `src/layouts/` or `src/components/layout/`.
- `src/styles/theme.css`: imports Velocity's `midnight.css` theme (`src/styles/themes/`, with the theme's fonts) and, after it, sets the site's colour (the brand scale and `--rk-hue`), the two backgrounds, the hero's looks and the buttons. Rules in `theme.css` load last, so they override any token.
- `src/views/`: page content. `src/pages/*.astro` are thin wrappers that render a view with a locale, and `src/pages/[lang]/` holds the localized wrappers. The 404 page's content is `src/views/NotFoundView.astro`, so customize it there, not in `src/pages/404.astro`.
- `src/components/ui/`: design-system primitives, one folder per component with a `*.variants.ts` file using CVA. Read `.agents/components.md` before using or building a component: it lists every component Velocity ships with its purpose, props, variants, an example and what to use instead.
- **Icons** are Lucide: `<Icon name="…" />` takes any name from https://lucide.dev/icons. Don't hand-draw SVGs, copy icon paths into a wrapper, or add another icon set. In a React island, import the icon from `lucide-react` by name.
- `src/components/patterns/`: compositions of primitives, such as `SearchInput`, `ContactForm` and `MediaSlot`.
- `src/components/blocks/`: Velocity's page sections (`PageHero`, `FeatureGrid`, `FeatureSplit`, `Pricing`, `StatsBand`, `LogoCloud`, `Team`, `Timeline`, `ContactSection`, `CtaBand`, `Faq`, `Steps`, `Testimonials`, `Hours`) and the `Band` they sit in. This theme's pages are built from the shared parts in `src/components/site/` instead, which follow both modes and both hero looks; use a block only where those don't fit, and pass copy in as props.
- `src/config/theme.config.mjs`: the theme's switches (see `AGENTS.md`).
- `src/config/nav.config.ts`: routes (with translated slugs), nav items, and header and footer defaults.
- `src/config/site.config.ts`: site name, URL and metadata, and `defaultTheme` ('system', 'light' or 'dark') for visitors who haven't used the theme toggle.
- `src/i18n/`: enabled locales (`locales.mjs`), the site's copy (`translations/<locale>.ts`), the privacy page's text (`privacy/<locale>.astro`), and helpers (`useTranslations`, `getLocale`, `localizeRoute`, `localizePath`).
- `src/lib/blog.ts`: the only place that maps posts to URLs (`getPosts`, `getPostUrl`); `src/lib/projects.ts` does the same for the customer stories.
- `src/lib/schema.ts`: structured data for search engines (schema.org JSON-LD). One helper per kind of thing: `createWebsiteSchema`, `createOrganizationSchema`, `createLocalBusinessSchema`, `createProductSchema`, `createBlogPostSchema`, `createBreadcrumbSchema`, `createFAQSchema`. Render the result with `<JsonLd schema={...} />` from `src/components/seo/JsonLd.astro`.
- `src/content.config.ts`: Velocity's content collections (Content Layer, `glob()` loaders, Zod from `astro/zod`). The site's own collections (`siteCollections`: `projects`, `docs`) and extra blog frontmatter fields (`blogFields`) are in `src/config/collections.ts`, which is merged in. Add yours there, and change the blog schema through `blogFields`, not in `content.config.ts`.
- `src/styles/tokens/` and `src/styles/themes/`: design tokens (OKLCH). Only `midnight.css` is imported; it names the theme's fonts (Geist and Geist Mono). `default.css` is there but unused.
- `integrations/`: local Astro integrations: the deploy target, the Pagefind search index, the share images, the favicon and the layout's CSP hashes.
- `component-registry.json`: the list of Velocity's components, every one of them installed here, and the theme's sign-in form (`sign-in-form`). You don't need to add your own components to it.

## The site brief

If `.agents/site.md` exists, read it before changing pages, copy or styles: it records what the site is, the look the user asked for, the facts the user gave, and what's still a placeholder. When you change the site, update its Sitemap, Placeholders and Decisions log. The `start-site` skill creates it.

## Velocity's files

These folders hold Velocity's code, which the theme uses as it is: `src/components/ui/`, `src/components/blocks/`, `src/components/layout/`, `src/layouts/`, `src/lib/`, `src/styles/tokens/`, `src/styles/themes/`, `src/styles/global.css`, `src/i18n/ui.ts`, `src/content.config.ts` and `integrations/`. They belong to the site like every other file: change them when you need to. No upgrade will replace anything here (see `AGENTS.md`). `pnpm check:agent` leaves hardcoded text in them to Velocity.

The theme's own work is in `src/components/site/`, `src/components/saas/`, `src/components/fx/` (the effects), `src/views/`, `src/i18n/translations/` and `src/styles/theme.css`.

## Before you say you're done

If the site has a brief, every placeholder `check:agent` lists must be in its Placeholders section. Run `pnpm validate`, which ends with `check:agent`, then `pnpm build && pnpm test:e2e` for accessibility and CSP in a real browser. `check:agent` scans the source and the build for raw translation keys, inline scripts and handlers that CSP blocks, broken internal links and anchors, pages that exist in only one language on a multilingual site, form Actions marked as stubs (`// @velocity-stub`; this theme's carry none), hardcoded user-facing text, remaining placeholders, the scaffold's default identity (`My Site`, `Your Name`, `hello@example.com`, or a build on `example.com`), and pages with more than one `<h1>`. Edits to Velocity's files are only reported once a baseline has been recorded with `pnpm check:agent -- --write-baseline`. Each finding prints the file, the rule below that it breaks, and the fix. Errors fail; warnings are worth fixing or explaining to the user, and notices are information only. A file that is deliberately single-language can opt out of the hardcoded-text warning with a `velocity-allow-hardcoded` comment, and a page in `src/pages/` can opt out of the one-language-only warning with a `velocity-single-language` comment.

`check:agent` doesn't know the demo's own names: before handing over, search for what's left of the demo (`grep -rni flightdeck src/config src/i18n src/content src/components/site`) and list anything the user still has to replace.

## Rules

- **No hardcoded user-facing strings.** Use `const t = useTranslations(locale)` in views and `useTranslations(getLocale(Astro))` in components. Add new strings to `src/i18n/translations/<locale>.ts`, not `src/i18n/ui.ts`. Keys in translations override `ui.ts`, and missing keys fall back to English. `ui.ts` only translates en, es and fr, so for any other locale translate its keys into `translations/<locale>.ts`, as `nl.ts` does (see the `add-locale` skill). A key missing from English renders as the raw key; `pnpm check:agent` reports it with the file and line.
- **Internal links** go through `localizeRoute` or `localizePath`.
- **Placeholders:** never invent facts: prices, plans, phone numbers, addresses, testimonials, customer names and logos, statistics, awards or team members. Where the user hasn't given one, write the marker `[[placeholder: what goes here]]` in the copy, and render images through `MediaSlot`, which shows a labelled placeholder until the photo exists. `check:agent` lists every remaining placeholder (`content/placeholder`) and any scaffold identity left in `site.config.ts` or an unset `SITE_URL` (`config/default-identity`). List them all in your handoff.
- **Colours:** use semantic Tailwind classes and the theme's tokens (`bg-background`, `text-foreground-muted`, `bg-brand-600`, `--rk-alt`), never raw colours or a hue of your own, so both modes and a new brand colour follow.
- **Contrast:** text keeps 4.5:1 against what's behind it, in light and dark mode. Where `AGENTS.md` or the `rebrand` skill says to measure, measure again after a change.
- **One `<h1>` per page.** `check:agent` warns when a built page has more (`a11y/multiple-h1`).
- **Static first.** Pages are prerendered. Only Actions, and anything explicitly marked `export const prerender = false` (such as `src/pages/api/newsletter.ts`), run on the server. Don't add `output: 'server'`.
- **Markup must be valid HTML.** Astro 7's Rust compiler errors on unclosed tags and won't fix invalid nesting such as `<div>` inside `<p>`. `BaseLayout` owns the only `<main>`.
- **Whitespace:** `compressHTML: true` is deliberate. Don't switch to `'jsx'` without auditing inline text.
- **Imports:** `z` comes from `astro/zod`, never `zod`. Use the `@/` alias for `src/`. Import components by their file path.
- **No client router.** Velocity uses native cross-document view transitions and `prefetch`. Prerendering same-site links on hover (speculation rules, `src/layouts/speculation-rules.json`) is opt-in with `speculation: 'prerender'` in `site.config.ts`; don't turn it on without asking the user, since analytics, ad pixels and call-tracking tags that aren't prerender-aware can count visits that never happened. When it's on, add `data-no-prerender` to a link whose page must not render early (one that changes state on load). Component scripts call `init()` directly and also listen for `astro:after-swap`, guarded against double init.
- **CSP is on.** Never add `'unsafe-inline'` to script-src or use inline event handlers such as `onclick`. Astro hashes bundled scripts but not `is:inline` ones, so render inline scripts with `<InlineScript code={...} />` (import the source with `?raw`) and pass data through `<script type="application/json">`. For third-party script hosts, call `Astro.csp.insertScriptResource()` in the component that needs them. A page rendered on demand (`prerender = false`, and the 404 on a multilingual site) sends its policy before its components have rendered, so a hash `InlineScript` adds reaches it too late. `integrations/layout-csp.mjs` puts the hashes of the scripts `BaseLayout` renders inline in the config; for any other inline script on such a page, add its hash to `security.csp.scriptDirective.hashes` in `astro.config.mjs`, and list its hosts under `security.csp.scriptDirective.resources`. `pnpm test:e2e` fails on any CSP violation.
- **Overlays use the platform.** Modals and side panels are `<dialog>` opened with `showModal()` (Dialog, Sheet); menus and anchored panels are `popover` (Dropdown, Popover). Don't hand-roll focus traps, Escape handlers, `role="dialog"` on a div, or scroll locks with `overflow: hidden` on `body`.
- **Motion:** respect `prefers-reduced-motion`. The global rule in `global.css` finishes all animations instantly; a script that animates checks the media query itself.
- **Share images:** every page gets a generated card in the site's logo and `branding.colors.themeColor`, including collection pages, so don't add routes for them. A custom `image` prop must point at a real file, or the build fails.
- **Search:** only content inside `data-pagefind-body` is indexed. `BlogLayout`, `DocsView` and `ProjectView` set it; `LandingLayout`, which the other pages use, doesn't, so mark the content of a new page the same way if it should be found.
- **Structured data:** the site, blog posts, breadcrumbs and the questions (`src/components/saas/Faq.astro`) add theirs already. Add the rest where it applies, with the helpers in `src/lib/schema.ts`, never a hand-written object. A page that sells one thing at a stated price gets `createProductSchema`. State only what the page shows: no ratings or reviews unless real ones are on the page.
- **Fonts:** register families in `fonts` in `astro.config.mjs`. `BaseLayout` renders every registered family and preloads the first. Don't `@import` font CSS.
- **Accessibility is tested.** Routes in `src/config/nav.config.ts` are picked up by `tests/e2e/site.ts` automatically, and each must pass axe WCAG 2 A/AA with no serious or critical violations. Axe runs on each route's default-locale URL, and every route must load in every enabled locale.
- **Forms:** `ContactForm` and `NewsletterForm` submit to the Actions in `src/actions/index.ts`. They send through Resend when `RESEND_API_KEY` is set (`src/lib/resend.ts`), or forward JSON to `CONTACT_FORM_ENDPOINT` / `NEWSLETTER_ENDPOINT` (`src/lib/form-delivery.ts`); with neither, production refuses the submission and development logs it and drops it. The `connect-forms` skill sets them up. Never report a form as working without a real send.
- **Secrets** go through `astro:env` (`env.schema` in `astro.config.mjs`), never `import.meta.env` directly.
