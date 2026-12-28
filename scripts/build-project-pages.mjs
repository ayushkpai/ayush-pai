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

const categoryLabels = { game: "Game", tool: "Tool", book: "Book", fun: "Fun" };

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
    <link rel="icon" type="image/png" href="../../images/logo.png" />
    <link rel="apple-touch-icon" href="../../images/logo.png" />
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
        --glass-border: rgba(0, 0, 0, 1);
        --glass-bg-a: rgba(255, 255, 255, 0.96);
        --glass-bg-b: rgba(255, 255, 255, 0.92);
        --glass-shadow:
          0 8px 30px rgba(9, 9, 11, 0.06),
          inset 0 1px 0 rgba(255, 255, 255, 0.9);
        --hover-bg: rgba(24, 24, 27, 0.05);
        --dot: #5966cc;
        --chip-bg: rgba(89, 102, 204, 0.07);
        --chip-border: rgba(89, 102, 204, 0.35);
        --chip-color: #5966cc;
        --kbd-bg: rgba(24, 24, 27, 0.04);
        --kbd-line: rgba(24, 24, 27, 0.15);
        --close-border: rgba(24, 24, 27, 0.12);
        --panel-border: rgba(0, 0, 0, 1);
        --panel-bg-a: rgba(255, 255, 255, 0.98);
        --panel-bg-b: rgba(255, 255, 255, 0.94);
        --panel-highlight: rgba(255, 255, 255, 0.85);
        --icon-bg-a: rgba(255, 255, 255, 0.88);
        --icon-bg-b: rgba(89, 102, 204, 0.08);
        --icon-shadow: rgba(89, 102, 204, 0.22);
        --pill-border: rgba(89, 102, 204, 0.22);
        --pill-bg: rgba(89, 102, 204, 0.08);
        --aura: rgba(89, 102, 204, 0.24);
        --btn-sheen: rgba(255, 255, 255, 0.28);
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
        --glass-border: rgba(255, 255, 255, 0.1);
        --glass-bg-a: rgba(20, 18, 37, 0.96);
        --glass-bg-b: rgba(20, 18, 37, 0.92);
        --glass-shadow:
          0 8px 32px rgba(0, 0, 0, 0.35),
          inset 0 1px 0 rgba(255, 255, 255, 0.08);
        --hover-bg: rgba(255, 255, 255, 0.1);
        --dot: #c4b5fd;
        --chip-bg: rgba(255, 255, 255, 0.05);
        --chip-border: rgba(255, 255, 255, 0.12);
        --chip-color: #c4b5fd;
        --kbd-bg: rgba(255, 255, 255, 0.06);
        --kbd-line: rgba(255, 255, 255, 0.15);
        --close-border: rgba(255, 255, 255, 0.1);
        --panel-border: rgba(255, 255, 255, 0.1);
        --panel-bg-a: rgba(20, 18, 37, 0.9);
        --panel-bg-b: rgba(20, 18, 37, 0.84);
        --panel-highlight: rgba(255, 255, 255, 0.08);
        --icon-bg-a: rgba(255, 255, 255, 0.12);
        --icon-bg-b: rgba(140, 151, 234, 0.08);
        --icon-shadow: rgba(0, 0, 0, 0.35);
        --pill-border: rgba(196, 181, 253, 0.3);
        --pill-bg: rgba(140, 151, 234, 0.1);
        --aura: rgba(140, 151, 234, 0.22);
        --btn-sheen: rgba(255, 255, 255, 0.09);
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
      .modal::before {
        content: "";
        position: absolute;
        top: 0;
        left: 14%;
        right: 14%;
        z-index: 3;
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent,
          color-mix(in srgb, var(--indigo) 72%, transparent),
          transparent
        );
        pointer-events: none;
      }
      .modal::after {
        content: "";
        position: absolute;
        top: -90px;
        right: -70px;
        z-index: 0;
        width: 220px;
        height: 220px;
        border-radius: 9999px;
        background: radial-gradient(circle, var(--aura), transparent 68%);
        pointer-events: none;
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
        position: relative;
        z-index: 1;
        min-height: 0;
        overflow-y: auto;
        overscroll-behavior: contain;
        scrollbar-width: none;
        -ms-overflow-style: none;
        padding: 28px;
      }
      .modal-body::-webkit-scrollbar {
        display: none;
        width: 0;
        height: 0;
      }
      .project-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-right: 2.75rem;
      }
      .project-icon {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 46px;
        height: 46px;
        border: 1px solid var(--panel-border);
        border-radius: 16px;
        background: linear-gradient(145deg, var(--icon-bg-a), var(--icon-bg-b));
        color: var(--indigo);
        box-shadow:
          inset 0 1px 0 var(--panel-highlight),
          0 6px 18px var(--icon-shadow);
      }
      .project-icon svg {
        width: 24px;
        height: 24px;
      }
      .eyebrow {
        display: inline-flex;
        align-items: center;
        margin: 0;
        padding: 5px 10px;
        border: 1px solid var(--pill-border);
        border-radius: 9999px;
        background: var(--pill-bg);
        color: var(--eyebrow);
        font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.65rem;
        font-weight: 600;
        letter-spacing: 0.2em;
        text-transform: uppercase;
      }
      .title {
        margin: 18px 0 0;
        color: var(--ink-strong);
        font-size: clamp(2rem, 5.5vw, 2.5rem);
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
        gap: 16px;
        margin-top: 26px;
      }
      .info-grid > .section,
      .section-stack {
        min-width: 0;
        padding: 18px;
        border: 1px solid var(--panel-border);
        border-radius: 1rem;
        background: linear-gradient(160deg, var(--panel-bg-a), var(--panel-bg-b));
        box-shadow: 0 1px 2px rgba(9, 9, 11, 0.04);
      }
      .section {
        min-width: 0;
      }
      .section-stack {
        display: grid;
        gap: 20px;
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
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dot) 18%, transparent);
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
        background:
          linear-gradient(
            135deg,
            color-mix(in srgb, var(--indigo) 13%, transparent),
            transparent 70%
          ),
          var(--chip-bg);
        box-shadow: inset 0 1px 0 var(--panel-highlight);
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
        gap: 12px;
        margin-top: 28px;
        flex-wrap: wrap;
      }
      .btn-primary {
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
      .btn-primary:focus-visible {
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
      .btn-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 7.5rem;
        padding: 12px 20px;
        border: 1px solid var(--close-border);
        border-radius: 9999px;
        background: transparent;
        color: var(--muted);
        font-size: 0.875rem;
        font-weight: 600;
        text-decoration: none;
        transition:
          border-color 0.2s ease,
          background-color 0.2s ease,
          color 0.2s ease;
      }
      .btn-close:hover,
      .btn-close:focus-visible {
        outline: none;
        border-color: var(--pink);
        background-color: color-mix(in srgb, var(--pink) 10%, transparent);
        color: var(--pink);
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
      .loader-ring {
        background: conic-gradient(
          from 0deg,
          transparent 0deg,
          #5966cc 70deg,
          #8c97ea 150deg,
          #eb58e3 260deg,
          transparent 360deg
        );
        -webkit-mask: radial-gradient(
          farthest-side,
          transparent calc(100% - 4px),
          #000 calc(100% - 4px)
        );
        mask: radial-gradient(
          farthest-side,
          transparent calc(100% - 4px),
          #000 calc(100% - 4px)
        );
      }
      .dark #pageLoader { background:#0e0d1a !important; }
      .dark #pageLoader p { color:#a1a1aa !important; }
      @keyframes spin { to { transform: rotate(360deg); } }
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
    <div
      id="pageLoader"
      class="page-loader"
      aria-hidden="true"
      style="position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:#f5f4fb;transition:opacity .5s"
    >
      <div style="display:flex;flex-direction:column;align-items:center;gap:20px">
        <div style="position:relative;display:flex;height:64px;width:64px;align-items:center;justify-content:center">
          <div style="position:absolute;inset:8px;border-radius:9999px;background:rgba(89,102,204,.2);filter:blur(24px)"></div>
          <div class="loader-ring" style="height:48px;width:48px;border-radius:9999px;animation:spin 1s linear infinite"></div>
        </div>
        <p style="margin:0;font-size:14px;font-weight:500;letter-spacing:.025em;color:#71717a">Loading…</p>
      </div>
    </div>
    <a
      href="/#projects"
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
        <div class="modal-body">
          <div class="project-header fade-in" style="animation-delay: 0.05s">
            <span class="project-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                ${project.icon || ""}
              </svg>
            </span>
            <p class="eyebrow">${escapeHtml(categoryLabel)}</p>
          </div>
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
            </a>
            <a class="btn-close" href="/#projects">Close</a>
          </div>
        </div>
      </div>
    </main>
    <script>
      (function () {
        var pageLoader = document.getElementById("pageLoader");
        function hidePageLoader() {
          if (!pageLoader) return;
          pageLoader.style.opacity = "0";
          pageLoader.style.pointerEvents = "none";
          setTimeout(function () { if (pageLoader) pageLoader.remove(); }, 550);
        }
        if (document.readyState === "complete") {
          hidePageLoader();
        } else {
          window.addEventListener("load", hidePageLoader);
        }
      })();
    </script>
  </body>
</html>
`;
}

await mkdir("projects", { recursive: true });

for (const project of projects) {
  const slug = projectSlug(project.name);
  await mkdir(`projects/${slug}`, { recursive: true });
  await writeFile(`projects/${slug}/index.html`, renderProjectPage(project), "utf8");
  console.log(`projects/${slug}/index.html`);
}

console.log(`Generated ${projects.length} project info pages.`);
