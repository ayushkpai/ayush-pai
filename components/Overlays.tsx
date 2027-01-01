"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CheckIcon, CopyIcon, GitHubIcon } from "./Icons";
import { NavList } from "./Nav";
import { categoryLabels, projects } from "@/data/site";
import { copyPillButtonClass, projectSlug } from "@/lib/site";

export type CommandEntry = {
  text: string;
  href: string;
  section: string;
  action?: "github";
};

export const commandEntries: CommandEntry[] = [
  { text: "About", href: "/about", section: "Section" },
  { text: "Links", href: "/links", section: "Section" },
  { text: "GitHub", href: "https://github.com/ayushkpai", section: "Link", action: "github" },
  { text: "Pai & Co", href: "https://github.com/paiandco", section: "Link" },
  { text: "Projects", href: "/projects", section: "Section" },
  ...projects.map((project) => ({
    text: project.name,
    href: `/projects/${projectSlug(project.name)}/`,
    section: "Project",
  })),
  { text: "Events", href: "/events", section: "Section" },
  { text: "Competitions", href: "/competitions", section: "Section" },
  { text: "Certificates", href: "/certificates", section: "Section" },
  { text: "Pay It Forward", href: "/pay-it-forward", section: "Section" },
  { text: "Testimonials", href: "/testimonials", section: "Section" },
  { text: "Ignite", href: "/ignite", section: "Section" },
  { text: "dotfiles", href: "/dotfiles", section: "Section" },
  { text: "ap", href: "/ap", section: "Section" },
  { text: "Cake Lover", href: "/cake-lover", section: "Section" },
];

function trapFocus(container: HTMLElement | null, e: React.KeyboardEvent) {
  if (!container || e.key !== "Tab") return;
  const focusable = container.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && (document.activeElement === first || document.activeElement === container)) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function highlightMatch(text: string, query: string) {
  const index = query ? text.toLowerCase().indexOf(query) : -1;
  if (index === -1) {
    return text.length > 110 ? `${text.slice(0, 110)}\u2026` : text;
  }
  const start = Math.max(0, index - 40);
  const end = Math.min(text.length, index + query.length + 60);
  return (
    <>
      {(start > 0 ? "\u2026" : "") + text.slice(start, index)}
      <mark className="rounded bg-[#eb58e3]/30 px-0.5 text-inherit">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length, end) + (end < text.length ? "\u2026" : "")}
    </>
  );
}

export function jumpToEntry(target: Element) {
  if (!target) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
  target.classList.add("page-hit");
  setTimeout(() => target.classList.remove("page-hit"), 1700);
}

export function CommandPalette({
  open,
  onClose,
  onGithub,
}: {
  open: boolean;
  onClose: () => void;
  onGithub: () => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const returnFocusRef = useRef<Element | null>(null);

  const normalizedQuery = query.toLowerCase().trim();
  const filtered = useMemo(
    () =>
      commandEntries.filter(
        (entry) =>
          !normalizedQuery ||
          `${entry.text} ${entry.section}`.toLowerCase().includes(normalizedQuery),
      ),
    [normalizedQuery],
  );

  const activeIndex = filtered.length
    ? Math.min(selectedIndex, filtered.length - 1)
    : 0;

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement;
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      clearTimeout(focusTimer);
      const previous = returnFocusRef.current;
      if (previous && typeof (previous as HTMLElement).focus === "function") {
        setTimeout(() => (previous as HTMLElement).focus(), 200);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const item = itemRefs.current[activeIndex];
    if (item) item.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open, query]);

  const choose = (entry: CommandEntry) => {
    onClose();
    if (entry.action === "github") {
      onGithub();
      return;
    }
    if (entry.href.startsWith("#")) {
      const target = document.querySelector(entry.href);
      if (target) setTimeout(() => jumpToEntry(target), 220);
    } else if (entry.href.startsWith("/")) {
      router.push(entry.href);
    } else {
      window.open(entry.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      id="command"
      className={`fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-md transition-opacity duration-200 ${
        open ? "opacity-100" : "invisible opacity-0 pointer-events-none"
      }`}
    >
      <button
        type="button"
        data-command-close
        className="absolute inset-0 cursor-default"
        aria-label="Close command palette"
        onClick={onClose}
      ></button>

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={(e) => trapFocus(panelRef.current, e)}
        className={`relative w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/95 shadow-2xl backdrop-blur-xl transition-transform duration-200 dark:border-white/10 dark:bg-[#141225]/95 ${
          open ? "" : "scale-95"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-zinc-100 px-5 dark:border-white/5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5 flex-none text-zinc-400 dark:text-zinc-500"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <input
            ref={inputRef}
            id="commandInput"
            type="text"
            placeholder="Open a link..."
            autoComplete="off"
            autoFocus={open}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                if (filtered.length) {
                  setSelectedIndex((activeIndex + 1) % filtered.length);
                }
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                if (filtered.length) {
                  setSelectedIndex(
                    (activeIndex - 1 + filtered.length) % filtered.length,
                  );
                }
              }
              if (e.key === "Enter") {
                e.preventDefault();
                if (filtered[activeIndex]) choose(filtered[activeIndex]);
              }
            }}
            className="h-14 flex-1 bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-400 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <kbd className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[10px] text-zinc-400 dark:border-white/10 dark:bg-white/5 dark:text-zinc-500">
            ESC
          </kbd>
        </div>

        <div id="commandItems" className="max-h-80 overflow-y-auto p-2">
          {filtered.map((entry, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={`${entry.section}-${entry.text}-${index}`}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                type="button"
                data-command-item
                onClick={() => choose(entry)}
                className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-sm text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white ${
                  selected
                    ? "bg-[#5966cc]/10 text-[#5966cc] ring-1 ring-[#5966cc]/20 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]"
                    : ""
                }`}
              >
                <span className="command-label min-w-0 flex-1">
                  {highlightMatch(entry.text, normalizedQuery)}
                </span>
                {entry.section ? (
                  <span className="flex-none pt-0.5 text-[10px] uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                    {entry.section}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
        <p
          id="commandEmpty"
          className={`${
            filtered.length ? "hidden" : ""
          } px-4 pb-3 text-sm text-zinc-500 dark:text-zinc-400`}
        >
          No matching links.
        </p>

        <div className="flex items-center justify-between border-t border-zinc-100 px-5 py-3 text-[10px] text-zinc-400 dark:border-white/5 dark:text-zinc-500">
          <span>Navigate with your keyboard</span>
          <span>↑ ↓ Enter</span>
        </div>
      </div>
    </div>
  );
}

export function GithubSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  const accountCards = [
    {
      name: "ayushkpai",
      kind: "account",
      url: "https://github.com/ayushkpai",
    },
    {
      name: "Pai & Co",
      kind: "organisation",
      url: "https://github.com/paiandco",
    },
  ];

  return (
    <>
      <div
        id="githubBackdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className={`fixed inset-0 z-[70] bg-zinc-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      ></div>

      <div
        id="githubSheet"
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-label="GitHub accounts"
        aria-hidden={open ? "false" : "true"}
        onKeyDown={(e) => trapFocus(sheetRef.current, e)}
        className={`fixed inset-x-0 bottom-0 z-[80] mx-auto flex w-full max-w-md flex-col rounded-t-3xl border-t border-white/10 bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-[#141225] ${
          open ? "translate-y-0 pointer-events-auto" : "translate-y-full pointer-events-none"
        }`}
      >
        <div className="mx-auto mt-3 h-1 w-10 flex-none rounded-full bg-zinc-200 dark:bg-[#5966cc]/40"></div>
        <header className="flex items-center justify-between px-5 pt-3 pb-4">
          <span className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            <GitHubIcon className="h-5 w-5 flex-none fill-zinc-800 dark:fill-zinc-200" />
            GitHub
          </span>
          <button
            ref={closeRef}
            id="githubCloseBtn"
            type="button"
            aria-label="Close GitHub accounts"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-200/80 text-zinc-400 transition hover:border-[#eb58e3]/60 hover:text-[#eb58e3] dark:border-[#5966cc]/30 dark:hover:border-[#eb58e3] dark:hover:text-[#eb58e3]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <div className="flex flex-col gap-5 px-5 pb-6">
          {accountCards.map((account) => (
            <div key={account.name} className="flex items-center gap-2">
              <a
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-account-card group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-zinc-100 p-4 transition dark:border-white/10"
              >
                <span className="github-account-avatar flex h-10 w-10 flex-none items-center justify-center rounded-full bg-zinc-100 dark:bg-[#1d1e38]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="h-5 w-5 fill-zinc-700 dark:fill-zinc-300"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.475 2 2 6.588 2 12.253c0 4.537 2.862 8.369 6.838 9.727.5.09.687-.218.687-.487 0-.243-.013-1.05-.013-1.91C7 20.059 6.35 18.957 6.15 18.38c-.113-.295-.6-1.205-1.025-1.448-.35-.192-.85-.667-.013-.68.788-.012 1.35.744 1.538 1.051.9 1.551 2.338 1.116 2.912.846.088-.666.35-1.115.638-1.371-2.225-.256-4.55-1.14-4.55-5.062 0-1.115.387-2.038 1.025-2.756-.1-.256-.45-1.307.1-2.717 0 0 .837-.269 2.75 1.051.8-.23 1.65-.346 2.5-.346.85 0 1.7.115 2.5.346 1.912-1.333 2.75-1.05 2.75-1.05.55 1.409.2 2.46.1 2.716.637.718 1.025 1.628 1.025 2.756 0 3.934-2.337 4.806-4.562 5.062.362.32.675.936.675 1.897 0 1.371-.013 2.473-.013 2.82 0 .268.188.589.688.486a10.039 10.039 0 0 0 4.932-3.74A10.447 10.447 0 0 0 22 12.253C22 6.588 17.525 2 12 2Z"
                    />
                  </svg>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {account.name}
                  </span>
                  <span className="block text-xs text-zinc-500 dark:text-zinc-400">
                    {account.kind}
                  </span>
                </span>
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="github-account-arrow h-4 w-4 flex-none stroke-current text-zinc-400 transition dark:text-zinc-500"
                >
                  <path
                    d="M6.75 5.75 9.25 8l-2.5 2.25"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <button
                type="button"
                className={copyPillButtonClass}
                data-copy-url={account.url}
                data-tooltip="Copy link"
                aria-label={`Copy link to ${account.name}`}
              >
                <CopyIcon />
                <CheckIcon />
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function MobileNavDrawer({
  open,
  activeKey,
  onClose,
}: {
  open: boolean;
  activeKey: string;
  onClose: (restoreFocus?: boolean) => void;
}) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <>
      <div
        id="mobileNavBackdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className={`fixed inset-0 z-[70] bg-zinc-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      ></div>

      <div
        id="mobileNavDrawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Page sections"
        aria-hidden={open ? "false" : "true"}
        onKeyDown={(e) => trapFocus(drawerRef.current, e)}
        onClick={(e) => {
          const target = e.target as Element;
          const link = target.closest("a[href]");
          if (!link) return;
          const href = link.getAttribute("href") || "";
          if (!href.startsWith("#")) {
            onClose();
            return;
          }
          const section = document.getElementById(href.slice(1));
          if (!section) return;
          e.preventDefault();
          onClose(false);
          document.body.style.overflow = "";
          if (history.pushState) history.pushState(null, "", href);
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          section.scrollIntoView({
            behavior: reduced ? "auto" : "smooth",
            block: "start",
          });
        }}
        className={`fixed inset-y-0 left-0 z-[80] flex h-dvh w-64 max-w-[82vw] flex-col overflow-hidden rounded-r-3xl border-r border-black/10 bg-white/95 shadow-[0_10px_40px_rgba(9,9,11,0.18)] backdrop-blur-xl transition-transform duration-300 ease-out dark:border-white/10 dark:bg-[#0e0d1a]/95 dark:shadow-[0_10px_40px_rgba(0,0,0,0.45)] ${
          open ? "translate-x-0 pointer-events-auto" : "-translate-x-full pointer-events-none"
        }`}
      >
        <header className="sticky top-0 z-10 flex flex-none shrink-0 items-center justify-between bg-white/95 px-5 pt-5 pb-4 dark:bg-[#0e0d1a]/95">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
            Contents
          </span>
          <button
            ref={closeRef}
            id="mobileNavCloseBtn"
            type="button"
            aria-label="Close section menu"
            onClick={() => onClose()}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-200/80 text-zinc-400 transition hover:border-[#eb58e3]/60 hover:text-[#eb58e3] dark:border-[#5966cc]/30 dark:hover:border-[#eb58e3] dark:hover:text-[#eb58e3]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <nav
          id="mobileNavList"
          aria-label="Page sections"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4"
        >
          <NavList activeKey={activeKey} compact />
        </nav>
        <div className="sticky bottom-0 z-10 mt-auto flex flex-none shrink-0 items-center gap-2 border-t border-black/10 bg-white/95 px-5 py-4 dark:border-white/10 dark:bg-[#0e0d1a]/95">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="Ayush Pai"
            width="1254"
            height="1254"
            loading="lazy"
            decoding="async"
            className="h-7 w-7 flex-none rounded-full border border-[#5966cc]/40 object-cover dark:border-[#8c97ea]/40"
          />
          <span className="text-[0.7rem] font-semibold text-zinc-900 dark:text-zinc-100">
            Ayush Pai
          </span>
        </div>
      </div>
    </>
  );
}

export function ProjectFilterDrawer({
  open,
  categories,
  selectedFilters,
  allActive,
  toggleFilter,
  clearFilters,
  onClose,
}: {
  open: boolean;
  categories: string[];
  selectedFilters: string[];
  allActive: boolean;
  toggleFilter: (filter: string) => void;
  clearFilters: () => void;
  onClose: () => void;
}) {
  return (
    <>
      <div
        id="projectFilterBackdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
        className={`fixed inset-0 z-[70] bg-zinc-950/50 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      ></div>

      <div
        id="projectFilterDrawer"
        role="dialog"
        aria-modal="true"
        aria-label="Filter projects"
        aria-hidden={open ? "false" : "true"}
        className={`fixed inset-y-0 right-0 z-[80] flex h-dvh w-72 max-w-[85vw] flex-col overflow-hidden rounded-l-3xl border-l border-black/10 bg-white/95 shadow-[0_10px_40px_rgba(9,9,11,0.18)] backdrop-blur-xl transition-transform duration-300 ease-out dark:border-white/10 dark:bg-[#0e0d1a]/95 dark:shadow-[0_10px_40px_rgba(0,0,0,0.45)] ${
          open ? "translate-x-0 pointer-events-auto" : "translate-x-full pointer-events-none"
        }`}
      >
        <header className="flex flex-none items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
              Projects
            </p>
            <h2 className="mt-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Filter
            </h2>
          </div>
          <button
            id="projectFilterCloseBtn"
            type="button"
            aria-label="Close filters"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-zinc-200/80 text-zinc-400 transition hover:border-[#eb58e3]/60 hover:text-[#eb58e3] dark:border-[#5966cc]/30 dark:hover:border-[#eb58e3] dark:hover:text-[#eb58e3]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-5 w-5"
            >
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
          <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
            Category
          </p>
          <div id="projectFilters" className="flex flex-col gap-2" aria-label="Filter projects">
            {categories.map((category) => {
              const active = allActive
                ? category === "all"
                : selectedFilters.includes(category);
              const count =
                category === "all"
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  className={`project-filter${active ? " is-active" : ""}`}
                  data-project-filter={category}
                  aria-pressed={active ? "true" : "false"}
                  onClick={() => toggleFilter(category)}
                >
                  <span className="flex items-center gap-3">
                    <span className="project-filter-check" aria-hidden="true">
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="project-filter-check-icon"
                      >
                        <path d="m3.5 8.5 3 3 6-7" />
                      </svg>
                    </span>
                    <span className="text-sm font-semibold">
                      {categoryLabels[category] || category}
                    </span>
                  </span>
                  <span className="project-filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="border-t border-black/10 px-5 py-4 dark:border-white/10">
          <button
            type="button"
            id="projectFilterClearBtn"
            onClick={clearFilters}
            className="w-full rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-4 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
          >
            Show all
          </button>
        </div>
      </div>
    </>
  );
}

export type LightboxState = {
  open: boolean;
  src: string;
  alt: string;
  caption: string;
};

export function Lightbox({
  state,
  onClose,
}: {
  state: LightboxState;
  onClose: () => void;
}) {
  const [statusState, setStatusState] = useState<{
    src: string;
    status: "loading" | "loaded" | "error";
  }>({ src: "", status: "loading" });
  const { open, src, alt, caption } = state;
  const status = statusState.src === src ? statusState.status : "loading";

  return (
    <div
      id="lightbox"
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm transition-opacity duration-200 ${
        open ? "opacity-100 pointer-events-auto" : "invisible opacity-0 pointer-events-none"
      }`}
      aria-hidden={open ? "false" : "true"}
    >
      <button
        type="button"
        id="lightboxBackdrop"
        className="absolute inset-0 cursor-default"
        aria-label="Close image preview"
        tabIndex={-1}
        onClick={onClose}
      ></button>
      <div
        id="lightboxDialog"
        role="dialog"
        aria-modal="true"
        aria-label={caption || alt || "Image preview"}
        className={`relative z-10 w-full max-w-md transition duration-200 ${
          open ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <button
          type="button"
          id="lightboxClose"
          className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/20 bg-[#141225]/80 text-white shadow-lg backdrop-blur-sm transition hover:border-[#eb58e3] hover:text-[#eb58e3]"
          aria-label="Close image preview"
          onClick={onClose}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {open && src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            id="lightboxImage"
            src={src}
            alt={status === "error" ? "" : alt}
            onLoad={() => setStatusState({ src, status: "loaded" })}
            onError={() => setStatusState({ src, status: "error" })}
            className={`max-h-[82vh] w-full rounded-2xl border border-white/10 bg-[#141225] object-contain shadow-2xl transition-opacity duration-200 ${
              status === "loaded" ? "" : "opacity-0"
            }`}
          />
        ) : null}
        <p
          id="lightboxCaption"
          className="mt-3 text-center text-sm font-medium text-zinc-200"
        >
          {status === "error" ? "Preview unavailable" : caption}
        </p>
      </div>
    </div>
  );
}

export function LaptopModal({
  open,
  onClose,
  onContinue,
}: {
  open: boolean;
  onClose: () => void;
  onContinue: () => void;
}) {
  return (
    <div
      id="laptopModal"
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm transition-opacity duration-200 ${
        open ? "opacity-100 pointer-events-auto" : "invisible pointer-events-none opacity-0"
      }`}
      aria-hidden={open ? "false" : "true"}
    >
      <button
        type="button"
        id="laptopModalBackdrop"
        className="absolute inset-0 cursor-default"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
      ></button>
      <div
        id="laptopModalDialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="laptopModalTitle"
        aria-describedby="laptopModalDesc"
        className={`relative z-10 w-full max-w-sm rounded-2xl border border-black bg-white p-6 text-left shadow-2xl transition duration-200 dark:border-white/10 dark:bg-[#141225] ${
          open ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <h2
          id="laptopModalTitle"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
        >
          Use a laptop for a better experience.
        </h2>
        <p
          id="laptopModalDesc"
          className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
        >
          These games are easier to play with a keyboard and a larger screen.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            id="laptopModalClose"
            onClick={onClose}
            className="rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-4 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
          >
            Use a laptop
          </button>
          <button
            type="button"
            id="laptopModalContinue"
            onClick={onContinue}
            className="rounded-full border-2 border-[#eb58e3]/60 bg-[#eb58e3]/5 px-4 py-2 text-sm font-semibold text-[#eb58e3] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/15"
          >
            Continue anyway
          </button>
        </div>
      </div>
    </div>
  );
}

export type ToastItem = {
  id: number;
  message: string;
  tone: "success" | "error";
  leaving: boolean;
};

export function Toasts({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  return (
    <div
      id="toastContainer"
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 left-5 z-[90] flex w-auto max-w-[min(22rem,calc(100vw-2.5rem))] flex-col gap-2"
    >
      {toasts.map((toast) => {
        const isError = toast.tone === "error";
        return (
          <div
            key={toast.id}
            data-message={toast.message}
            className={`pointer-events-auto relative flex items-center gap-2.5 overflow-hidden rounded-2xl border border-zinc-900/10 bg-white/60 py-2 pr-2 pl-3 shadow-[0_10px_30px_rgba(9,9,11,0.12)] ring-1 ring-white/50 backdrop-blur-xl backdrop-saturate-150 dark:border-white/15 dark:bg-white/10 dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)] dark:ring-white/10 ${
              toast.leaving ? "flash-out" : "flash-in"
            }`}
          >
            <span
              className={`flex h-6 w-6 flex-none items-center justify-center rounded-full ${
                isError ? "bg-[#eb58e3] text-[#141225]" : "bg-emerald-500 text-white"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-2.5 w-2.5"
              >
                <path d={isError ? "M6 6l12 12M18 6 6 18" : "m5 13 4 4L19 7"} />
              </svg>
            </span>
            <p className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-900 dark:text-white">
              {toast.message}
            </p>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => onDismiss(toast.id)}
              className="flex h-6 w-6 flex-none items-center justify-center rounded-lg border border-zinc-900/10 bg-zinc-900/5 text-sm leading-none text-zinc-500 backdrop-blur-sm transition hover:bg-zinc-900/10 hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-white/50 dark:hover:bg-white/15 dark:hover:text-white"
            >
              ×
            </button>
            <div
              className={`flash-progress absolute bottom-0 left-0 h-0.5 ${
                isError ? "bg-[#eb58e3]" : "bg-emerald-500"
              }`}
            ></div>
          </div>
        );
      })}
    </div>
  );
}
