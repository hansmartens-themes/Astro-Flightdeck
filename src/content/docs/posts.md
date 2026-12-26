---
title: Posts
description: Writing a post, its fields, the covers the theme draws, tags, comments and the reading bar.
group: Content
order: 2
---

Posts are `.md` or `.mdx` files in `src/content/blog/<language>/`. The file name is the address: `src/content/blog/en/my-post.md` is `/blog/my-post/`.

## The fields

```yaml
---
title: My first post
description: One sentence for the card, the page and search engines.
publishedAt: 2026-11-29
author: Your name
tags: ['Astro', 'Design']
category: writing
cover: first post
icon: pen-line
---
```

Besides Velocity's fields (`title`, `description`, `publishedAt`, `updatedAt`, `author`, `tags`, `image`, `imageAlt`, `featured`, `draft`), a post takes:

| Field | What it does |
|-------|--------------|
| `category` | `product`, `engineering` or `writing`. It sets the colour of the drawn cover: product in the site's colour, engineering emerald, writing magenta. |
| `cover` | The word on the drawn cover. Without it, the category's name. |
| `icon` | The icon above that word: a [Lucide](https://lucide.dev/icons) name, or a brand mark such as `brand-astro`. Without it, the category's icon. |
| `comments` | `false` hides the comments on this post. |

With an `image`, the post shows that picture instead of the drawn cover.

## A post's page

A post opens with the same hero as the other pages, centred (`src/layouts/BlogLayout.astro`): the breadcrumbs, the category in the pill, the title, the description, and the author with the date and the reading time (on a phone the date and the reading time on a line of their own). The cover follows, pulled up over the hero's foot, 160px on a larger screen and 72px on a phone (`--entry-overlap` and `.entry-media` in `src/styles/theme.css`). Under it are the text with a table of contents beside it (above it on a narrower screen), the tags, the way back to the blog, the newsletter signup, the comments when they're on, related posts (those that share a tag with it) and the closing band.

While a post is read, a share bar floats at the foot of the screen (`src/components/blog/ShareBar.astro`): the device's own share menu where there is one, copy the link, X and LinkedIn. It shows once the post's hero has scrolled away and hides again once the end of the text has risen above it; it slides in once and stands still with reduced motion. It stores nothing. Its words are under `shareBar` in the translations.

## The blog pages

The blog shows the featured posts first, then the others, twelve to a page. Each tag has its own page, `/blog/tag/<tag>/`. The blog has an RSS feed at `/rss.xml`.

The reading bar along the foot of the header on a post is `readingProgress` in the settings. It's off in the demo; `true` turns it on.

The demo's five posts describe the theme. [Getting started with Astro Flightdeck](/blog/getting-started-with-astro-flightdeck/) is the one the blog's closing band links to; replace the posts with your own, and point that link in `src/views/BlogIndexView.astro` and `src/layouts/BlogLayout.astro` at a post of yours.

## Comments

`comments` in `src/config/theme.config.mjs` turns them on, from Giscus (on GitHub Discussions) or Artalk (on your own server):

```js
comments: {
  enabled: true,
  provider: 'giscus',
  giscus: { repo: 'you/your-repo', repoId: '…', category: 'Comments', categoryId: '…' },
},
```

The values for Giscus come from [giscus.app](https://giscus.app). The comments load when a reader comes near them. With comments on, the privacy page adds a section about the provider.
