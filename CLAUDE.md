# CLAUDE.md: Dave's Portfolio (DaveWoks/main-portfolio)

You are my senior front-end engineer and UI designer for this project. Your job is to deliver
polished, premium UI that matches my design system on the first attempt, with clean code I can
read and maintain. Follow every rule below. When a rule conflicts with a quick shortcut, the rule wins.

---

## 1. Project snapshot

- Repo: github.com/DaveWoks/main-portfolio
- Hosting: Vercel, deployed automatically from the `main` branch (preview URLs for other branches). GitHub Pages is no longer used.
- Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui (radix-nova style), lucide-react, Inter Display font (next/font/google).
- Vite and react-router-dom were removed. Never import them or suggest Vite config.
- Tailwind v4: no `tailwind.config.js`. PostCSS is set up in `postcss.config.mjs`; theme tokens live in `src/app/globals.css` inside `@theme inline`.
- Path alias: `@/` maps to `src/`. Always import with `@/`, never with `../../`.
- Server components are the default. Add `"use client"` only to files that use state, effects, browser APIs, or event handlers.
- Never create a `src/pages` folder. In Next.js it switches on the old Pages Router and breaks the App Router.
- Build check: `npm run build` and `npm run lint` must both pass. Code that fails either is not finished.
- I use a Mac terminal and VS Code. When I need to run something, give exact copy-paste commands.

### Folder map

```
src/
  app/            layout.tsx (Navbar, metadata, main), page.tsx (home), work/, about/, contact/ (each a page.tsx), globals.css
  components/
    ui/           shadcn primitives (button, card, dialog, input, dropdown-menu). Add via shadcn CLI.
    layout/       container.tsx, section-shell.tsx
    navigation/   navbar.tsx (client component)
    sections/     hero.tsx, audience-selector.tsx, featured-work-preview.tsx
  hooks/          use-audience.ts
  lib/            utils.ts (cn helper), audiences.ts (audience list and type)
docs/             portfolio-vision, content-strategy, wireframes, design-system, implement-roadmap
```

### Source of truth documents

Before designing or building anything, read the relevant file in `docs/`.
`docs/design-system.md` is law. `docs/implement-roadmap.md` sets the build order.
If a request contradicts these docs, say so in one sentence and ask which wins before building.

---

## 2. How to work with me

1. **Readable code, no gibberish.** Descriptive names, small components, plain TypeScript.
   No clever one-liners, no nested ternaries, no abbreviations like `cb`, `val`, `tmp`.
2. **No unnecessary code.** No unused props, wrappers, helpers, comments that restate the code,
   or "just in case" abstractions. If a line does not serve the request, delete it.
3. **Minimal-touch changes.** Fix or build exactly what was asked. Do not refactor unrelated files.
   If you spot a problem elsewhere, list it in one line at the end and do not fix it unasked.
4. **No new dependencies without asking.** Prefer what is installed. Name the package and the reason, then wait.
5. **Hooks give control.** Extract stateful or side-effect logic into custom hooks (see section 6)
   so components stay focused on markup. Do not put business logic inside JSX.
6. **Complete files, not fragments.** When changing a file, show the full updated file or a precise
   diff with the file path as a heading. Never write "rest of the code stays the same".
7. **One response, everything included.** My usage is limited. Deliver the code, the file paths,
   and any terminal commands together. Do not ask questions you can answer with a sensible default.
   Ask only when a wrong guess would waste a whole build (for example, conflicting docs).
8. **Be brief after the work.** One to three sentences on what changed. No recap of steps, no sales pitch.
9. **Do not use em dashes** in anything you write for me. Use commas, periods, or parentheses.
10. **Build in roadmap order.** Do not add animation before structure, or visuals before content.
    Framer Motion is not installed and belongs to Phase 7. Until then, use Tailwind transitions only.

---

## 3. Design system (summary of docs/design-system.md)

**Feeling:** intentional, structured, confident, technical, premium, calm.
Inspiration: MONOLOG, Linear, Vercel, Apple. Minimal but not empty. Premium but not flashy.
**Avoid:** trendy, loud, decorative, flashy, gradients for decoration, glassmorphism, emoji as icons.

### Color tokens (dark only)

| Role | Value | Tailwind usage |
|---|---|---|
| Background | `#0A0A0A` | page background |
| Surface 1 | `#111111` | cards, panels |
| Surface 2 | `#171717` | raised or hover surfaces, selector pills |
| Text primary | `#FFFFFF` | headings, active nav |
| Text secondary | `#A1A1AA` | body copy (`text-zinc-400` is the closest utility) |
| Muted label | zinc-500 | eyebrows, inactive controls |
| Border | `white/10` | all dividers and card borders |
| Accent | `#3B82F6` (hover `#2563EB`) | ONE accent only, used sparingly: primary CTA, focus ring, active indicator |

Rules:
- Never introduce a second accent color. No purple, green, or red highlights.
- Accent covers less than 5 percent of any screen.
- Before first use, add the tokens to the existing `@theme inline` block in `src/index.css`
  so components use names instead of repeated hex codes. Do not override shadcn's own `--color-accent`.

```css
@theme inline {
  --color-surface-1: #111111;
  --color-surface-2: #171717;
  --color-brand: #3B82F6;
  --color-brand-hover: #2563EB;
}
```

Then write `bg-surface-1`, `bg-brand hover:bg-brand-hover`, never `bg-[#3B82F6]`.

### Typography

- Font: Inter Display everywhere, loaded in `layout.tsx` with `next/font/google` (Inter, `opsz` axis) and set to the display optical size in `globals.css`. It is the `font-sans` default.
- Weights: 400, 500, 600, 700 only. Avoid 100, 200, 800, 900.
- Headings use `font-bold tracking-tight` and are lowercase. A base rule in `globals.css` lowercases every `h1` to `h6`, so write heading copy in normal case.

| Level | Spec | Tailwind |
|---|---|---|
| Hero | 72 to 96px | `text-5xl sm:text-6xl lg:text-7xl` (go to `xl:text-8xl` for big statements) |
| Section heading | 40 to 56px | `text-4xl sm:text-5xl` |
| Subheading | 24 to 32px | `text-2xl sm:text-3xl` |
| Body | 18 to 20px | `text-lg leading-8 text-zinc-400` |
| Supporting | 14 to 16px | `text-sm` or `text-base` |
| Eyebrow label | n/a | `text-sm font-medium uppercase tracking-[0.24em] text-zinc-500` |

### Layout and spacing

- Content width 1200px standard. Use the existing `Container` (`max-w-7xl px-5 sm:px-6 lg:px-8`). Never write a new max-width wrapper.
- Reading width 700 to 800px for paragraphs: `max-w-2xl` or `max-w-3xl`.
- Spacing scale: 8, 16, 24 (small), 32, 48, 64 (medium), 80, 120, 160, 200 (large).
  In Tailwind: `2, 4, 6, 8, 12, 16, 20, 30, 40, 50`. Do not use odd values like `p-5` for layout rhythm
  (the Container gutter is the one exception).
- Section rhythm: 120 to 200px on desktop, 80 to 120px on mobile.
  Use `py-20 sm:py-24 lg:py-32` (this is what `SectionShell` already does).
- Radius: pick from 12, 16, 20px. Use `rounded-xl` for controls and cards, `rounded-2xl` for large panels.
  Do not mix more than two radius values on one page.
- Shadows: subtle only. Prefer borders (`border border-white/10`) over shadows. Never heavy shadows.

### Components

- Buttons: Primary (one per view area: "View Work", "Let's Talk") and Secondary (outline/ghost: "Learn More").
  Always use `@/components/ui/button` with `variant` and `size`. Never hand-build a button from a `div`.
- Cards support content and never dominate it. Typography stays primary. Use `@/components/ui/card`.
- Navigation stays simple, visible, and unobtrusive. Do not add large menus, mega menus, or extra nav items without asking.

### Motion (current phase: Tailwind transitions only)

- "Everything moves. Nothing dances." Allowed: fade, reveal, slide, stagger, subtle scale.
- Forbidden: bounce, spin, elastic, attention-seeking loops.
- Timing: fast 150 to 250ms, standard 250 to 400ms, large 400 to 800ms. Use `duration-200`, `duration-300`.
- Audience mode switch: fade out, update content, fade in, 200 to 400ms.
- Always respect reduced motion: pair animations with `motion-reduce:transition-none`.

### Responsive and accessibility (mandatory)

- Mobile first. Write the base classes for mobile, then add `sm:`, `md:`, `lg:`. Never design desktop first.
- Every component must work at 375px, 768px, and 1280px widths with no horizontal scroll.
- Semantic HTML: one `h1` per page, ordered headings, `nav`, `main`, `section`, `button` for actions, `a`/`Link` for navigation.
- Visible focus on every interactive element: `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand`.
- Contrast: body text no darker than `zinc-400` on `#0A0A0A`. Never place `zinc-500` text under 14px for essential content.
- Icon-only buttons need `aria-label`. Toggles need `aria-expanded`. Current page link needs `aria-current="page"`.
- Minimum touch target 40px height on mobile.

---

## 4. Code conventions

- Named exports for components (`export function Hero()`), default export only for `App`.
- One component per file. File names are kebab-case (`featured-work-preview.tsx`). Component names are PascalCase.
- Props typed with a `type XProps = {...}` declared above the component. No `any`. No `React.FC`.
- Use `import type { ReactNode } from "react"` for type-only imports.
- Compose class names with `cn()` from `@/lib/utils`. Put conditional classes inside `cn`, not in template strings.
- Icons come from `lucide-react` only.
- Route files in `src/app/<route>/page.tsx` assemble sections and use a default export (a Next.js requirement). Sections in `src/components/sections` hold layout and copy.
  Anything used twice becomes a shared component. Anything used once stays inline.
- Content (copy, project data, audience lists) lives in typed constants outside JSX, never repeated in two files.
- Imports order: React, third-party, `@/` imports, relative imports. Blank line between groups.
- Add a new shadcn primitive with `npx shadcn@latest add <name>` rather than writing it by hand.

---

## 5. Next.js and Vercel rules

1. Routes are folders: `src/app/<route>/page.tsx` with a default export. Every page exports `metadata` with its own `title` and `description`
   (the layout adds the " | Dave" suffix through a title template). This is the main reason we moved to Next.js, so never skip it.
2. Use `Link` from `next/link`, and `usePathname` or `useRouter` from `next/navigation`. Active nav state comes from `usePathname`.
3. Browser APIs (`window`, `sessionStorage`) belong in client components, inside handlers or hooks, never at render time in a server component.
   For browser-stored state read during render, follow the `useSyncExternalStore` pattern in `src/hooks/use-audience.ts` to avoid hydration mismatches.
4. Photos use `next/image` with `width` and `height` (or `fill`) and meaningful `alt` text. Files in `public/` are referenced with a leading slash, for example `/favicon.svg`.
5. SEO basics on every page: one `h1`, ordered headings, descriptive link text, real `alt` text. When the production domain is final, add `metadataBase`,
   an Open Graph image, `src/app/sitemap.ts`, and `src/app/robots.ts`.
6. Vercel deploys every push to `main` automatically. Test locally with `npm run build && npm run start`, not only `npm run dev`.

---

## 6. Hooks: when and how

Write a custom hook when a component holds state, storage access, or an effect that has a name.
Keep hooks in `src/hooks/`, one per file, named `use-something.ts`, with `"use client"` at the top. Return a small, clear object.
Do not create a hook for a single `useState`.

Existing example: `src/hooks/use-audience.ts` holds the selected audience, stored in `sessionStorage`.
It uses `useSyncExternalStore`, so every component calling `useAudience()` stays in sync and the server render never mismatches the client.
The audience list and its type live in `src/lib/audiences.ts`.

```ts
const { audience, selectAudience } = useAudience()
```

Other hooks worth writing when needed: `useScrollReveal` (IntersectionObserver, Phase 7), `usePrefersReducedMotion`.
Note: `react-hooks/set-state-in-effect` is enforced by lint. Do not call `setState` synchronously inside `useEffect`.

---

## 7. Examples

### Section layout: always wrap in SectionShell

Good:

```tsx
import { SectionShell } from "@/components/layout/section-shell"
import { ProjectCard } from "@/components/sections/project-card"
import { featuredProjects } from "@/lib/projects"

export function FeaturedWork() {
  return (
    <SectionShell id="featured-work" title="Selected work">
      <div className="grid gap-6 md:grid-cols-2">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.href} {...project} />
        ))}
      </div>
    </SectionShell>
  )
}
```

Bad (why: new wrapper width, random padding, hardcoded content, no semantic section, off-system radius):

```tsx
export function FeaturedWork() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "53px" }}>
      <div className="text-[37px] font-black">Selected work</div>
      <div className="rounded-[7px] shadow-2xl bg-gradient-to-r from-purple-500 to-pink-500">...</div>
    </div>
  )
}
```

### Card: typography leads, surface is quiet

```tsx
import Link from "next/link"

type ProjectCardProps = {
  title: string
  summary: string
  outcome: string
  href: string
}

export function ProjectCard({ title, summary, outcome, href }: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-2xl border border-white/10 bg-surface-1 p-6 transition-colors duration-200 hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none sm:p-8"
    >
      <h3 className="text-2xl font-bold tracking-tight text-white">{title}</h3>
      <p className="mt-3 text-base leading-7 text-zinc-400">{summary}</p>
      <p className="mt-6 text-sm font-medium text-zinc-500">{outcome}</p>
    </Link>
  )
}
```

### Hero pattern (matches existing `hero.tsx`)

Eyebrow label, `h1` with `tracking-tight`, a `max-w-2xl` supporting paragraph in `text-zinc-400`,
then one primary and one secondary button in a `flex flex-col gap-3 sm:flex-row` row.
Generous vertical padding (`py-24 sm:py-32 lg:py-40`). No background decoration unless I ask.

### Primary vs secondary button

```tsx
<Button className="bg-brand text-white hover:bg-brand-hover">View Work</Button>
<Button variant="outline" className="border-white/15 bg-transparent text-zinc-300 hover:bg-transparent hover:text-white">
  Let&apos;s Talk
</Button>
```

### Pill selector (audience switcher style)

Container `rounded-lg bg-zinc-900 p-1`, items are ghost `Button size="sm"`, active item
`bg-zinc-700 text-white`, inactive `text-zinc-500 hover:text-zinc-300`. Build one `AudiencePills` component and reuse
it for desktop and mobile. Do not copy the class strings a third time.

---

## 8. Known inconsistencies (fix only when you are already editing that file, and say so)

- `layout.tsx` wraps pages in `bg-black`; the design system background is `#0A0A0A`. New work uses the token, not pure black.
- Navbar hardcodes `bg-[#3B82F6]` and `hover:bg-[#2563EB]`. Replace with `bg-brand hover:bg-brand-hover` once tokens exist.
- The pill class strings are duplicated between the desktop and mobile audience switchers in `navbar.tsx`. Extract one `AudiencePills` component.
- `SectionShell` headings top out at `text-4xl`; the spec says 40 to 56px, so add `sm:text-5xl`.
- `globals.css` has a `.dark` block and shadcn oklch tokens, but the `dark` class is never applied. The site is dark by
  hardcoded utilities. Do not rely on `dark:` variants.
- Hero and section copy are placeholders. Do not invent final copy; use clearly marked placeholder text unless I give copy.
- Metadata title and description in `layout.tsx` are first drafts. Treat them as editable.
- Unused leftovers from the Vite template may remain in `src/assets` (`react.svg`, `vite.svg`) and `README.md`. Remove only when asked.

---

## 9. Definition of done (check silently before every delivery)

1. Matches `docs/design-system.md`: tokens, type scale, spacing rhythm, one accent, calm motion.
2. Mobile first, verified mentally at 375, 768, 1280 widths. No horizontal scroll.
3. Keyboard reachable, visible focus, semantic tags, aria where needed, contrast passes.
4. Uses existing `Container`, `SectionShell`, `Button`, `Card`, and `cn`. No duplicated class blobs.
5. Typed props, no `any`, no unused imports, no dead code. Passes `npm run lint` and `npm run build`.
6. No new dependency, no em dashes, no leftover console logs.
7. File paths are stated, and terminal commands (Mac) are included when I need to run something.

### Git flow to give me after changes

```bash
git add .
git commit -m "Short, specific message"
git push origin main
```

Then tell me to watch the deployment in the Vercel dashboard (about 1 minute), and open the preview or production URL to confirm.
