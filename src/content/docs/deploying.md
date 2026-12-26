---
title: Deploying
description: Vercel, Netlify, Cloudflare or a Node server, and the settings your host needs.
group: The theme
order: 5
---

The forms run on a server, so the site needs a host that runs one. The build picks its adapter from the host (`integrations/deploy-target.mjs`): Vercel, Netlify and Cloudflare are detected, and anything else gets Astro's Node server. `DEPLOY_TARGET` (`node`, `vercel`, `netlify` or `cloudflare`) overrides it. All four adapters are installed with the theme, with Wrangler (`wrangler.toml`, whose `name` is the Worker's name).

On Cloudflare, connect the repository to a Worker (Workers & Pages, the Worker's Settings, Build) and set its build command to `pnpm run build` and its deploy command to `npx wrangler deploy --keep-vars`. The build command can't be left empty: without it the deploy finds no site to upload. `--keep-vars` keeps the variables set on the Worker in Cloudflare, which a deploy would otherwise remove.

At your host, set:

- `SITE_URL`, your site's address: the canonical links, the sitemap, the share images and the newsletter's confirmation link use it;
- the Resend settings from [Forms](/docs/forms/).

The site's own settings are read when it builds, so build again after changing one, such as `signIn.action`, whose address goes into the Content Security Policy.

Before you publish, turn off what's for the theme's demo: `showcase` in the settings, and `docs` unless you replace these pages with your product's own. Change or turn off the announcement bar (`announcement.show`). Set `signIn.action` to your app's sign-in address, or turn sign-in off with `signIn.show: false`, and set `signUp` to your app's sign-up page. Replace [what the demo makes up](/docs/pages-and-words/): the product, its customers, quotes, figures and prices.
