---
name: start-site
description: Make this whole site the user's own, from a brief to built, written, accessible pages, replacing the demo's made-up product, customers, plans, posts and stories. Use when asked to set up, build or start the site, make it about the user's product, replace the demo, or on a first request in a project still named "Astro Flightdeck". For one new page use add-page; for only a new logo, colour or font use rebrand.
---

# Set up the site

**First, read the Project notes in `AGENTS.md`.** They take priority over the defaults here.

This skill turns the theme's demo into the user's own site in seven steps. Detail lives elsewhere: `.agents/components.md` (the components Velocity ships) and the other skills (pages, content, languages, forms, brand). Decisions go into `.agents/site.md`, the brief, so later sessions build on them.

**Rules for the whole run**
- Never invent facts: prices, plans, phone numbers, addresses, testimonials, customer names and logos, statistics, awards or team members. Use `[[placeholder: what goes here]]` and list it.
- The demo's product, companies, people, quotes, prices and figures are made up. Never carry one over into the user's site as if it were theirs.
- Build from the theme's shared parts (`AGENTS.md` → Pages), so every page works in both modes and both hero looks.
- Never delete files outside the demo list in step 3 without listing them and getting a yes.
- Never install packages or browsers without asking. Never commit or deploy.

## 0. Detect the starting state

Read the files; don't ask. Check in this order and take the first match.

| State | Signals | What to do |
|---|---|---|
| Brief exists | `.agents/site.md` exists | Resume. Compare the brief with the site, then continue the Sitemap or apply what the user asked, and update the brief |
| Demo | `name` in `src/config/site.config.ts` is still `'Astro Flightdeck'`, or `src/content/projects/en/northwind.md` exists | Plan, replace the demo (step 3), build |
| Customized | none of the above | Re-target inside the existing design: keep the settings, `theme.css` and the existing components unless the user asks for a new look. Ask before removing any page |

## 1. Interview

One message, at most eight questions, skipping any the request or brief already answers:

1. What is the product, and what does it do?
2. Who is it for?
3. What is the one thing a visitor should do (start a free trial, sign up, book a demo)? Where is the app's sign-up page, if it has one?
4. Which pages? The theme has Home, Pricing, Customers, Blog, Docs, About and Contact; suggest the ones that suit the product.
5. The plans and prices, the customers and their quotes, and any figures: only real ones. Without them, those parts stay placeholders or come out.
6. Which language: English, Spanish, French or Dutch (`language` in `src/config/theme.config.mjs`)? For another, or several, use `add-locale` in step 4.
7. Brand and feel: the product's name, logo, brand colour, the hero's look (`hero`: Night or Daylight), a site they like the look of, or "pick for me".
8. An existing site or document to take facts from?

If the user says "just do it", or nobody is there to answer (a headless run), use sensible defaults and record every one under Assumptions.

## 2. Write the brief

Copy `.agents/skills/start-site/brief-template.md` to `.agents/site.md` and fill every heading. Under **Design**, write down what the user said about the look: hero look, colours, fonts, feel, sites they like. Set `Status: planned`.

Show the user the sitemap, one line per page. Wait for a go-ahead. In a headless run, continue and flag the assumptions in the handoff.

## 3. Prepare

**Demo state only: replace the demo.** The demo's content is these files and settings:

- `src/content/blog/en/`: five posts about the theme. Delete them, or keep them as drafts until the user's own posts exist. The blog's closing band (`src/views/BlogIndexView.astro`) and the post's (`src/layouts/BlogLayout.astro`) link to `/blog/getting-started-with-astro-flightdeck/`; point those links at a page that exists, or `check:agent` reports a broken link.
- `src/content/projects/en/`: six made-up customer stories. Replace them with the user's real ones, or set `projects: false` in `theme.config.mjs`.
- `src/content/docs/`: the theme's own docs. Set `docs: false`, or replace them with the user's product docs (keep `index.md` for `/docs/`, and set `docsGroups` to the new groups).
- `showcase: true`: the components page, for the theme's demo. Set it to `false`.
- `announcement`: the bar links to the theme's repository and docs. Set `show: false`, or give it the user's own items and words.
- In `src/i18n/translations/<language>.ts`, the demo's copy: `site`, `meta`, `announcement`, `home`, `bento`, `plans`, `pricingPage`, `closingContact`, `projectsPage`, `blogPage`, `docsPage`, `about` and `contact`. Step 5 rewrites them. The other three language files are typed from `en.ts` (`SiteStrings`), so a key added to or taken out of `en.ts` must change in all four, or `astro check` fails.
- The dashboard picture in the hero (`src/components/saas/AppMock.astro`, with the demo's sites and figures in the file) and the closing band's status panel (`src/components/fx/ClosingCta.astro`, words under `closingContact.panel`) are pictures of the demo's product: adapt them to the user's product, or ask before taking them out (`panel={false}` leaves the panel out).

Ask before deleting anything else.

**Every state:**
- Set `name`, `description`, `author`, `email` and `socialLinks` in `src/config/site.config.ts` from facts the user gave; ask for any that are missing, never invent them. `SITE_URL` goes in `.env` and the host's settings.
- The "Start free" buttons (the header's and the phone menu's, the homepage hero's first button, the plans' buttons but the last, the closing bands' first buttons) lead to `signUp` in `src/config/theme.config.mjs`, or to Pricing while it's `''`. If the app has its own sign-up page, set `signUp` to its full address.
- Sign in (`signIn` in `theme.config.mjs`): a link in the header and a `/login/` page whose form posts to the app's own sign-in address. Ask for that address and set `signIn.action`; if the product has no sign-in, set `signIn.show: false`. Never leave the demo's form switched on with an invented address.
- Apply the look the user asked for with the `rebrand` skill: hero look, colour, fonts, logo.
- **Photos:** copy the user's photos into `src/assets/photos/` with descriptive file names and use them through `MediaSlot`'s `photo` prop, which optimizes them. Write alt text from what each photo shows; decorative images get `alt=""`. Never use stock or generated images unless the user asks.

## 4. Build

- For each new page in the Sitemap, follow `add-page`. Change an existing page by rewriting its view's copy in step 5, and its sections in the view (`src/views/`) where the brief asks for different ones. One `<h1>` per page.
- Posts and customer stories: `add-content`. Another language: `add-locale`.
- Forms: `connect-forms` if the user gave a Resend key or an endpoint; otherwise say that a live site refuses submissions until one is set.
- Update `src/config/nav.config.ts` if the brief adds or removes pages from the menus.

## 5. Write the copy

Real, specific copy in the brief's voice, in `src/i18n/translations/<language>.ts`, passed to sections as props. The product is named, not "we"; the contact page speaks as one person. No lorem ipsum. Anything you don't know is `[[placeholder: …]]`, never a plausible guess. Update the privacy page's text (`src/i18n/privacy/<language>.astro`) if the site does anything with personal data the text doesn't cover.

## 6. Verify and hand off

1. `pnpm validate` (lint, `astro check`, unit tests, build, `check:agent`). Fix every error.
2. Search for what's left of the demo: `grep -rni flightdeck src/config src/i18n src/content src/components/site src/views`. The footer's credit to the theme stays.
3. Reread each view against the brief, in both modes and with the chosen hero look.
4. Only if a Playwright browser is already installed (`npx playwright --version` works and a test run doesn't ask for a download): `pnpm build && pnpm test:e2e` for axe and CSP. Otherwise skip it and say so, with the command; `npx playwright install chromium` is a download of about 150 MB the user may choose to run.
5. Update the brief: Sitemap statuses, Placeholders (from `check:agent`'s `content/placeholder` findings), Assumptions, Decisions log, and `Status: built`.

End with a handoff: what was built, every placeholder by page, the forms' status, the assumptions to confirm, what was skipped and how to run it, and next steps (real photos, `SITE_URL`, the Resend key, `pnpm check:agent -- --strict` before launch).
