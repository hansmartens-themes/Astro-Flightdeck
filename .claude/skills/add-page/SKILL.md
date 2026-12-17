---
name: add-page
description: Add a new page or route to this site, with its view, locale wrappers, nav entry and translated copy, built from the theme's shared parts. Use when asked to create a page such as Changelog, Team or Security, or to add a route to the site. To make the whole site the user's own, use start-site.
---

# Add a page

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

Every page in this theme opens with `RocketHero` and is built below it from the shared parts in `src/components/site/`: `Section`, `SectionHead`, `ProofTile` and Velocity's `Card` with `data-spot`, ending with the closing band (`ClosingCta`). They follow both modes and both hero looks (Night and Daylight), so a page built from them needs no styles of its own. `LandingLayout` renders the site's header and footer. Look at `src/views/AboutView.astro` for a whole page built this way.

Before you write page content, read `.agents/components.md`. It lists every component Velocity ships, with import paths, props, variants and examples, so you can compose the page from existing components instead of reading their source or writing new markup.

A page is a view plus thin wrappers, registered in the route config. Creating only `src/pages/<slug>.astro` leaves the page without localized URLs, hreflang links or test coverage.

## Choose the names

For a page called "Changelog":

| Name | Value | Rule |
|------|-------|------|
| Route id | `changelog` | camelCase |
| Slug | `changelog` | kebab-case |
| View | `ChangelogView` | PascalCase + `View` |
| Copy namespace | `changelogPage` | route id + `Page` |

Check `routes` in `src/config/nav.config.ts` first. The slug must not match an existing route or a language code (`en`, `es`, `fr`, `nl`).

## Create the files

**1. View: `src/views/ChangelogView.astro`.** All content goes here.

```astro
---
import LandingLayout from '@/layouts/LandingLayout.astro';
import RocketHero from '@/components/site/RocketHero.astro';
import Section from '@/components/site/Section.astro';
import SectionHead from '@/components/site/SectionHead.astro';
import ClosingCta from '@/components/fx/ClosingCta.astro';
import { useTranslations, type Locale } from '@/i18n';

interface Props {
  locale: Locale;
}

const { locale } = Astro.props;
const t = useTranslations(locale);
---

<LandingLayout title={t('changelogPage.title')} description={t('changelogPage.description')}>
  <RocketHero
    icon="scroll-text"
    size="page"
    id="cl-title"
    badge={t('changelogPage.badge')}
    lines={[t('changelogPage.title')]}
    lead={t('changelogPage.description')}
  />

  <Section tone="secondary" aria-labelledby="cl-latest">
    <SectionHead id="cl-latest" badge={t('changelogPage.latest.badge')} title={t('changelogPage.latest.title')} />
    <!-- Cards, tiles, text -->
  </Section>

  <ClosingCta />
</LandingLayout>
```

- `RocketHero` holds the page's only `<h1>`; section headings are `<h2>` (`SectionHead` renders one). Don't skip heading levels.
- Sections take turns on the two backgrounds, starting with `tone="secondary"` under the hero, then `'default'`, and so on.
- `<ClosingCta />` takes its words from `closingContact`, leads to Pricing and Contact, and shows the status panel beside the text; pass `eyebrow`, `title`, `lead`, `primary`, `secondary` or `points` for the page's own, and `panel={false}` to centre the text without the panel.
- Don't add a `<main>`, because `BaseLayout` owns it. Don't give the page its own widths or section styles: one width, `max-w-6xl`, comes from `Section`.
- `LandingLayout` doesn't mark the page for search. If the page should be found, put `data-pagefind-body` on the element that holds its text.

**2. Default-locale wrapper: `src/pages/changelog.astro`.**

```astro
---
import ChangelogView from '@/views/ChangelogView.astro';
import { defaultLocale } from '@/i18n';
---

<ChangelogView locale={defaultLocale} />
```

**3. Localized wrapper: `src/pages/[lang]/[...changelog].astro`.** Add this even on a single-language site. It generates nothing until a second language is listed in `src/i18n/locales.mjs`.

```astro
---
import ChangelogView from '@/views/ChangelogView.astro';
import { getLocalizedStaticPaths, type Locale } from '@/i18n';

export function getStaticPaths() {
  return getLocalizedStaticPaths('changelog', 'changelog');
}

const { locale } = Astro.props as { locale: Locale };
---

<ChangelogView locale={locale} />
```

The second argument must match the rest parameter in the file name.

## Register the route

In `src/config/nav.config.ts`, add the page to `routes`:

```ts
changelog: { path: 'changelog' },
```

- Translated URLs, for a site with several languages: `{ path: 'changelog', slugs: { es: 'cambios' } }`.
- Default locale only: `{ path: 'changelog', localized: false }`, and skip step 3.
- A page behind a setting in `theme.config.mjs` adds its route only when the setting is on, as `projects` and `docs` do, and its wrappers' `getStaticPaths` return `[]` when it's off.

If the page belongs in the header's menu, add it to `navItems` with an `order` that puts it in place, and an `icon` for the phone menu:

```ts
{ label: 'nav.changelog', route: 'changelog', order: 2.8, icon: 'scroll-text' },
```

`navItems` feeds the header's menu and the phone menu (`src/components/site/MobileMenu.astro`). The footer's links are in `src/components/site/SiteFooter.astro` (`linkGroups`); add the page there by hand where it belongs.

## Add the copy

Add a namespace to every file in `src/i18n/translations/` (en, es, fr, nl). The other files are typed from `en.ts`, so `astro check` fails until all four have it:

```ts
changelogPage: {
  title: 'Changelog',
  description: 'One sentence that also serves as the meta description.',
  badge: 'What changed',
  latest: { badge: 'Latest', title: 'This month' },
},
```

Add a menu label under `nav` (`changelog: 'Changelog'`) when the page goes in a menu; the page's social image uses `nav.<routeId>` if it exists, then `title`.

Translate the copy in the other files. Don't add page copy to `src/i18n/ui.ts`, which holds Velocity's own interface strings.

## Link to it

Use `localizeRoute('changelog', locale)` for links in code. `navItems` entries are localized automatically.

## Verify

1. Run `pnpm validate`.
2. Run `pnpm build && pnpm test:e2e`. `tests/e2e/site.ts` adds the route's default-locale URL to the page checks, including axe and console errors. If Playwright has no browser, run `npx playwright install chromium`.
3. `pnpm test` fails if a literal key such as `t('changelogPage.title')` has no English string. Keys built at runtime aren't checked, so open any page that uses them.
4. Open the page in the dev server in light and dark mode, with both hero looks (`hero` in `theme.config.mjs`), on a desktop and a phone width.
