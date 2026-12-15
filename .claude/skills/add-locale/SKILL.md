---
name: add-locale
description: Change this site's language, add a language the theme doesn't have yet, or run several languages on one site, with complete translation files, the privacy page, translated URL slugs, content and hreflang checks. Use when asked to translate the site, change its language, add a language or locale, or make the site multilingual.
---

# Change or add a language

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

A site built with this theme has one language: `language` in `src/config/theme.config.mjs`, which `src/i18n/locales.mjs` reads. The theme ships four, each complete: English (`en`), Spanish (`es`), French (`fr`) and Dutch (`nl`). Routing, the language switcher, hreflang, the sitemap, `<html lang>`, the localized 404 page and search all follow from `locales.mjs`. Don't build any of them by hand.

Decide what's needed:

- **One of the four, instead of English:** step 1.
- **A language the theme doesn't have:** steps 2 and 3.
- **Several languages on one site:** step 4, after the others.

The examples add German (`de`).

## 1. Switch to one of the theme's languages

Set `language` in `src/config/theme.config.mjs` to `'es'`, `'fr'` or `'nl'`. The menus, pages, plans, forms, their emails and the privacy page change with it, from `src/i18n/translations/<language>.ts` and `src/i18n/privacy/<language>.astro`.

Posts and customer stories are read from `src/content/blog/<language>/` and `src/content/projects/<language>/`. The demo's are in English only, so the new language starts with an empty blog and no stories. Ask the user whether to translate the posts they keep, and put them in the new folder with the same file names and `locale` set to the code. The docs (`src/content/docs/`) stay English.

## 2. Add a language the theme doesn't have

Use a lowercase language code such as `de`, `pt` or `ja`. The region for `<html lang>` and hreflang is filled in automatically (`de` becomes `de-DE`). Right-to-left languages such as Arabic, Hebrew, Persian and Urdu need a `dir` attribute that `BaseLayout` doesn't set; tell the user, and add it there if they go ahead.

1. **The words.** Copy `src/i18n/translations/nl.ts` to `src/i18n/translations/de.ts` and translate every value. `nl.ts` is the model because it also carries the strings of Velocity's `src/i18n/ui.ts` (navigation, blog, forms, search, accessibility labels), which only translates `en`, `es` and `fr`. Keep every key, keep `{placeholders}` such as `{minutes}` unchanged, and keep the type, so `astro check` reports any key you missed:

   ```ts
   import type { UIStrings } from '../ui';
   import type { SiteStrings } from './en';

   const de: SiteStrings & UIStrings = {
     // …every key, translated
   };

   export default de;
   ```

2. **The privacy page.** Copy `src/i18n/privacy/en.astro` to `src/i18n/privacy/de.astro` and translate it. Without it, the privacy page shows the English text.
3. **The code's list of languages.** Add `'de'` wherever the four codes are listed: the type of `language` in `src/config/theme.config.mjs` (the `@type` comment at the top), the two `@type` comments in `src/i18n/locales.mjs`, the `locale` enum in `src/content.config.ts` and the `locale` enum of `projects` in `src/config/collections.ts`.
4. **The URLs.** In `src/config/nav.config.ts`, add a `de` slug to the routes that have translated slugs (`pricing`, `about`, `privacy` and the others), if the user wants translated addresses. They only apply with several languages (step 4).

## 3. Use it

Set `language: 'de'` in `theme.config.mjs`, and put the posts and stories in `src/content/blog/de/` and `src/content/projects/de/` as in step 1.

## 4. Several languages on one site

Replace the two exports in `src/i18n/locales.mjs` with a list and a default, as its comment says:

```js
/** @type {'en' | 'es' | 'fr' | 'nl' | 'de'} */
export const defaultLocale = 'en';

/** @type {readonly ('en' | 'es' | 'fr' | 'nl' | 'de')[]} */
export const locales = /** @type {const} */ (['en', 'de']);
```

- The default language keeps its addresses (`/pricing/`); the others are under their code (`/de/preise/`). Don't change the default later: that changes every existing URL.
- The routes' `slugs` in `nav.config.ts` now apply: a route without a slug for a language uses its `path`. Use lowercase ASCII kebab-case, keep each slug unique within the language, and never use a language code as a slug. `home` and `blog` live in fixed folders under `src/pages/[lang]/`, so they can't have slugs.
- Every language needs its own posts and stories, in its own folder, with the same file names as the originals so the language switcher and hreflang link them.

After `pnpm build`, open the second language's home page in the client output folder (`dist/client/de/index.html`) and a translated page. Each should have a `<link rel="alternate" hreflang="…">` for every enabled language plus `x-default`, and `<html lang="de-DE">`. If one is missing, the route or post isn't matched: check its slugs and file names. Don't add hreflang tags by hand.

## 5. Check your work

1. Run `pnpm validate`. `astro check` reports missing keys in the new translations file, and `check:agent` reports keys a language doesn't translate (`i18n/untranslated`), raw keys and broken links.
2. Run `pnpm build && pnpm test:e2e`. `tests/e2e/i18n.spec.ts` checks every non-default language automatically, including `<html lang>`, hreflang, nav links, the language switcher and the localized 404. `tests/e2e/site.ts` loads every route in every enabled language. If Playwright has no browser, run `npx playwright install chromium`.
3. Open the home page, a translated page, the pricing page, the contact form and the search dialog in the new language. Look for English text that fell back, such as form errors or menu labels.
