"use client";

import Link from "next/link";
import { useState } from "react";
import TiltCard from "./TiltCard";
import { CheckIcon, CopyIcon, ExternalIcon, GitHubSmallIcon } from "./Icons";
import { copyPillButtonClass, projectPillClass, projectSlug, safeUrl } from "@/lib/site";
import type { Certificate, PayItForwardEntry, Project, Testimonial, TimelineEntry } from "@/data/site";
import { projectRevealVariants } from "@/data/site";

export function ProjectCard({
  project,
  index,
  hidden,
}: {
  project: Project;
  index: number;
  hidden: boolean;
}) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  const slug = projectSlug(project.name);
  const url = safeUrl(project.url);

  return (
    <TiltCard
      reveal={reveal}
      category={project.category || "other"}
      className={hidden ? "hidden" : ""}
      hidden={hidden}
      innerClass="rounded-2xl card-copy border border-black p-6"
    >
      <h2 className="flex items-center gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 flex-none"
          dangerouslySetInnerHTML={{ __html: project.icon }}
        />
        <span className="min-w-0 flex-1">{project.name}</span>
        <span className="flex flex-none items-center gap-1">
          <Link
            href={`/projects/${slug}/`}
            className="tooltip-btn inline-flex h-8 w-8 flex-none items-center justify-center rounded-full text-[#5966cc]/55 transition hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] focus-visible:bg-[#eb58e3]/10 focus-visible:text-[#eb58e3] active:bg-[#eb58e3]/15 dark:text-[#8c97ea]/60 dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3] dark:focus-visible:bg-[#eb58e3]/10 dark:focus-visible:text-[#eb58e3]"
            data-tooltip="Project info"
            aria-label={`Project info for ${project.name}`}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-4 w-4">
              <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
            </svg>
          </Link>
          {project.github ? (
            <a
              href={safeUrl(project.github)}
              target="_blank"
              rel="noopener noreferrer"
              className="tooltip-btn inline-flex h-8 w-8 flex-none items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 text-[#5966cc] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
              data-tooltip="GitHub"
              aria-label={`Open ${project.name} on GitHub`}
              title="GitHub"
            >
              <GitHubSmallIcon className="h-4 w-4 fill-current" />
            </a>
          ) : null}
        </span>
      </h2>
      <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{project.blurb}</p>
      <div className="mt-6 flex items-center gap-2">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={projectPillClass}
          data-game-link={project.category === "game" ? "true" : undefined}
        >
          {project.action}
          <ExternalIcon className="h-4 w-4 stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <button
          type="button"
          className={copyPillButtonClass}
          data-copy-url={url}
          data-tooltip="Copy link"
          aria-label={`Copy link to ${project.name}`}
        >
          <CopyIcon />
          <CheckIcon />
        </button>
      </div>
    </TiltCard>
  );
}

function timelineMeta(item: TimelineEntry) {
  const parts = [item.date, item.location].filter(Boolean);
  if (!parts.length) return null;
  return (
    <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
      {parts.join(" · ")}
    </p>
  );
}

export function EventCard({ event, index }: { event: TimelineEntry; index: number }) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  return (
    <TiltCard reveal={reveal} innerClass="rounded-2xl card-copy border border-black p-6">
      <h2 className="flex items-start gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 flex-none"
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 11h18" />
        </svg>
        <span className="min-w-0 flex-1">{event.name}</span>
      </h2>
      {timelineMeta(event)}
      {event.description ? (
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{event.description}</p>
      ) : null}
    </TiltCard>
  );
}

export function CompetitionCard({ item, index }: { item: TimelineEntry; index: number }) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  return (
    <TiltCard reveal={reveal} innerClass="rounded-2xl card-copy border border-black p-6">
      <h2 className="flex items-start gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 flex-none"
        >
          <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a2 2 0 0 0 0 4h1M17 6h3a2 2 0 0 1 0 4h-1" />
        </svg>
        <span className="min-w-0 flex-1">{item.name}</span>
      </h2>
      {timelineMeta(item)}
      {item.description ? (
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{item.description}</p>
      ) : null}
    </TiltCard>
  );
}

export function CertificateCard({ item, index }: { item: Certificate; index: number }) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");
  const metaParts = [item.issuer, item.date].filter(Boolean);
  const image = item.image ? safeUrl(item.image) : "";

  return (
    <TiltCard reveal={reveal} innerClass="rounded-2xl card-copy border border-black p-6">
      {image ? (
        <button
          type="button"
          className={`${
            status === "loading" ? "cert-preview-loading" : ""
          } ${status === "error" ? "cert-preview-error" : ""} group relative mb-4 block w-full cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-white/50 dark:border-white/10 dark:bg-white/5`}
          aria-label={`Preview ${item.name} certificate`}
          data-lightbox-src={image}
          data-lightbox-alt={`${item.name} certificate`}
          data-lightbox-caption={`${item.name}${item.issuer ? ` — ${item.issuer}` : ""}`}
        >
          <div className="cert-preview-placeholder absolute inset-0 flex flex-col items-center justify-center gap-2 text-zinc-400 dark:text-zinc-500">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-8 w-8"
            >
              <circle cx="12" cy="9" r="5" />
              <path d="m9 13-1 8 4-2 4 2-1-8" />
            </svg>
            <span
              className={`cert-preview-fallback ${
                status === "error" ? "" : "hidden"
              } text-[0.65rem] font-medium uppercase tracking-[0.12em]`}
            >
              Preview unavailable
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={`${item.name} certificate`}
            loading="lazy"
            decoding="async"
            style={status === "error" ? { display: "none" } : undefined}
            className="relative h-36 w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
            onLoad={() => setStatus("loaded")}
            onError={() => setStatus("error")}
          />
        </button>
      ) : null}
      <h2 className="flex items-start gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 flex-none"
        >
          <circle cx="12" cy="9" r="5" />
          <path d="m9 13-1 8 4-2 4 2-1-8" />
        </svg>
        <span className="min-w-0 flex-1">{item.name}</span>
      </h2>
      {metaParts.length ? (
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
          {metaParts.join(" · ")}
        </p>
      ) : null}
    </TiltCard>
  );
}

export function PayItForwardCard({
  item,
  index,
}: {
  item: PayItForwardEntry;
  index: number;
}) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  return (
    <TiltCard reveal={reveal} innerClass="rounded-2xl card-copy border border-black p-6">
      <h2 className="flex items-start gap-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-6 w-6 flex-none"
        >
          <path d="M12 21s-7-4.5-9-9.5C1.5 8 3.5 5 6.8 5c2 0 3.6 1 5.2 2.8C13.6 6 15.2 5 17.2 5 20.5 5 22.5 8 21 11.5 19 16.5 12 21 12 21Z" />
        </svg>
        <span className="min-w-0 flex-1">{item.name}</span>
      </h2>
      {item.description ? (
        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-200">{item.description}</p>
      ) : null}
      {item.helped ? (
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-emerald-600 dark:text-emerald-400">
          Helped: {item.helped}
        </p>
      ) : null}
      {item.url ? (
        <div className="mt-6 flex items-center gap-2">
          <a
            href={safeUrl(item.url)}
            target="_blank"
            rel="noopener noreferrer"
            className={projectPillClass}
          >
            View
            <ExternalIcon className="h-4 w-4 stroke-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <button
            type="button"
            className={copyPillButtonClass}
            data-copy-url={safeUrl(item.url)}
            data-tooltip="Copy link"
            aria-label={`Copy link for ${item.name}`}
          >
            <CopyIcon />
            <CheckIcon />
          </button>
        </div>
      ) : null}
    </TiltCard>
  );
}

export function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const reveal = projectRevealVariants[index % projectRevealVariants.length];
  return (
    <TiltCard reveal={reveal} innerClass="rounded-2xl card-copy border border-black p-6">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5 text-[#5966cc]/50 dark:text-[#8c97ea]/60"
      >
        <path d="M9.5 5C6 6.5 4 9.5 4 13v6h6v-6H7c.2-2 1.3-3.6 3.3-4.6L9.5 5Zm10 0C16 6.5 14 9.5 14 13v6h6v-6h-3c.2-2 1.3-3.6 3.3-4.6L19.5 5Z" />
      </svg>
      <blockquote className="mt-3 text-sm text-zinc-700 dark:text-zinc-200">
        {testimonial.quote}
      </blockquote>
      {testimonial.name ? (
        <p className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {testimonial.name}
        </p>
      ) : null}
      {testimonial.role ? (
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{testimonial.role}</p>
      ) : null}
    </TiltCard>
  );
}

export function EmptyCard({ message }: { message: string }) {
  return (
    <p
      className="rounded-2xl card-copy border border-black p-6 text-sm text-zinc-700 dark:text-zinc-200 sm:col-span-2"
      data-reveal="up"
    >
      {message}
    </p>
  );
}
