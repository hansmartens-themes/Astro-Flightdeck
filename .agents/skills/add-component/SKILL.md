---
name: add-component
description: Add or customize a UI component in this site, following its CVA variants, design tokens, i18n and both colour modes. Use when asked to create a component, add a reusable UI element, or change how one of Velocity's components looks.
---

# Add a component

**First, read the Project notes in `AGENTS.md`.** They describe this theme's own conventions and take priority over the examples here.

## 1. Check whether it already exists

Read `.agents/components.md` first, before reading component source or creating anything. It lists every component Velocity ships, with its import path, props, variants, slots, an example, and notes on which component to use instead. Search it for `## <ComponentName>`. Every component listed there is installed in this theme.

- **Listed:** use it, following its entry in `.agents/components.md`. Read the source only if the entry doesn't answer your question.
- **A part of the theme's pages** (a hero, a section, a tile, a card, the closing band): use the theme's own in `src/components/site/` (`RocketHero`, `Section`, `SectionHead`, `ProofTile`) and `src/components/fx/` (`ClosingCta`, `ProjectCover`), which follow both modes and both hero looks.
- **Not there:** build it (steps 2 onward).

Import components by file path, such as `@/components/ui/data-display/Badge/Badge.astro`.

## 2. Choose where it goes

| What you're building | Location |
|----------------------|----------|
| A composition of existing components | `src/components/patterns/Name.astro` |
| A part of the site's own pages | `src/components/site/Name.astro` |
| A new standalone element with variants | `src/components/ui/<subcategory>/Name/` |
| A different look for one of Velocity's components | A wrapper in `patterns/`, or a change to the component itself |

A component built from existing components belongs in `patterns/`, even if it has props. Velocity's components accept `class`, so a wrapper can usually restyle one without editing it. Editing a component in `src/components/ui/` changes it everywhere it's used: check each place, in both modes.

Subcategories are listed under `categories.ui.subcategories` in `component-registry.json`. You don't need to add your own components to the registry.

## 3. Write a primitive

Create these files in `src/components/ui/<subcategory>/Name/`. Add `Name.tsx` only if the component must run in a React island. Astro is the default.

The folder and component use PascalCase, and the variants file uses camelCase: `PriceTag/priceTag.variants.ts`.

`name.variants.ts`:

```ts
import { cva, type VariantProps } from 'class-variance-authority';

export const nameVariants = cva('inline-flex items-center rounded-md border', {
  variants: {
    variant: {
      default: 'bg-secondary text-secondary-foreground border-border',
      brand: 'bg-brand-600 text-background border-transparent',
    },
    size: {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-3 py-1 text-sm',
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
});

export type NameVariants = VariantProps<typeof nameVariants>;
```

`Name.astro`:

```astro
---
import type { HTMLAttributes } from 'astro/types';
import { cn } from '@/lib/cn';
import { nameVariants, type NameVariants } from './name.variants';

interface Props extends HTMLAttributes<'div'>, NameVariants {}

const { variant, size, class: className, ...attrs } = Astro.props;
---

<div class={cn(nameVariants({ variant, size }), className)} {...attrs}>
  <slot />
</div>
```

Use a `<span>` root, with `HTMLAttributes<'span'>`, for anything that can appear inside text or a `<p>`.

`index.ts`:

```ts
export { default } from './Name.astro';
export { nameVariants, type NameVariants } from './name.variants';
```

## 4. Follow the project rules

- **Styling:** use semantic classes and the brand scale (`bg-brand-600`, `text-brand-700`, `dark:text-brand-300`), never raw colours or a hue of your own, so a new brand colour reaches the component. Always merge `class` through `cn()` and spread `...attrs` onto the root element.
- **Dark grounds:** inside the hero, the footer and anything with `dark rk-dark-scope`, the dark-mode colours apply in light mode too; check the component there.
- **Strings:** use `const t = useTranslations(getLocale(Astro))`, with `useTranslations` and `getLocale` imported from `@/i18n`. Prefer props or slots for content. Add fixed strings such as `aria-label` text to all four files in `src/i18n/translations/`, not `src/i18n/ui.ts`.
- **Links:** pass internal URLs through `localizePath`.
- **Scripts:** a bundled `<script>` is safe under CSP. Never use `onclick` or similar attributes. Guard against double init, call `init()` directly, and also listen for `astro:after-swap`.
- **Accessibility:** use native elements first. Interactive parts need an accessible name, keyboard support and a visible focus ring (`focus-visible:ring-2 focus-visible:ring-ring`).
- **Motion:** use CSS transitions and animations so the global `prefers-reduced-motion` rule covers them. Check the media query in any JavaScript animation.

## 5. Verify

1. Use the component on a real page. Unused components aren't tested.
2. Run `pnpm validate`.
3. Run `pnpm build && pnpm test:e2e`, which catches axe and CSP failures. If Playwright has no browser, run `npx playwright install chromium`.
4. Look at it in light and dark mode, on a desktop and a phone width.
