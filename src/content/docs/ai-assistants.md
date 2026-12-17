---
title: AI assistants
description: The files that tell Claude Code, Codex, Cursor and other assistants how the theme works.
group: The theme
order: 6
---

`AGENTS.md` and `.agents/rules.md` tell an AI coding assistant what Astro Flightdeck is and how to change it: that the demo's product, customers, people, quotes, prices and figures are made up and are to be replaced, where things are, the settings, the shared parts every page is built from, the product's pages, the colours, the languages, the forms and the header, and the checks to run. `CLAUDE.md` points Claude Code to them, and `.agents/components.md` describes each of Velocity's components.

The skills in `.agents/skills/` walk an assistant through common tasks; `.claude/skills/` holds the same skills for Claude Code:

| Skill | For |
|-------|-----|
| `start-site` | The whole site made yours, from a short brief |
| `add-page` | A new page, with its route and words |
| `add-component` | A new component, or a different look for one |
| `add-content` | A post, a customer story, a docs page or a new collection |
| `add-locale` | Another language, or several on one site |
| `connect-forms` | The forms, through Resend or your own endpoint |
| `rebrand` | A new colour, hero look, font or logo |

`start-site` asks about your product, writes the answers to `.agents/site.md`, the brief later sessions read, and replaces the demo's content with yours. Where a fact is missing, it leaves a marked placeholder instead of making one up, and lists each one.

`pnpm validate` ends with `check:agent`, which checks the source and the build for missing words, scripts the Content Security Policy would block, broken links, placeholders and more, and says for each finding what to fix.
