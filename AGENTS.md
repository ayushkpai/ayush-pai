# AGENTS.md

Personal site for Ayush Pai — https://ayushpai.com (GitHub Pages, `main` branch).

## Stack

- Plain static HTML, no framework, no runtime build step for deploy. Pushing to `main` publishes.
- Tailwind CSS v3 is compiled locally to `styles.css` — never add the Play CDN (`cdn.tailwindcss.com`) back.

## Files

- `index.html` — the whole site: markup, inline `<style>`, inline `<script>`, overlays, and theme controls.
- `404.html` — self-contained 404 page in the site's theme (inline CSS, logo, gradient `404`, single `Back Home` link); no redirect, no build dependency. Only link on the page must be Back Home.
- `images/` — assets referenced by `index.html`.
- `src/input.css`, `tailwind.config.js` — Tailwind source; output is `styles.css`.

## Commands

```sh
npm install         # once
npm run build:css   # rebuild styles.css after editing classes
npm run watch:css   # rebuild on save while developing
```

Commit the regenerated `styles.css` with any HTML class change, otherwise the deployed page uses stale styles. `build:css` also stamps the stylesheet link with `styles.css?v=<hash>` so browsers fetch the new file.

## Conventions

- Keep the page as a single `index.html` with inline CSS/JS unless asked to split it.
- Page sections (in order): `#about`, `#links`, `#projects`, `#ap`, `#cake-lover`. The desktop sidebar is `#pageNav`; the mobile drawer (`#mobileNavDrawer`) clones its contents into `#mobileNavList` after projects render. Keep nav links/hashes in sync when adding/removing sections.
- Projects are the single source of truth in the `projects` array in `index.html`. `renderProjects()` renders cards into `#projectsGrid`; filters render from project categories (`game`/`tool`/`book`, labels in `initProjectFilters()`). Project objects: `name`, `blurb`, `url`, `github`, `action`, `category`, `icon` (raw SVG inner markup), and `info` (`about`, `highlights`, `tech`, optional `controls` key/action pairs) for the project info modal. For playable/site projects, prefer the GitHub Pages URL (`https://ayushkpai.github.io/<repo>`) and set `github` to the repo URL.
- Project blurbs: write short, catchy copy in the site's voice; do not copy GitHub repo descriptions.
- Cake Lover section: use the BriBooks-hosted cover image URL; do not download a local copy unless asked. Do not hardcode Bribooks rating/appreciation counts.
- Cards: `rounded-2xl card-copy border border-black p-6`. Cards are not clickable; actions are pill buttons/links. External links use `target="_blank"` with `rel="noopener noreferrer"`.
- Buttons use the shared pill style: `rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 ...` with pink (`#eb58e3`) hover and `dark:` equivalents.
- Copy buttons use `.copy-link-btn` with `data-copy-url`; optional `data-copy-toast` and `data-tooltip` (default tooltip restored after copy). Reuse the existing delegated copy handler/toast.
- Dark mode: `class` strategy on `<html>`, toggled by `#themeToggle`, persisted in `localStorage` under `theme`.
- Overlays: GitHub sheet (`#githubBackdrop`/`#githubSheet`), mobile nav drawer (`#mobileNavBackdrop`/`#mobileNavDrawer`), project info modal (`#projectInfoModal`), command palette (`#command`), toasts (`#toastContainer`), page loader. Z-index ladder: scroll hint `z-50`, backdrops `z-[70]`, sheets/drawer/command/modal `z-[80]`, toasts `z-[90]`, loader `z-[100]`. Keep `anyOverlayOpen()` aligned with overlay visibility checks.
- Scroll reveal uses `data-reveal` (`heading`, `up`, `left`, `right`, `zoom`, `blur`, `tilt`, `pop`) with `initScrollReveal()`; animations use `0.9s cubic-bezier(0.22, 1, 0.36, 1)` and are disabled under `prefers-reduced-motion`.
- Command palette (`Cmd/Ctrl+K`) searches desktop nav links (`#pageNav a`).
- Scrollbars are intentionally hidden; `#scrollHint` fades out at page bottom.
- Copy is the owner's own: "Rubix" (not "Rubik's") is intentional — never correct it.

## Git

- Do not commit unless explicitly asked. "commit" means commit the current changes; "checkout" means discard them.
- `git checkout .` — discard all local modifications and untracked files, returning the working tree to the last committed state on the current branch.
