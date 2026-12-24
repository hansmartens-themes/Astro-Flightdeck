---
title: Customer stories
description: "The customer stories at /customers/: adding a story, its fields and its page."
group: Content
order: 3
---

The customer stories are at `/customers/`, with a Customers item in the header's menu and the phone menu and a link in the footer's Product group. `projects: false` in `src/config/theme.config.mjs` removes them.

A story is a file in `src/content/projects/<language>/` (the collection keeps the name `projects`, as in Astro Rocket). The file name is the address: `src/content/projects/en/my-shop.md` is `/customers/my-shop/`. The text under the fields is the story: the demo's have three parts, Before, What changed and The result, with the customer's quote in the last.

## The fields

The fields are described in `src/config/collections.ts`:

| Field | What it is |
|-------|------------|
| `title` | The customer's name |
| `description` | One sentence for the card, the page and search engines |
| `category` | `agency`, `shop` or `software`: Agency, Online shop or Software on the card |
| `year` | The year they became a customer, "Customer since" in the facts |
| `tone` | The colour of the drawn cover when there's no picture: `violet` (despite its name, the site's colour, whichever it is), `magenta` or `emerald` |
| `icon` | The icon above the name on the drawn cover: a [Lucide](https://lucide.dev/icons) name, or a brand mark such as `brand-astro`. Without it the category's icon is used: a briefcase for an agency, a shopping bag for a shop, a window for software |
| `tags` | Topics; each has its own page, `/customers/tag/<tag>/` |
| `cover`, `coverAlt` | A picture for the card, in `src/assets/`, and what it shows |
| `hero` | A picture for the story's own page when it has no `gallery` |
| `gallery` | Pictures and videos shown one at a time under the story's hero (see below) |
| `client` | The customer, in the facts |
| `services` | What they use, "Uses" in the facts |
| `url`, `repo` | Optional: the customer's site and code, the two buttons in the story's hero, under the description |
| `urlLabel` | The words on the first button, such as `View the demo`; without it, the button says "Visit the site" in the site's language |
| `featured`, `order` | Featured stories come first, then by `order`, lower first |
| `draft` | `true` keeps it off the site |

## The gallery

A story's page opens with a hero, as every page does, centred: the breadcrumbs, the category in the pill, the title, the description and the buttons to the site and the code. Under it, on the page, is a card with the gallery running its full width at the top and the story's facts under it (the customer, "Customer since" and "Uses"), then the text. Each slide is a picture in `src/assets/` or a video in `public/`:

```yaml
gallery:
  - src: ../../../assets/projects/my-shop-home.jpg
    alt: The shop's homepage
  - video: /videos/my-shop.mp4
    poster: ../../../assets/projects/my-shop-video.jpg
    alt: Ordering a product, from the basket to the payment
```

- The paths of pictures and posters are relative to the story's file; a video's path starts at `public/`.
- One large picture shows at a time, on a neutral grey panel with a faint white light from the top and from both bottom corners (a light grey in light mode), with the previous and next buttons, a count and a pause button in a capsule at its foot, and a row of small pictures under it to jump to one. With one picture there are none of these.
- A visitor swipes, uses the buttons, taps a small picture, or uses the arrow keys once the gallery has focus.
- It moves on to the next picture by itself every five seconds and starts again after the last. It waits while someone uses the keyboard in it, while a video plays, while it's off the screen and while the tab is hidden; with reduced motion it doesn't move by itself.
- The first picture loads at once and the others when they're needed. A video loads nothing until it's played, shows its poster until then, and stops when the gallery moves on.
- The whole gallery fits on the screen under the header, on a phone, a tablet and a laptop.
- Without a `gallery`, the page shows the `hero` or `cover` picture, and without a picture, the drawn cover.
- The demo's stories all show the same four pictures of the theme's own pages, from `src/assets/customers/`. Replace them with pictures of each customer's own site or app, or take the `gallery` out.
- Its words, such as the buttons' names and the count, are under `projectsPage.gallery` in the translations.

## Where stories show

- `/customers/` shows them all, three to a row and twelve to a page, with the tags in the hero above them.
- A story's page shows the hero with its links, the card with its gallery or cover and its facts, its text with a table of contents, the way back to Customers, up to three more stories in a row, and the closing band.

The demo's six stories in `src/content/projects/en/` are examples: the companies, people, quotes and figures are made up. Replace them with your own customers' stories, with their permission.
