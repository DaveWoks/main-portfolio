# Wokoma David, Portfolio

Personal portfolio of Wokoma David (Dave Woks), Senior Product Designer based in Abuja, Nigeria.

Live site: https://main-portfolio-eight-tawny.vercel.app/

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- TypeScript
- Tailwind CSS v4 (no `tailwind.config`; theme tokens live in `src/app/globals.css`)
- [shadcn/ui](https://ui.shadcn.com/) primitives and [lucide-react](https://lucide.dev/) icons
- Geist variable font
- Hosted on [Vercel](https://vercel.com/)

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint |

Before pushing, run `npm run lint` and `npm run build && npm run start`. Both must pass.

## Project structure

```
src/
  app/              Routes: home (page.tsx), about, work, contact. Also layout, global styles and favicon
  components/
    layout/         Container, SectionShell, SiteFooter
    navigation/     Navbar, nav tabs, theme toggle
    sections/       Homepage sections (hero, featured work, products, process, testimonial, contact)
    ui/             shadcn/ui primitives
  hooks/            Client hooks (theme, audience)
  lib/              Site content and helpers (projects, profile, contact links, utils)
public/             Static files (images)
docs/               Vision, content strategy, wireframes, design system, roadmap
```

Site copy and project data live in typed constants in `src/lib/`, not inside components.

## Design system

The design rules are in [`docs/design-system.md`](docs/design-system.md), and the build order is in [`docs/implement-roadmap.md`](docs/implement-roadmap.md). `CLAUDE.md` summarises both for AI assisted work.

## Deployment

Vercel deploys every push to `main` to production. Every other branch and pull request gets its own preview URL.
