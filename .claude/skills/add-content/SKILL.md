---
name: add-content
description: Add content to this site, either a blog post or a customer story with valid frontmatter, or a new content collection (Content Layer, glob loader, Zod schema) with its own pages, URLs, search indexing and share images. Use when asked to write or publish a post, add a customer story or case study, add docs pages, or create a collection such as a changelog.
---

# Add content

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

Write only what the user gave you. A post, a story or a quote states facts about the user's product and customers; never make one up, and never reuse the demo's made-up companies, people or figures.

Decide what's needed:

- **A blog post:** follow "Add a blog post". The blog already has its pages, feed, search and share images.
- **A customer story:** follow "Add a customer story". The stories already have their pages at `/customers/`.
- **A docs page:** a Markdown file in `src/content/docs/` with `title`, `description`, `group` (one of `docsGroups` in `src/config/theme.config.mjs`) and `order`. The docs are on while `docs` is true.
- **A new kind of content**, such as a changelog: follow "Add a collection".
- **A one-off page** such as Security: use the `add-page` skill instead.

## Add a blog post

Create `src/content/blog/<language>/<slug>.md`, or `.mdx` with components. The folder is the site's language, `language` in `src/config/theme.config.mjs`. The file name becomes the URL slug, so use kebab-case.

The schema is the `blog` collection in `src/content.config.ts`, with the theme's fields from `blogFields` in `src/config/collections.ts`:

```yaml
---
title: "Alerts now reach Slack"               # required, at most 100 characters
description: "One sentence for cards, search results and the meta description." # required, at most 200
publishedAt: 2026-11-07                       # required
updatedAt: 2026-11-20                         # optional
author: "Jane Doe"                            # defaults to "Team"
category: product                             # product, engineering or writing; sets the cover's icon and colour
cover: "alerts"                               # optional: the word on the drawn cover, at most 30 characters
icon: "bell-ring"                             # optional: a Lucide name or a brand mark such as brand-astro
tags: ["Alerts", "Release"]                   # defaults to []
draft: false                                  # true shows the post in dev only
featured: false
comments: false                               # optional: hides the comments on this post
locale: en                                    # match the folder
---
```

- The theme draws each post's cover from `cover` and `icon` (`ProjectCover`). Don't add a cover picture.
- The layout renders `title` as the page's `<h1>`, so start the body at `##` and don't skip heading levels.
- In MDX, import components by file path, such as `import Badge from '@/components/ui/data-display/Badge/Badge.astro';`. Check that the file exists first.
- Put images in `src/assets/` so Astro optimizes them, and give every image alt text.
- The post gets its URL, the blog index, its tag pages, the RSS feed, search, its share image and E2E coverage automatically.

Link to posts only through `src/lib/blog.ts`: `getPosts(locale)` for lists, which excludes drafts in production and sorts newest first, and `getPostUrl(post)` for links. Never build `/blog/...` URLs by hand.

## Add a customer story

Create `src/content/projects/<language>/<slug>.md`. The schema is `projects` in `src/config/collections.ts`, where each field is explained:

```yaml
---
title: "Acme"
description: "One sentence for the card, the page and the meta description."
category: software                            # agency, shop or software: the filter on the overview
year: 2026
icon: "square-kanban"                         # optional: the icon on the drawn cover
client: "Acme"                                # optional: shown in the facts
services: ["Uptime", "Slack alerts"]          # what the customer uses
tags: ["Uptime"]                              # each has its own page under /customers/tag/
featured: false                               # true: shown large at the top of the overview
order: 1                                      # lower comes first
locale: en
---
```

- A story can have a `gallery` of pictures (in `src/assets/`) and videos (in `public/`), shown at the top of its page; without one the theme draws the cover.
- The demo's stories have `## Before`, `## What changed` and `## The result`, with the customer's quote. Use the user's real story and quote, or none.
- Link to stories only through `src/lib/projects.ts` (`getProjectUrl`).

## Add a collection

### 1. Define it

Add the collection to `siteCollections` in `src/config/collections.ts`, which is merged into `src/content.config.ts`. Don't reuse the names `blog`, `pages`, `authors`, `faqs`, `projects` or `docs`.

```ts
const releases = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/releases' }),
  schema: z.object({
    title: z.string().max(100),
    description: z.string().max(200),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    locale: z.enum(['en', 'es', 'fr', 'nl']).default(defaultLocale),
  }),
});

export const siteCollections = { projects, docs, releases };
```

- Import `z` from `astro/zod`, never from `zod`.
- Use `pattern: '**/*.json'` for data without a body.
- Keep a `locale` field and store entries in `src/content/<collection>/<language>/`, like the blog.
- Run `pnpm astro sync` to generate the collection's types.

If the entries only appear inside an existing page, stop here. Read them in that page's view with `getCollection()`, filtered by locale.

### 2. Give it URLs in one place

Create `src/lib/<collection>.ts`, modelled on `src/lib/projects.ts`, as the only code that maps entries to URLs (`get…Slug`, `get…Url`, `get…` for the list, and the paths for the catch-all page). Add the route to `routes` in `src/config/nav.config.ts` as `releases: { path: 'releases' }`.

### 3. Add the pages

Model them on the customer stories:

| Page | Model |
|------|-------|
| Default-locale catch-all (list, tag pages, entry) | `src/pages/customers/[...slug].astro` |
| Localized catch-all | `src/pages/[lang]/customers/[...slug].astro` |
| List view | `src/views/ProjectsIndexView.astro` |
| Entry view | `src/views/ProjectView.astro` |

- The wrappers stay thin. Their `getStaticPaths()` calls your helper and passes each route to the view.
- The entry view renders the body with `const { Content } = await render(entry);` from `astro:content`, and links with your `get…Url()` helper.
- Build the list from `RocketHero` and `Section`, as `ProjectsIndexView` does. Mark the text with `data-pagefind-body`, as `ProjectView` does, so search indexes it.
- Pass `image={entry.data.cover?.src}` to use a cover as the share image. Otherwise every page gets a generated one, so don't add share-image routes.
- Add the list page's copy and a `navItems` entry as described in the `add-page` skill.

### 4. Cover the entry pages in E2E

The list route is tested automatically because it's in `routes`. Entry pages aren't. Add a spec such as `tests/e2e/<collection>.spec.ts` modelled on `tests/e2e/projects.spec.ts`.

## Check your work

1. Run `pnpm validate`. Invalid frontmatter and missing images fail the build with the entry and field named.
2. `pnpm validate` ends with `check:agent`, which scans the source and build output for raw translation keys, CSP problems, broken internal links, placeholders and more, and prints the file, the rule and the fix for each. Fix everything it reports.
3. Run `pnpm build && pnpm test:e2e` for the axe and CSP checks. If Playwright has no browser, run `npx playwright install chromium`.
4. Open the new pages in the dev server, and search for a phrase from the new content on the built site (`pnpm preview`) to confirm it's indexed. Drafts are visible in dev but missing from the build.
