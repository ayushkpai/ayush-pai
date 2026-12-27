// Generates the paiandco-style modal info pages in projects/ from the shared
// projects array in index.html. Run after editing project data or this
// template: `npm run build:projects`.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";

const indexHtml = await readFile("index.html", "utf8");
const startMarker = "        const projects = [";
const endMarker =
  "\n        ];\n\n        // The project data above is authored by hand";
const start = indexHtml.indexOf(startMarker);
const end = indexHtml.indexOf(endMarker, start);
if (start === -1 || end === -1) {
  throw new Error("Could not find the projects array in index.html");
}
const arrayLiteral = indexHtml.slice(
  start + "        const projects = ".length,
  end + "\n        ]".length,
);
const projects = vm.runInNewContext(`(${arrayLiteral})`);

function projectSlug(name) {
  return String(name == null ? "" : name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url) {
  const value = String(url == null ? "" : url).trim();
  return /^(https?:\/\/|\/|#)/i.test(value) ? value : "#";
}

const categoryLabels = { game: "Game", tool: "Tool", book: "Book" };

function renderProjectPage(project) {
  const info = project.info || {};
  const categoryLabel = categoryLabels[project.category] || "Project";
  const name = escapeHtml(project.name);
  const blurb = escapeHtml(project.blurb || "");
  const about = escapeHtml(info.about || "");
  const action = escapeHtml(project.action || "Open project");
  const url = escapeHtml(safeUrl(project.url));

  const highlights = (info.highlights || []).filter(Boolean);
  const tech = (info.tech || []).filter(Boolean);
  const controls = (info.controls || []).filter(
    (control) => control && control.keys && control.keys.length,
  );

  const githubLink = project.github
    ? `
            <a
              class="btn-icon"
              href="${escapeHtml(safeUrl(project.github))}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open ${name} on GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
              </svg>
            </a>`
    : "";

  const highlightsSection = highlights.length
    ? `
          <section class="section">
            <h2 class="section-label">Highlights</h2>
            <ul class="highlights">
              ${highlights
                .map((highlight) => `<li>${escapeHtml(highlight)}</li>`)
                .join("\n              ")}
            </ul>
          </section>`
    : "";

  const techSection = tech.length
    ? `
          <div class="section">
            <h2 class="section-label">Built with</h2>
            <div class="chips">
              ${tech
                .map((label) => `<span class="chip">${escapeHtml(label)}</span>`)
                .join("\n              ")}
            </div>
          </div>`
    : "";

  const controlsSection = controls.length
    ? `
          <div class="section controls-section">
            <h2 class="section-label">Controls</h2>
            <ul class="controls">
              ${controls
                .map((control) => {
                  const keys = (Array.isArray(control.keys) ? control.keys : [control.keys])
                    .filter(Boolean)
                    .map((key) => `<kbd>${escapeHtml(key)}</kbd>`)
                    .join("");
                  return `<li><span class="keys">${keys}</span><span class="control-action">${escapeHtml(
                    control.action || "",
                  )}</span></li>`;
                })
                .join("\n              ")}
            </ul>
          </div>`
    : "";

  const sideSection =
    techSection || controlsSection
      ? `
        <div class="section-stack">${techSection}${controlsSection}
        </div>`
      : "";

  const details =
    highlightsSection || sideSection
      ? `
        <div class="info-grid fade-in" style="animation-delay: 0.28s">${highlightsSection}${sideSection}
        </div>`
      : "";

  const aboutBlock = about
    ? `
        <p class="about fade-in" style="animation-delay: 0.24s">${about}</p>`
    : "";

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${name} — Ayush Pai</title>
    <meta name="description" content="${blurb || escapeHtml(info.about || `${project.name} by Ayush Pai`)}" />
    <meta name="theme-color" content="#f5f4fb" />
    <link rel="icon" type="image/png" href="../images/logo.png" />
    <link rel="apple-touch-icon" href="../images/logo.png" />
    <script>
      (function () {
        var stored = null;
        try {
          stored = localStorage.getItem("theme");
        } catch (e) {}
        var dark =
          stored === "dark" ||
          (stored !== "light" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);
        if (dark !== false) document.documentElement.classList.add("dark");
        var themeMeta = document.querySelector('meta[name="theme-color"]');
        if (themeMeta) themeMeta.content = dark !== false ? "#0e0d1a" : "#f5f4fb";
      })();
    </script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap"
      rel="stylesheet"
    />
    <style>
      :root {
        --bg: #f5f4fb;
        --ink: #18181b;
        --ink-strong: #000000;
        --muted: #52525b;
        --eyebrow: #5966cc;
        --indigo: #5966cc;
        --pink: #eb58e3;
        --glow-a: rgba(89, 102, 204, 0.16);
        --glow-b: rgba(235, 88, 227, 0.12);
        --glass-border: rgba(255, 255, 255, 0.72);
        --glass-bg-a: rgba(255, 255, 255, 0.8);
        --glass-bg-b: rgba(255, 255, 255, 0.56);
        --glass-shadow:
          0 8px 32px rgba(89, 102, 204, 0.2),
          inset 0 1px 0 rgba(255, 255, 255, 0.9);
        --hover-bg: rgba(24, 24, 27, 0.05);
        --dot: #5966cc;
        --chip-bg: rgba(89, 102, 204, 0.07);
        --chip-border: rgba(89, 102, 204, 0.35);
        --chip-color: #5966cc;
        --kbd-bg: rgba(24, 24, 27, 0.04);
        --kbd-line: rgba(24, 24, 27, 0.15);
        --close-border: rgba(24, 24, 27, 0.12);
      }
      .dark {
        --bg: #0e0d1a;
        --ink: #e4e4e7;
        --ink-strong: #ffffff;
        --muted: #a1a1aa;
        --eyebrow: #c4b5fd;
        --indigo: #8c97ea;
        --pink: #eb58e3;
        --glow-a: rgba(140, 151, 234, 0.18);
        --glow-b: rgba(235, 88, 227, 0.14);
        --glass-border: rgba(255, 255, 255, 0.18);
        --glass-bg-a: rgba(255, 255, 255, 0.12);
        --glass-bg-b: rgba(255, 255, 255, 0.04);
        --glass-shadow:
          0 8px 32px rgba(0, 0, 0, 0.35),
          inset 0 1px 0 rgba(255, 255, 255, 0.18);
        --hover-bg: rgba(255, 255, 255, 0.1);
        --dot: #c4b5fd;
        --chip-bg: rgba(255, 255, 255, 0.05);
        --chip-border: rgba(255, 255, 255, 0.12);
        --chip-color: #c4b5fd;
        --kbd-bg: rgba(255, 255, 255, 0.06);
        --kbd-line: rgba(255, 255, 255, 0.15);
        --close-border: rgba(255, 255, 255, 0.1);
      }
      *,
      *::before,
      *::after {
        box-sizing: border-box;
      }
      html {
        height: 100%;
        scrollbar-width: none;
        -ms-overflow-style: none;
      }
      *::-webkit-scrollbar {
        display: none;
      }
      body {
        min-height: 100%;
        margin: 0;
        color: var(--ink);
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background:
          radial-gradient(ellipse at 50% 0%, var(--glow-a), transparent 55%),
          radial-gradient(ellipse at 92% 100%, var(--glow-b), transparent 55%),
          var(--bg);
        background-attachment: fixed;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }
      ::selection {
        background-color: #5966cc;
        color: #ffffff;
      }
      .dark ::selection {
        background-color: #eb58e3;
        color: #141225;
      }
      a {
        color: inherit;
      }
      .page-backdrop {
        position: fixed;
        inset: 0;
        z-index: 0;
      }
      .stage {
        position: relative;
        z-index: 10;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        min-height: 100dvh;
        padding: 20px;
        pointer-events: none;
      }
      .modal {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 32rem;
        max-height: calc(100vh - 40px);
        max-height: calc(100dvh - 40px);
        overflow: hidden;
        border-radius: 24px;
        pointer-events: auto;
        animation: modalIn 0.2s ease-out;
      }
      .glass {
        border: 1px solid var(--glass-border);
        background: linear-gradient(135deg, var(--glass-bg-a), var(--glass-bg-b));
        -webkit-backdrop-filter: blur(24px) saturate(160%);
        backdrop-filter: blur(24px) saturate(160%);
        box-shadow: var(--glass-shadow);
      }
      @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
        .glass {
          background: rgba(255, 255, 255, 0.96);
        }
        .dark .glass {
          background: #141225;
        }
      }
      .modal-body {
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding: 28px;
      }
      .close-x {
        position: absolute;
        top: 20px;
        right: 24px;
        z-index: 2;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 9999px;
        color: var(--muted);
        font-size: 1.75rem;
        line-height: 1;
        text-decoration: none;
        transition:
          color 0.2s ease,
          background-color 0.2s ease;
      }
      .close-x:hover,
      .close-x:focus-visible {
        outline: none;
        background: var(--hover-bg);
        color: var(--ink-strong);
      }
      .eyebrow {
        margin: 0;
        padding-right: 2.25rem;
        color: var(--eyebrow);
        font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.25em;
        text-transform: uppercase;
      }
      .title {
        margin: 20px 0 0;
        color: var(--ink-strong);
        font-size: clamp(1.875rem, 5vw, 2.25rem);
        font-weight: 700;
        line-height: 1.1;
        letter-spacing: -0.025em;
        text-wrap: balance;
      }
      .blurb {
        margin: 20px 0 0;
        color: var(--ink-strong);
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.65;
      }
      .about {
        margin: 10px 0 0;
        color: var(--muted);
        font-size: 0.935rem;
        line-height: 1.75;
      }
      .info-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 24px;
        margin-top: 28px;
      }
      .section {
        min-width: 0;
      }
      .section-stack {
        display: grid;
        gap: 24px;
        align-content: start;
      }
      .section-label {
        margin: 0 0 12px;
        color: var(--muted);
        font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.65rem;
        font-weight: 600;
        letter-spacing: 0.2em;
        text-transform: uppercase;
      }
      .highlights {
        display: grid;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .highlights li {
        display: flex;
        gap: 10px;
        color: var(--ink);
        font-size: 0.87rem;
        line-height: 1.55;
      }
      .highlights li::before {
        content: "";
        flex: none;
        width: 6px;
        height: 6px;
        margin-top: 7px;
        border-radius: 9999px;
        background: var(--dot);
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chip {
        display: inline-flex;
        align-items: center;
        padding: 5px 11px;
        border: 1px solid var(--chip-border);
        border-radius: 9999px;
        background: var(--chip-bg);
        color: var(--chip-color);
        font-size: 0.75rem;
        font-weight: 600;
        line-height: 1.4;
      }
      .controls {
        display: grid;
        gap: 10px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .controls li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .keys {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
      }
      kbd {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        padding: 3px 7px;
        border: 1px solid var(--kbd-line);
        border-radius: 7px;
        background: var(--kbd-bg);
        color: var(--ink);
        font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.66rem;
        font-weight: 600;
        line-height: 1.35;
      }
      .control-action {
        color: var(--muted);
        font-size: 0.78rem;
        font-weight: 500;
        line-height: 1.4;
      }
      .actions {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-top: 28px;
      }
      .btn-primary,
      .btn-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--indigo);
        border: 2px solid color-mix(in srgb, var(--indigo) 60%, transparent);
        background-color: color-mix(in srgb, var(--indigo) 5%, transparent);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--indigo) 8%, transparent),
          0 8px 20px color-mix(in srgb, var(--indigo) 12%, transparent);
        transition:
          border-color 0.2s ease,
          background-color 0.2s ease,
          color 0.2s ease,
          box-shadow 0.2s ease;
      }
      .btn-primary:hover,
      .btn-primary:focus-visible,
      .btn-icon:hover,
      .btn-icon:focus-visible {
        outline: none;
        border-color: var(--pink);
        background-color: color-mix(in srgb, var(--pink) 10%, transparent);
        color: var(--pink);
        box-shadow:
          0 0 0 4px color-mix(in srgb, var(--pink) 10%, transparent),
          0 10px 25px color-mix(in srgb, var(--pink) 18%, transparent);
      }
      .btn-primary {
        flex: 1;
        min-width: 0;
        gap: 8px;
        padding: 12px 20px;
        border-radius: 9999px;
        font-size: 0.875rem;
        font-weight: 600;
        text-decoration: none;
      }
      .btn-primary svg {
        flex: none;
        width: 15px;
        height: 15px;
        transition: transform 0.2s ease;
      }
      .btn-icon {
        flex: none;
        width: 46px;
        height: 46px;
        border-radius: 9999px;
        text-decoration: none;
      }
      .btn-icon svg {
        width: 18px;
        height: 18px;
        fill: currentColor;
      }
      .close-btn {
        display: block;
        width: 100%;
        margin-top: 32px;
        padding: 16px 0;
        border: 1px solid var(--close-border);
        border-radius: 12px;
        color: var(--muted);
        font-size: 0.875rem;
        font-weight: 500;
        text-align: center;
        text-decoration: none;
        transition:
          border-color 0.2s ease,
          background-color 0.2s ease,
          color 0.2s ease;
      }
      .close-btn:hover,
      .close-btn:focus-visible {
        outline: none;
        border-color: color-mix(in srgb, var(--indigo) 50%, transparent);
        background: var(--hover-bg);
        color: var(--ink-strong);
      }
      @keyframes modalIn {
        from {
          opacity: 0;
          transform: translateY(15px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }
      @keyframes drop-in-sm {
        from {
          opacity: 0;
          transform: translateY(-2rem);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @keyframes fade-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      .drop-in-sm {
        animation: drop-in-sm 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .fade-in {
        animation: fade-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @media (hover: hover) and (pointer: fine) {
        .btn-primary:hover svg,
        .btn-primary:focus-visible svg {
          transform: translate(2px, -2px);
        }
      }
      @media (min-width: 560px) {
        .info-grid {
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
        }
      }
      @media (min-width: 768px) {
        .modal-body {
          padding: 40px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .modal,
        .drop-in-sm,
        .fade-in {
          animation: none;
        }
        a {
          transition: none !important;
        }
        .btn-primary:hover svg,
        .btn-primary:focus-visible svg {
          transform: none;
        }
      }
    </style>
  </head>
  <body>
    <a
      href="../index.html#projects"
      class="page-backdrop"
      aria-label="Close and return to Projects"
    ></a>
    <main class="stage">
      <div
        class="modal glass"
        role="dialog"
        aria-modal="true"
        aria-labelledby="projectTitle"
        aria-describedby="projectBlurb"
      >
        <a href="../index.html#projects" class="close-x" aria-label="Close">&times;</a>
        <div class="modal-body">
          <p class="eyebrow fade-in" style="animation-delay: 0.05s">${escapeHtml(categoryLabel)}</p>
          <h1 id="projectTitle" class="title drop-in-sm" style="animation-delay: 0.1s">${name}</h1>
          <p id="projectBlurb" class="blurb fade-in" style="animation-delay: 0.2s">${blurb}</p>${aboutBlock}${details}
          <div class="actions fade-in" style="animation-delay: 0.34s">
            <a
              class="btn-primary"
              href="${url}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>${action}</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M6 5h5v5M11 5 5 11"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>${githubLink}
          </div>
          <a
            href="../index.html#projects"
            class="close-btn fade-in"
            style="animation-delay: 0.4s"
          >
            Close
          </a>
        </div>
      </div>
    </main>
    <script>
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
          window.location.href = "../index.html#projects";
        }
      });
    </script>
  </body>
</html>
`;
}

await mkdir("projects", { recursive: true });

for (const project of projects) {
  const slug = projectSlug(project.name);
  await writeFile(`projects/${slug}.html`, renderProjectPage(project), "utf8");
  console.log(`projects/${slug}.html`);
}

console.log(`Generated ${projects.length} project info pages.`);
