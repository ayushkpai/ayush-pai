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
import { copyPillButtonClass, projectPillClass } from "@/lib/site";
import { useSite } from "./SiteContext";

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

export function AboutSection() {
  return (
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
          <Link
            href="/projects"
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
          </Link>
        </div>
      </TiltCard>
    </section>
  );
}

export function LinksSection() {
  const { openGithubSheet } = useSite();
  return (
    <section id="links" style={{ animationDelay: "0.05s" }}>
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
  );
}

export function ProjectsSection() {
  const {
    selectedFilters,
    allActive,
    filterOpen,
    openFilterDrawer,
  } = useSite();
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
    <section id="projects" style={{ animationDelay: "0.15s" }}>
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
  );
}

export function EventsSection() {
  return (
    <section id="events" style={{ animationDelay: "0.17s" }}>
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
  );
}

export function CompetitionsSection() {
  return (
    <section id="competitions" style={{ animationDelay: "0.18s" }}>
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
  );
}

export function CertificatesSection() {
  return (
    <section id="certificates" style={{ animationDelay: "0.18s" }}>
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
  );
}

export function PayItForwardSection() {
  return (
    <section id="pay-it-forward" style={{ animationDelay: "0.18s" }}>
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
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" style={{ animationDelay: "0.18s" }}>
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
  );
}

export function IgniteSection() {
  return (
    <section id="ignite" style={{ animationDelay: "0.18s" }}>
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
  );
}

export function DotfilesSection() {
  return (
    <section id="dotfiles" style={{ animationDelay: "0.2s" }}>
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
              <Link
                href="/ignite"
                className="font-semibold text-[#5966cc] underline decoration-[#5966cc]/40 underline-offset-2 transition hover:text-[#eb58e3] hover:decoration-[#eb58e3] dark:text-[#8c97ea] dark:decoration-[#8c97ea]/40 dark:hover:text-[#eb58e3]"
              >
                Ignite
              </Link>{" "}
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
  );
}

export function ApSection() {
  return (
    <section id="ap" style={{ animationDelay: "0.22s" }}>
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
  );
}

export function CakeLoverSection() {
  return (
    <section id="cake-lover" style={{ animationDelay: "0.25s" }}>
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
  );
}
