"use client";

import Link from "next/link";
import TiltCard from "./TiltCard";
import { CheckIcon, CopyIcon, ExternalIcon, GitHubIcon, GitHubSmallIcon } from "./Icons";
import {
  CertificateCard,
  CompetitionCard,
  EmptyCard,
  EventCard,
  PayItForwardCard,
  ProjectCard,
  TestimonialCard,
} from "./Cards";
import {
  categoryLabels,
  certificates,
  competitions,
  events,
  payItForward,
  projects,
  testimonials,
} from "@/data/site";
import { copyPillButtonClass, projectPillClass, safeUrl } from "@/lib/site";

type NavProps = {
  activeSection: string;
  projectListId?: string;
  compact?: boolean;
};

export function NavList({ activeSection, projectListId, compact }: NavProps) {
  const linkClass = (id: string) =>
    `page-nav-link${activeSection === id ? " is-active" : ""}`;
  const ariaCurrent = (id: string) => (activeSection === id ? "true" : undefined);

  return (
    <ul
      className={
        compact
          ? "flex flex-col gap-1.5"
          : "flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto"
      }
    >
      <li>
        <a href="#about" className={linkClass("about")} aria-current={ariaCurrent("about")}>
          About
        </a>
      </li>
      <li>
        <a href="#links" className={linkClass("links")} aria-current={ariaCurrent("links")}>
          Links
        </a>
        <ul className="mb-1 ml-2 flex flex-col border-l border-black/10 pl-2 dark:border-white/10">
          <li>
            <a
              href="https://github.com/ayushkpai"
              target="_blank"
              rel="noopener noreferrer"
              className="page-nav-sublink"
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://github.com/paiandco"
              target="_blank"
              rel="noopener noreferrer"
              className="page-nav-sublink"
            >
              Pai &amp; Co
            </a>
          </li>
        </ul>
      </li>
      <li>
        <a
          href="#projects"
          className={linkClass("projects")}
          aria-current={ariaCurrent("projects")}
        >
          Projects
        </a>
        <ul
          id={projectListId}
          className="mb-1 ml-2 flex flex-col border-l border-black/10 pl-2 dark:border-white/10"
        >
          {projects.map((project) => (
            <li key={project.name}>
              <a
                href={safeUrl(project.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="page-nav-sublink"
              >
                {project.name}
              </a>
            </li>
          ))}
        </ul>
      </li>
      <li>
        <a
          href="#events"
          className={linkClass("events")}
          aria-current={ariaCurrent("events")}
        >
          Events
        </a>
      </li>
      <li>
        <a
          href="#competitions"
          className={linkClass("competitions")}
          aria-current={ariaCurrent("competitions")}
        >
          Competitions
        </a>
      </li>
      <li>
        <a
          href="#certificates"
          className={linkClass("certificates")}
          aria-current={ariaCurrent("certificates")}
        >
          Certificates
        </a>
      </li>
      <li>
        <a
          href="#pay-it-forward"
          className={linkClass("pay-it-forward")}
          aria-current={ariaCurrent("pay-it-forward")}
        >
          Pay It Forward
        </a>
      </li>
      <li>
        <a
          href="#testimonials"
          className={linkClass("testimonials")}
          aria-current={ariaCurrent("testimonials")}
        >
          Testimonials
        </a>
      </li>
      <li>
        <a href="#ignite" className={linkClass("ignite")} aria-current={ariaCurrent("ignite")}>
          Ignite
        </a>
      </li>
      <li>
        <a
          href="#dotfiles"
          className={linkClass("dotfiles")}
          aria-current={ariaCurrent("dotfiles")}
        >
          dotfiles
        </a>
      </li>
      <li>
        <a href="#ap" className={linkClass("ap")} aria-current={ariaCurrent("ap")}>
          ap
        </a>
      </li>
      <li>
        <a
          href="#cake-lover"
          className={linkClass("cake-lover")}
          aria-current={ariaCurrent("cake-lover")}
        >
          Cake Lover
        </a>
      </li>
    </ul>
  );
}

export function Sidebar({ activeSection }: { activeSection: string }) {
  return (
    <nav
      id="pageNav"
      aria-label="Page sections"
      className="slide-in-left fixed top-20 bottom-4 left-4 z-30 hidden w-32 rounded-3xl border border-black/10 bg-white/70 px-3 py-4 shadow-[0_10px_30px_rgba(9,9,11,0.12)] backdrop-blur-md xl:flex xl:flex-col dark:border-white/10 dark:bg-[#0e0d1a]/80 dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
      style={{ animationDelay: "0.15s" }}
    >
      <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        Contents
      </p>
      <NavList activeSection={activeSection} projectListId="pageNavProjects" />
      <div className="mt-auto flex items-center gap-2 pt-4">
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
    </nav>
  );
}

type HeaderProps = {
  mobileNavOpen: boolean;
  onOpenMobileNav: () => void;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
};

export function Header({
  mobileNavOpen,
  onOpenMobileNav,
  onToggleTheme,
  onOpenCommand,
}: HeaderProps) {
  return (
    <header className="pointer-events-none relative z-40 flex flex-none flex-col">
      <div className="pointer-events-auto h-20 pt-6">
        <div className="sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="relative flex gap-4">
                <div
                  className="drop-in-sm fixed top-6 left-6 z-10 flex flex-1 sm:left-8 lg:left-20"
                  style={{ animationDelay: "0.05s" }}
                >
                  <Link
                    href="/"
                    aria-label="Home"
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-white/90 p-0.5 shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.1)] backdrop-blur-sm transition hover:border-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1)] dark:border-[#8c97ea]/50 dark:bg-[#16122b]/80 dark:hover:border-[#eb58e3]"
                  >
                    <span className="flex h-full w-full items-center justify-center rounded-full bg-zinc-100 object-cover dark:bg-[#1d1e38]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/logo.png"
                        alt="Ayush Pai logo"
                        width="1254"
                        height="1254"
                        decoding="async"
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    </span>
                  </Link>
                </div>

                <div
                  className="drop-in-sm fixed top-6 right-6 z-10 flex items-center gap-1.5 sm:right-8 sm:gap-2 lg:right-20"
                  style={{ animationDelay: "0.1s" }}
                >
                  <button
                    id="sectionMenuBtn"
                    type="button"
                    aria-label="Open section menu"
                    aria-controls="mobileNavDrawer"
                    aria-expanded={mobileNavOpen ? "true" : "false"}
                    onClick={onOpenMobileNav}
                    className="pointer-events-auto order-last flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-white/90 text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.1)] backdrop-blur-sm transition hover:border-[#eb58e3] hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1)] dark:border-[#8c97ea]/50 dark:bg-[#16122b]/80 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:text-[#eb58e3] xl:hidden"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-5 w-5 flex-none"
                    >
                      <path d="M4 9h16M4 15h16" />
                    </svg>
                  </button>
                  <button
                    id="themeToggle"
                    type="button"
                    aria-label="Toggle theme"
                    onClick={onToggleTheme}
                    className="pointer-events-auto flex h-10 items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-white/90 px-2.5 shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.1)] backdrop-blur-sm transition hover:border-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1)] dark:border-[#8c97ea]/50 dark:bg-[#16122b]/80 dark:hover:border-[#eb58e3] sm:px-3"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-6 w-6 fill-zinc-100 stroke-zinc-500 dark:hidden dark:stroke-[#5966cc]"
                    >
                      <path d="M8 12.25A4.25 4.25 0 0 1 12.25 8v0a4.25 4.25 0 0 1 4.25 4.25v0a4.25 4.25 0 0 1-4.25 4.25v0A4.25 4.25 0 0 1 8 12.25v0Z" />
                      <path
                        d="M12.25 3v1.5M21.5 12.25H20M18.791 18.791l-1.06-1.06M18.791 5.709l-1.06 1.06M12.25 20v1.5M4.5 12.25H3M6.77 6.77 5.709 5.709M6.77 17.73l-1.061 1.061"
                        fill="none"
                      />
                    </svg>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="hidden h-6 w-6 fill-zinc-700 stroke-zinc-500 dark:block dark:fill-[#8c97ea]/10 dark:stroke-[#5966cc]"
                    >
                      <path
                        d="M17.25 16.22a6.937 6.937 0 0 1-9.47-9.47 7.451 7.451 0 1 0 9.47 9.47ZM12.75 7C17 7 17 2.75 17 2.75S17 7 21.25 7C17 7 17 11.25 17 11.25S17 7 12.75 7Z"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button
                    id="shortcutBtn"
                    type="button"
                    aria-label="Open command palette"
                    aria-keyshortcuts="Meta+K Control+K"
                    data-tooltip="⌘K"
                    onClick={onOpenCommand}
                    className="tooltip-btn tooltip-bottom pointer-events-auto flex h-10 items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-white/90 px-3 text-sm font-semibold text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.1)] backdrop-blur-sm transition hover:border-[#eb58e3] hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1)] dark:border-[#8c97ea]/50 dark:bg-[#16122b]/80 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:text-[#eb58e3] sm:px-4"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4 flex-none"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.6-3.6" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function CommandRow({
  code,
  copyUrl,
  ariaLabel,
}: {
  code: string;
  copyUrl: string;
  ariaLabel: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="flex-none font-mono text-xs text-zinc-500 dark:text-zinc-400"
        aria-hidden="true"
      >
        $
      </span>
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-black/10 bg-zinc-950 py-2 pr-2 pl-4 dark:border-white/10">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs leading-relaxed text-zinc-100">
          {code}
        </code>
        <button
          type="button"
          className="copy-link-btn inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-[#8c97ea]/50 bg-[#8c97ea]/10 text-[#8c97ea] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3]"
          data-copy-url={copyUrl}
          data-copy-toast="Command copied"
          data-tooltip="Copy command"
          aria-label={ariaLabel}
        >
          <CopyIcon />
          <CheckIcon />
        </button>
      </div>
    </div>
  );
}

function CopyIconButton({
  url,
  ariaLabel,
  toast,
}: {
  url: string;
  ariaLabel: string;
  toast?: string;
}) {
  return (
    <button
      type="button"
      className={copyPillButtonClass}
      data-copy-url={url}
      data-copy-toast={toast}
      data-tooltip="Copy link"
      aria-label={ariaLabel}
    >
      <CopyIcon />
      <CheckIcon />
    </button>
  );
}

type SectionsProps = {
  selectedFilters: string[];
  allActive: boolean;
  filterOpen: boolean;
  openFilterDrawer: () => void;
  openGithubSheet: () => void;
};

export function Sections({
  selectedFilters,
  allActive,
  filterOpen,
  openFilterDrawer,
  openGithubSheet,
}: SectionsProps) {
  const isVisible = (category: string) => allActive || selectedFilters.includes(category);
  const shownCount = projects.filter((project) => isVisible(project.category)).length;
  const activeLabel = allActive
    ? "All"
    : selectedFilters.length === 1
      ? categoryLabels[selectedFilters[0]] || selectedFilters[0]
      : `${selectedFilters.length} selected`;
  const statusText = allActive
    ? `Showing all ${shownCount} projects.`
    : `Showing ${shownCount} projects (${selectedFilters
        .map((f) => (categoryLabels[f] || f).toLowerCase())
        .join(", ")}).`;

  return (
    <>
    <main className="flex-auto">
      <div className="mt-16 sm:mt-20">
        <div className="sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <section id="about" style={{ animationDelay: "0.1s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ whoami
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <TiltCard
                    reveal="tilt"
                    innerClass="rounded-2xl card-copy border border-black p-6"
                  >
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/logo.png"
                        alt="Ayush Pai"
                        width="1254"
                        height="1254"
                        loading="lazy"
                        decoding="async"
                        className="card-icon h-12 w-12 flex-none rounded-full border border-[#5966cc]/40 object-cover dark:border-[#8c97ea]/40"
                      />
                      <p className="text-base text-zinc-900 dark:text-zinc-100">
                        Hi! My name is Ayush Pai
                      </p>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Languages I know
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">Python</span>
                          <span className="about-chip">Ruby</span>
                          <span className="about-chip">Java</span>
                          <span className="about-chip">JavaScript</span>
                          <span className="about-chip">TypeScript</span>
                          <span className="about-chip">And a lot more</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Frameworks I have used
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">Ruby on Rails</span>
                          <span className="about-chip">React</span>
                          <span className="about-chip">Next.js</span>
                          <span className="about-chip">And a lot more</span>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Editors I use
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">NeoVim</span>
                          <span className="about-chip">Vim</span>
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Rubix cubes I can solve
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip laugh-chip">
                            1x1 <span className="laugh-emoji" aria-hidden="true">😂</span>
                          </span>
                          <span className="about-chip">2x2</span>
                          <span className="about-chip">3x3</span>
                          <span className="about-chip">4x4</span>
                          <span className="about-chip">5x5</span>
                          <span className="about-chip">And a lot more</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <a
                        href="#projects"
                        className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.12)] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1),0_10px_25px_rgba(235,88,227,0.18)] active:bg-[#eb58e3]/20 dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                      >
                        Projects
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="nudge-down h-4 w-4 stroke-current"
                        >
                          <path
                            d="M8 3v10M4 9l4 4 4-4"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    </div>
                  </TiltCard>
                </section>

                <section id="links" className="mt-12" style={{ animationDelay: "0.05s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls links/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TiltCard
                      reveal="left"
                      innerClass="rounded-2xl card-copy border border-black p-6"
                    >
                      <h2 className="flex items-center gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        <GitHubIcon className="h-6 w-6 flex-none fill-zinc-800 dark:fill-zinc-200" />
                        <span>GitHub</span>
                      </h2>
                      <div className="mt-6">
                        <button
                          id="githubOpenBtn"
                          type="button"
                          onClick={openGithubSheet}
                          className="group inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.12)] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1),0_10px_25px_rgba(235,88,227,0.18)] active:bg-[#eb58e3]/20 dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                        >
                          GitHub accounts
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className="h-4 w-4 stroke-current transition group-hover:-translate-y-0.5"
                          >
                            <path
                              d="M8 11.5V4.75M5.75 7 8 4.75 10.25 7"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </TiltCard>
                    <TiltCard
                      reveal="right"
                      innerClass="rounded-2xl card-copy border border-black p-6"
                    >
                      <div className="flex items-center gap-4">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/paiandco.png"
                          alt="Pai & Co"
                          width="500"
                          height="500"
                          loading="lazy"
                          decoding="async"
                          className="card-icon h-10 w-10 flex-none rounded-xl object-contain"
                        />
                        <div className="min-w-0 flex-1">
                          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                            Pai &amp; Co
                          </h2>
                          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                            Building small, useful things.
                          </p>
                        </div>
                      </div>
                      <div className="mt-6 flex items-center gap-2">
                        <a
                          href="https://github.com/paiandco"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={projectPillClass}
                        >
                          Visit Pai &amp; Co
                          <ExternalIcon className="h-4 w-4 stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        <CopyIconButton
                          url="https://github.com/paiandco"
                          ariaLabel="Copy link to Pai & Co"
                        />
                      </div>
                    </TiltCard>
                  </div>
                </section>

                <section id="projects" className="mt-12" style={{ animationDelay: "0.15s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls projects/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div className="mb-5 flex flex-wrap items-center gap-3" data-reveal="up">
                    <button
                      type="button"
                      id="projectFilterBtn"
                      onClick={openFilterDrawer}
                      className="inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-4 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                      aria-haspopup="dialog"
                      aria-expanded={filterOpen ? "true" : "false"}
                      aria-controls="projectFilterDrawer"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="h-4 w-4"
                      >
                        <path d="M4 5h16M7 12h10M10 19h4" />
                      </svg>
                      <span>Filter</span>
                      <span
                        id="projectFilterActiveLabel"
                        className="rounded-full bg-[#5966cc]/10 px-2 py-0.5 text-[0.65rem] font-semibold text-[#5966cc] dark:bg-[#8c97ea]/15 dark:text-[#8c97ea]"
                      >
                        {activeLabel}
                      </span>
                    </button>
                    <p
                      id="projectFilterStatus"
                      className="text-xs text-zinc-500 dark:text-zinc-400"
                      aria-live="polite"
                    >
                      {statusText}
                    </p>
                  </div>
                  <div id="projectsGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {projects.map((project, index) => (
                      <ProjectCard
                        key={`${project.name}-${index}`}
                        project={project}
                        index={index}
                        hidden={!isVisible(project.category)}
                      />
                    ))}
                    <noscript className="sm:col-span-2">
                      <p className="card-copy rounded-2xl border border-black p-6 text-sm text-zinc-700 dark:text-zinc-200">
                        The project grid needs JavaScript. Every project is also listed under{" "}
                        <strong>More on GitHub</strong> below.
                      </p>
                    </noscript>
                  </div>
                  <div className="mt-8 flex justify-center" data-reveal="pop">
                    <a
                      href="https://github.com/ayushkpai?tab=repositories"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.12)] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1),0_10px_25px_rgba(235,88,227,0.18)] active:bg-[#eb58e3]/20 dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                    >
                      <GitHubSmallIcon className="h-4 w-4 flex-none fill-current" />
                      More on GitHub
                      <ExternalIcon className="h-3.5 w-3.5 stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </section>

                <section id="events" className="mt-12" style={{ animationDelay: "0.17s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls events/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div id="eventsGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {events.length ? (
                      events.map((event, index) => (
                        <EventCard
                          key={`${event.name}-${event.date ?? index}-${index}`}
                          event={event}
                          index={index}
                        />
                      ))
                    ) : (
                      <EmptyCard message="No events listed yet." />
                    )}
                  </div>
                </section>

                <section id="competitions" className="mt-12" style={{ animationDelay: "0.18s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls competitions/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div id="competitionsGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {competitions.length ? (
                      competitions.map((item, index) => (
                        <CompetitionCard
                          key={`${item.name}-${item.date ?? index}-${index}`}
                          item={item}
                          index={index}
                        />
                      ))
                    ) : (
                      <EmptyCard message="No competitions listed yet." />
                    )}
                  </div>
                </section>

                <section id="certificates" className="mt-12" style={{ animationDelay: "0.18s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls certificates/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div id="certificatesGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {certificates.length ? (
                      certificates.map((item, index) => (
                        <CertificateCard
                          key={`${item.name}-${item.date ?? index}`}
                          item={item}
                          index={index}
                        />
                      ))
                    ) : (
                      <EmptyCard message="No certificates listed yet." />
                    )}
                  </div>
                </section>

                <section id="pay-it-forward" className="mt-12" style={{ animationDelay: "0.18s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls pay-it-forward/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div id="payItForwardGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {payItForward.length ? (
                      payItForward.map((item, index) => (
                        <PayItForwardCard
                          key={`${item.name}-${index}`}
                          item={item}
                          index={index}
                        />
                      ))
                    ) : (
                      <EmptyCard message="No entries listed yet." />
                    )}
                  </div>
                </section>

                <section id="testimonials" className="mt-12" style={{ animationDelay: "0.18s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls testimonials/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <div id="testimonialsGrid" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {testimonials.length ? (
                      testimonials.map((testimonial, index) => (
                        <TestimonialCard
                          key={`${testimonial.name ?? "testimonial"}-${index}`}
                          testimonial={testimonial}
                          index={index}
                        />
                      ))
                    ) : (
                      <EmptyCard message="No testimonials listed yet." />
                    )}
                  </div>
                </section>

                <section id="ignite" className="mt-12" style={{ animationDelay: "0.18s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ cat ignite.md
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <TiltCard reveal="up" innerClass="rounded-2xl card-copy border border-black p-6">
                    <div className="flex items-start gap-4">
                      <span className="card-icon flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-[#5966cc]/40 bg-[#5966cc]/10 text-[#5966cc] dark:border-[#8c97ea]/40 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-6 w-6"
                        >
                          <path d="M12 22c4 0 7-2.7 7-6.5 0-3.2-2.2-5.5-4.2-7.3-.7-.6-1.8-.2-1.9.8-.1.9-.5 1.8-1.2 2.3C11.4 8.6 10.5 5 7.6 2c.2 3.4-1.1 5.7-2.4 7.8C4.4 11 4 12.7 4 14.5 4 18.3 8 22 12 22Z" />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                          Ignite
                        </h2>
                        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                          MacBook setup — zero to development. A short guide that starts with
                          Xcode and Homebrew, then walks through basic apps and the dev stack.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">macOS</span>
                          <span className="about-chip">Setup guide</span>
                          <span className="about-chip">MIT License</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Start here
                        </h3>
                        <button
                          type="button"
                          className="copy-link-btn inline-flex items-center gap-1.5 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-3 py-1 text-xs font-semibold text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                          data-copy-url={
                            'xcode-select --install\n/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
                          }
                          data-copy-toast="Commands copied"
                          data-tooltip="Copy all commands"
                          aria-label="Copy Ignite setup commands"
                        >
                          <CopyIcon className="copy-icon h-3.5 w-3.5" />
                          <CheckIcon className="check-icon h-3.5 w-3.5" />
                          <span>Copy all commands</span>
                        </button>
                      </div>
                      <div className="mt-3 space-y-2">
                        <CommandRow
                          code="xcode-select --install"
                          copyUrl="xcode-select --install"
                          ariaLabel="Copy xcode-select command"
                        />
                        <CommandRow
                          code={
                            '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
                          }
                          copyUrl={
                            '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"'
                          }
                          ariaLabel="Copy Homebrew install command"
                        />
                      </div>
                      <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300">
                        Then work through the basic apps list and the dev stack in the repo.
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <a
                        href="https://github.com/ayushkpai/ignite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={projectPillClass}
                      >
                        View Ignite on GitHub
                        <ExternalIcon className="h-4 w-4 flex-none stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                      <CopyIconButton
                        url="https://github.com/ayushkpai/ignite"
                        ariaLabel="Copy link to Ignite"
                      />
                    </div>
                  </TiltCard>
                </section>

                <section id="dotfiles" className="mt-12" style={{ animationDelay: "0.2s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ls dotfiles/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <TiltCard reveal="up" innerClass="rounded-2xl card-copy border border-black p-6">
                    <div className="flex items-start gap-4">
                      <span className="card-icon flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-[#5966cc]/40 bg-[#5966cc]/10 text-[#5966cc] dark:border-[#8c97ea]/40 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-6 w-6"
                        >
                          <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Z" />
                          <path d="m10 11-2 2 2 2M14 11l2 2-2 2" />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                          dotfiles
                        </h2>
                        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                          My personal Mac setup. Terminal, editor, shell, and Git configs kept
                          together so a new Mac feels like home from the first prompt. Borrow
                          what&apos;s useful, tweak what isn&apos;t, and keep your own setup in
                          sync.
                        </p>
                        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">
                          Pairs with{" "}
                          <a
                            href="#ignite"
                            className="font-semibold text-[#5966cc] underline decoration-[#5966cc]/40 underline-offset-2 transition hover:text-[#eb58e3] hover:decoration-[#eb58e3] dark:text-[#8c97ea] dark:decoration-[#8c97ea]/40 dark:hover:text-[#eb58e3]"
                          >
                            Ignite
                          </a>{" "}
                          for a fresh Mac.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">Terminal</span>
                          <span className="about-chip">Editor</span>
                          <span className="about-chip">Shell</span>
                          <span className="about-chip">Git</span>
                          <span className="about-chip">macOS</span>
                          <span className="about-chip">MIT License</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <a
                        href="https://github.com/ayushkpai/dotfiles"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={projectPillClass}
                      >
                        View dotfiles on GitHub
                        <ExternalIcon className="h-4 w-4 flex-none stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                      <CopyIconButton
                        url="https://github.com/ayushkpai/dotfiles"
                        ariaLabel="Copy link to dotfiles"
                      />
                    </div>
                  </TiltCard>
                </section>

                <section id="ap" className="mt-12" style={{ animationDelay: "0.22s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ ap --help
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <TiltCard reveal="up" innerClass="rounded-2xl card-copy border border-black p-6">
                    <div className="flex items-start gap-4">
                      <span className="card-icon flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-[#5966cc]/40 bg-[#5966cc]/10 text-[#5966cc] dark:border-[#8c97ea]/40 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="h-6 w-6"
                        >
                          <path d="M4 17l6-6-6-6" />
                          <path d="M12 19h8" />
                        </svg>
                      </span>
                      <div className="min-w-0 flex-1">
                        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                          ap
                        </h2>
                        <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                          The CLI of my website — a tiny interactive terminal menu for opening
                          my links.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="about-chip">Ruby</span>
                          <span className="about-chip">CLI</span>
                          <span className="about-chip">MIT License</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                          Run it
                        </h3>
                        <button
                          type="button"
                          className="copy-link-btn inline-flex items-center gap-1.5 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-3 py-1 text-xs font-semibold text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                          data-copy-url={"git clone git@github.com:ayushkpai/ap.git\ncd ap\nbin/ap"}
                          data-copy-toast="Commands copied"
                          data-tooltip="Copy all commands"
                          aria-label="Copy all commands"
                        >
                          <CopyIcon className="copy-icon h-3.5 w-3.5" />
                          <CheckIcon className="check-icon h-3.5 w-3.5" />
                          <span>Copy all commands</span>
                        </button>
                      </div>
                      <div className="mt-3 space-y-2">
                        <CommandRow
                          code="git clone git@github.com:ayushkpai/ap.git"
                          copyUrl="git clone git@github.com:ayushkpai/ap.git"
                          ariaLabel="Copy git clone command"
                        />
                        <CommandRow code="cd ap" copyUrl="cd ap" ariaLabel="Copy cd command" />
                        <CommandRow code="bin/ap" copyUrl="bin/ap" ariaLabel="Copy bin/ap command" />
                      </div>
                      <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-300">
                        Requires Ruby and an SSH key configured for GitHub.
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <a
                        href="https://github.com/ayushkpai/ap"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={projectPillClass}
                      >
                        View ap on GitHub
                        <ExternalIcon className="h-4 w-4 flex-none stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                      <CopyIconButton
                        url="https://github.com/ayushkpai/ap"
                        ariaLabel="Copy link to ap"
                      />
                    </div>
                  </TiltCard>
                </section>

                <section id="cake-lover" className="mt-12" style={{ animationDelay: "0.25s" }}>
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2 className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
                      $ cat cake-lover.pdf
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <TiltCard reveal="up" innerClass="rounded-2xl card-copy border border-black p-6">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                      <button
                        type="button"
                        id="cakeCoverBtn"
                        className="group block w-32 flex-none cursor-pointer sm:w-40"
                        aria-label="Preview The Cake Lover cover"
                        data-lightbox-src="https://media.bribooks.com/public/AuthorCoverImages/user_cover_694030ae5edc9_b0_v1764030.png?width=500&format=avif"
                        data-lightbox-alt="Cover of The Cake Lover by Ayush Pai"
                        data-lightbox-caption="The Cake Lover — by Ayush Pai"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="https://media.bribooks.com/public/AuthorCoverImages/user_cover_694030ae5edc9_b0_v1764030.png?width=500&format=avif"
                          alt="Cover of The Cake Lover by Ayush Pai"
                          loading="lazy"
                          decoding="async"
                          className="w-full rounded-xl border border-black/10 shadow-[0_12px_30px_rgba(9,9,11,0.18)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(235,88,227,0.22)] dark:border-white/10"
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start gap-4">
                          <span className="card-icon flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-[#5966cc]/40 bg-[#5966cc]/10 text-[#5966cc] dark:border-[#8c97ea]/40 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="h-6 w-6"
                            >
                              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                            </svg>
                          </span>
                          <div className="min-w-0 flex-1">
                            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                              The Cake Lover
                            </h2>
                            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">
                              A science fiction story written by Ayush Pai.
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              <span className="about-chip">Science Fiction</span>
                              <span className="about-chip">Super Heroes</span>
                              <span className="about-chip">37 pages</span>
                            </div>
                          </div>
                        </div>

                        <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                          Once there was an astronaut, and he liked to eat cakes. So, while he
                          was going to space he took a cake factory with him…
                        </p>

                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                          <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                              Details
                            </h3>
                            <ul className="mt-3 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-200">
                              <li>
                                <strong>Genre</strong> — Science Fiction
                              </li>
                              <li>
                                <strong>Category</strong> — Super Heroes
                              </li>
                              <li>
                                <strong>Pages</strong> — 37
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                              Readers say
                            </h3>
                            <blockquote className="mt-3 rounded-xl border border-black/10 bg-white/50 p-4 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200">
                              “This is a nice story. The concept and storyline is engaging and
                              good.”
                              <footer className="mt-2 flex flex-wrap items-center gap-2">
                                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                                  — Nitara Kalihal
                                </span>
                                <svg
                                  width="0"
                                  height="0"
                                  className="absolute"
                                  aria-hidden="true"
                                  focusable="false"
                                >
                                  <defs>
                                    <linearGradient
                                      id="reviewStarGradient"
                                      x1="0"
                                      y1="0"
                                      x2="1"
                                      y2="1"
                                    >
                                      <stop offset="0%" stopColor="#f5edff" />
                                      <stop offset="45%" stopColor="#d9b8ff" />
                                      <stop offset="100%" stopColor="#b57edc" />
                                    </linearGradient>
                                  </defs>
                                </svg>
                                <span
                                  className="review-stars"
                                  role="img"
                                  aria-label="5 out of 5 stars"
                                >
                                  {[0, 1, 2, 3, 4].map((star) => (
                                    <svg
                                      key={star}
                                      viewBox="0 0 24 24"
                                      aria-hidden="true"
                                      className="review-star h-4 w-4"
                                    >
                                      <path
                                        fill="url(#reviewStarGradient)"
                                        d="M12 2.5l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.52l-5.88 3.09 1.12-6.55L2.48 9.42l6.58-.96L12 2.5Z"
                                      />
                                    </svg>
                                  ))}
                                </span>
                              </footer>
                            </blockquote>
                          </div>
                        </div>

                        <div className="mt-6 flex items-center gap-2">
                          <a
                            href="https://www.bribooks.com/bookstore/the-cake-lover-by-ayush-pai/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={projectPillClass}
                          >
                            Read the book
                            <ExternalIcon className="h-4 w-4 flex-none stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                          <CopyIconButton
                            url="https://www.bribooks.com/bookstore/the-cake-lover-by-ayush-pai/"
                            ariaLabel="Copy link to The Cake Lover"
                          />
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

      <footer className="mt-32 flex-none" style={{ animationDelay: "0.25s" }}>
        <div className="sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 pt-10 pb-16 sm:px-8 lg:px-12">
              <TiltCard
                reveal="blur"
                innerClass="flex flex-col items-center gap-3 rounded-2xl card-copy border border-black px-6 py-6 text-center"
              >
                <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-3">
                  <span aria-hidden="true"></span>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300">
                    © <span data-current-year></span> Ayush Pai. All rights reserved.
                  </p>
                  <a
                    href="https://github.com/ayushkpai"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub — ayushkpai"
                    className="inline-flex h-9 w-9 flex-none items-center justify-center justify-self-end rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                  >
                    <GitHubSmallIcon className="h-4 w-4 flex-none fill-current" />
                  </a>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
