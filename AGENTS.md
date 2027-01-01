# AGENTS.md

Personal site for Ayush Pai — https://ayushpai.com (GitHub Pages).

## Stack

- Next.js App Router (`next@16`), React 19, TypeScript.
- Static export: `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`.
- Tailwind CSS v4 compiled with `@tailwindcss/turbopack` — never add the Play CDN (`cdn.tailwindcss.com`).
- GitHub Pages deploys `out/` from `main` via `.github/workflows/deploy.yml`.

## Files

- `app/layout.tsx` — root layout: metadata, theme-init script, reveal-ready script, Google Fonts.
- `app/globals.css` — Tailwind import, class-based dark variant, shared site CSS.
- `app/(site)/layout.tsx` — shared chrome (`SiteShell`) for all site routes: header, sidebar, footer, loader, overlays, toasts.
- `app/(site)/page.tsx` — home route (hero only), renders `components/Hero.tsx`.
- `app/(site)/<section>/page.tsx` — one page per section: `/about`, `/links`, `/projects`, `/events`, `/competitions`, `/certificates`, `/pay-it-forward`, `/testimonials`, `/ignite`, `/dotfiles`, `/ap`, `/cake-lover`.
- `components/` — client components: `SiteShell`, `SiteContext`, `Nav`, `Sections`, `Hero`, `Cards`, `Overlays`, `TiltCard`, `PageContainer`, `Icons`, `PageLoader`.
- `data/site.ts` — content arrays (`projects`, `events`, `competitions`, `certificates`, `payItForward`, `testimonials`) plus `categoryLabels` and `projectRevealVariants`.
- `lib/site.ts` — `safeUrl`, `projectSlug`, `navSections`, path helpers, shared pill/button class strings, GitHub icon paths.
- `app/(site)/projects/[slug]/page.tsx` — static project info pages (`generateStaticParams`) inside the shared site chrome.
- `app/not-found.tsx` + `app/not-found.css` — standalone 404 page (no site chrome) in the site theme; only link is Back Home.
- `images/` — real assets at repo root. `public/images` is a symlink to `../images` so `/images/*` URLs keep working; `scripts/postbuild.mjs` copies real images, `CNAME`, and `.nojekyll` into `out/`.
- `CNAME` — kept at repo root and copied into `out/` after build.

## Commands

```sh
npm install         # once
npm run dev         # dev server
npm run build       # next build + postbuild copy into out/
npm run preview     # serve out/ locally
npm run lint        # eslint
```

Never commit `out/` or `.next/`; both are gitignored. Commit regenerated source, not build output.

## Conventions

- Page sections (in order): `/about`, `/links`, `/projects`, `/events`, `/competitions`, `/certificates`, `/pay-it-forward`, `/testimonials`, `/ignite`, `/dotfiles`, `/ap`, `/cake-lover`. Nav links live in `NavList` in `components/Nav.tsx`; keep `navSections` in `lib/site.ts`, section pages, and command palette entries in `components/Overlays.tsx` in sync. Section components live in `components/Sections.tsx`.
- Projects are the single source of truth in `projects` in `data/site.ts`. `ProjectCard` renders cards into `#projectsGrid`; filter categories are derived from project categories (`game`/`tool`/`fun`/`book`, labels in `data/site.ts`). Project objects: `name`, `blurb`, `url`, `github`, `action`, `category`, `icon` (raw SVG inner markup), and `info` (`about`, `highlights`, `tech`, optional `controls` key/action pairs). For playable/site projects, prefer the GitHub Pages URL (`https://ayushkpai.github.io/<repo>`) and set `github` to the repo URL.
- Project info links use `/projects/<slug>/` (slug via `projectSlug`).
- Project blurbs: write short, catchy copy in the site's voice; do not copy GitHub repo descriptions.
- Cake Lover section: use the BriBooks-hosted cover image URL; do not download a local copy unless asked. Do not hardcode Bribooks rating/appreciation counts.
- Cards: `rounded-2xl card-copy border border-black p-6`, wrapped in `TiltCard` (`tilt-card` / `tilt-card-inner`). Cards are not clickable; actions are pill buttons/links. External links use `target="_blank"` with `rel="noopener noreferrer"`.
- Buttons use the shared pill style in `lib/site.ts` (`projectPillClass`, `copyPillButtonClass`) with pink (`#eb58e3`) hover and `dark:` equivalents.
- Copy buttons use `.copy-link-btn` with `data-copy-url`; optional `data-copy-toast` and `data-tooltip`. Reuse the delegated copy handler and toast in `components/SiteShell.tsx`.
- Dark mode: class strategy on `<html>`, toggled via `#themeToggle`, persisted in `localStorage` under `theme`. Tailwind v4 class dark mode requires `@custom-variant dark (&:where(.dark, .dark *));` in `app/globals.css`.
- Overlays: GitHub sheet (`#githubBackdrop`/`#githubSheet`), mobile nav drawer (`#mobileNavBackdrop`/`#mobileNavDrawer`), project filter drawer (`#projectFilterBackdrop`/`#projectFilterDrawer`), command palette (`#command`), lightbox (`#lightbox`), laptop modal (`#laptopModal`), toasts (`#toastContainer`), page loader (`#pageLoader`). Z-index ladder: scroll progress `z-[60]`, backdrops `z-[70]`, sheets/drawer/command/modal/lightbox `z-[80]`, toasts `z-[90]`, loader `z-[100]`.
- Scroll reveal uses `data-reveal` (`heading`, `up`, `left`, `right`, `zoom`, `blur`, `tilt`, `pop`) with `reveal-ready` on `<html>`; animations use `0.9s cubic-bezier(0.22, 1, 0.36, 1)` and are disabled under `prefers-reduced-motion`.
- Command palette (`Cmd/Ctrl+K`) opens any section or project link; entries are in `components/Overlays.tsx`.
- Scrollbars are intentionally hidden; `#scrollHint` fades out past 60% viewport height.
- Copy is the owner's own: "Rubix" (not "Rubik's") is intentional — never correct it.
- Keep `app/globals.css` for shared styles; 404 styles are scoped under `.not-found-page`.
- When mapping lists with potentially repeated names (e.g. events), keys must include date/index.

## Git

- Do not commit unless explicitly asked. "commit" means commit the current changes; "checkout" means discard them.
- `git checkout .` — discard all local modifications and untracked files, returning the working tree to the last committed state on the current branch.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
