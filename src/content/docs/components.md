---
title: Components
description: Velocity's 84 components and the sign-in form, the components page, and where to find each one's description.
group: The theme
order: 4
---

Astro Flightdeck has Velocity's 84 components (55 UI components, 10 patterns, 15 page sections and more) and one pattern of its own, the sign-in form (`SignInForm`, see [Settings](/docs/settings/#sign-in)): 85 in all. They're listed in `component-registry.json`, each with a description and an example, and `.agents/components.md` describes them for AI assistants.

The [components page](/components/) shows all 85 live, in the site's colour, in ten groups: form, data display, feedback, overlay, navigation (the navigation menu and the theme toggle), content and layout, marketing, patterns, page parts (the header, the footer, the logo, the hero, the page header, the breadcrumbs and the cookie banner) and the page sections. The hero has a search by name and links to the groups; on a laptop an index beside the page lists every component and lights up the one in view. Each component is a row of its own, with its name, its folder and its description, then a Preview tab (the component, live) and a Code tab with the example to copy. The page sections follow, full width and live. `showcase: false` in the settings leaves the page out of the built site; `pnpm dev` still shows it.

The theme's own parts are in `src/components/site/` (the header, the footer, the hero, `Section`, `SectionHead`, `ProofTile`, the cards), `src/components/saas/` (the dashboard picture, the features, the plans and the questions; see [Pages and words](/docs/pages-and-words/)) and `src/components/fx/` (the page's background, the animations, the covers, the closing band). Each explains itself at the top of its file.

Icons are [Lucide](https://lucide.dev/icons): `<Icon name="…" />` takes any name from there, and `src/components/ui/primitives/Icon/brand-icons.ts` adds a few brand marks such as `brand-astro`.
