"use client";

import Link from "next/link";
import TiltCard from "./TiltCard";
import { GitHubSmallIcon } from "./Icons";
import { useSite } from "./SiteContext";
import { projects } from "@/data/site";
import { navSections, projectSlug } from "@/lib/site";

type NavProps = {
  activeKey: string;
  projectListId?: string;
  compact?: boolean;
  onNavigate?: () => void;
};

export function NavList({ activeKey, projectListId, compact, onNavigate }: NavProps) {
  const { openGithubSheet } = useSite();
  const linkClass = (key: string) =>
    `page-nav-link${activeKey === key ? " is-active" : ""}`;
  const ariaCurrent = (key: string) => (activeKey === key ? "page" : undefined);

  return (
    <ul
      className={
        compact
          ? "flex flex-col gap-1.5"
          : "flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto"
      }
    >
      {navSections.map((section) => (
        <li key={section.key}>
          <Link
            href={section.href}
            className={linkClass(section.key)}
            aria-current={ariaCurrent(section.key)}
            onClick={onNavigate}
          >
            {section.label}
          </Link>
          {section.key === "links" ? (
            <ul className="mb-1 ml-2 flex flex-col border-l border-black/10 pl-2 dark:border-white/10">
              <li>
                <button
                  type="button"
                  onClick={openGithubSheet}
                  className="page-nav-sublink w-full text-left"
                >
                  GitHub
                </button>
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
          ) : null}
          {section.key === "projects" ? (
            <ul
              id={projectListId}
              className="mb-1 ml-2 flex flex-col border-l border-black/10 pl-2 dark:border-white/10"
            >
              {projects.map((project, index) => (
                <li key={`${project.name}-${index}`}>
                  <Link
                    href={`/projects/${projectSlug(project.name)}/`}
                    className="page-nav-sublink"
                    onClick={onNavigate}
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function Sidebar({ activeKey }: { activeKey: string }) {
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
      <NavList activeKey={activeKey} projectListId="pageNavProjects" />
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
export function Footer() {
  return (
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
  );
}
