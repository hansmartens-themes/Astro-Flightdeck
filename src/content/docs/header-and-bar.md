---
title: The header and the bar
description: The fixed header, its Sign in link, the menu on a phone, and the announcement bar above them.
group: Make it yours
order: 3
---

## The header

The header is a bar the full width of the page, with its contents in the page's width: the logo, the menu (Features, Pricing, Docs, Customers and Blog), the search icon, the theme toggle, your GitHub icon, the "Sign in" link and the "Start free" button, which leads to your sign-up page (`signUp`, see [Settings](/docs/settings/#sign-up)) or, without one, to the pricing page. The search icon opens the search page (`/search/`), and Sign in the sign-in page (`/login/`, with `signIn.show` on; see [Settings](/docs/settings/#sign-in)). On an upright phone, below 640px, the search icon and Sign in are hidden: the phone menu's search field and its Sign in button take their place. It sticks to the top of the screen once the announcement bar has scrolled away, with a see-through background and a blur, and no line under it: dark over a dark hero, in both modes, and in light mode light once the hero has scrolled away under it (or from the start over a Daylight hero). On a page with a Night hero it's drawn dark from the start (`hero` on `SiteHeader`, which `LandingLayout` passes), so in light mode it never shows light for a moment before its script runs. The script in `src/components/site/SiteHeader.astro` only changes its classes; the browser moves it.

The theme toggle switches between light and dark with the new mode growing as a circle out of the button until it covers the page (`src/components/layout/ThemeToggle.astro`). Under reduced motion, or in a browser without view transitions, it simply switches.

From 1024px wide the header shows the menu; narrower screens get a menu button. On a phone the menu opens as a panel (`src/components/site/MobileMenu.astro`): a search field, Home, the menu's items, About and Contact, each with an icon, then the Sign in and Start free buttons. On a phone, upright (below 640px) or on its side (lower than 500px), the header leaves its own button out, since the phone menu has it. While the phone menu is open, the header follows the page's mode. [Name, links and menu](/docs/site-details/) says where the menu is set.

## The announcement bar

The bar sits above the header: a strip in the site's colour, from its deepest shade on the left to a lighter one on the right, with white text and one or two announcements. Each is a link with an optional label such as "NEW" on near-black, an underlined title and a line. Visitors can close it, unless `closable` is `false`.

It's set in `announcement` in `src/config/theme.config.mjs`:

```js
announcement: {
  show: true,
  mobile: true,
  closable: false,
  id: 'flightdeck-demo',
  items: [
    { href: '/#features', key: 'announcement.first' },
    { href: '/docs/', key: 'announcement.docs', icon: 'book-open' },
  ],
},
```

| Field | What it does |
|-------|--------------|
| `show` | `false` removes the bar. The demo's bar announces the made-up product's news and links to these docs: turn it off or change it on your own site. |
| `mobile` | `false` hides it on a phone, below 640px. |
| `closable` | `false` leaves out the close button: the bar always shows, and nothing is kept in the browser. Leave it out, or `true`, for the button. |
| `id` | A closed bar stays closed for this id. Give a new announcement a new id, so visitors who closed the last one see it. |
| `items` | One or two announcements: the link, and the key of its words in the translations (`tag`, `title` and `text`). `icon`, a Lucide name, replaces the label. |

Check that no announcement links to a page that's turned off, such as `/docs/` with `docs: false`.

Below 900px wide only the first announcement shows, with its label and title.

## How they move together

The bar and the header are one sticky block. The bar scrolls away with the page, and the block sticks once the header reaches the top.
