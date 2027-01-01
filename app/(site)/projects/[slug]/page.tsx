import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageContainer from "@/components/PageContainer";
import { projects } from "@/data/site";
import { projectSlug, safeUrl } from "@/lib/site";

const categoryLabels: Record<string, string> = {
  game: "Game",
  tool: "Tool",
  book: "Book",
  fun: "Fun",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: projectSlug(project.name) }));
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => projectSlug(item.name) === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Ayush Pai`,
    description:
      project.blurb || project.info?.about || `${project.name} by Ayush Pai`,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => projectSlug(item.name) === slug);
  if (!project) notFound();

  const info = project.info || { about: "", highlights: [], tech: [] };
  const categoryLabel = categoryLabels[project.category] || "Project";
  const url = safeUrl(project.url);
  const action = project.action || "Open project";
  const about = info.about || "";
  const highlights = (info.highlights || []).filter(Boolean);
  const tech = (info.tech || []).filter(Boolean);
  const controls = (info.controls || []).filter(
    (control) => control && control.keys && control.keys.length,
  );

  return (
    <PageContainer>
      <div className="mb-8">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-4 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3]/70 hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] active:bg-[#eb58e3]/15 dark:border-[#8c97ea]/60 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3]/70 dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
          >
            <path
              d="M19 12H5m6-5-5 5 5 5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Back to projects</span>
        </Link>
      </div>

      <header className="mb-10">
        <div className="mb-5 flex items-center gap-4" data-reveal="heading">
          <p className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400">
            $ cd projects/{slug}
          </p>
          <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
        </div>

        <div className="flex items-start gap-4" data-reveal="up">
          <span
            className="mt-1 inline-flex h-12 w-12 flex-none items-center justify-center rounded-2xl border border-black/10 bg-[#5966cc]/5 text-[#5966cc] dark:border-white/10 dark:bg-[#8c97ea]/10 dark:text-[#8c97ea]"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              dangerouslySetInnerHTML={{ __html: project.icon || "" }}
            />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5966cc] dark:text-[#8c97ea]">
              {categoryLabel}
            </p>
            <h1
              id="projectTitle"
              className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-100"
            >
              {project.name}
            </h1>
          </div>
        </div>

        <p
          id="projectBlurb"
          className="mt-6 max-w-2xl text-lg font-semibold leading-8 text-black dark:text-white"
          data-reveal="up"
        >
          {project.blurb}
        </p>
        {about ? (
          <p
            className="mt-4 max-w-2xl text-base leading-7 text-zinc-700 dark:text-zinc-300"
            data-reveal="up"
          >
            {about}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3" data-reveal="up">
          <a
            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3]/70 hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] active:bg-[#eb58e3]/15 dark:border-[#8c97ea]/60 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3]/70 dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{action}</span>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
              <path
                d="M6 5h5v5M11 5 5 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          {project.github ? (
            <a
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3]/70 hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] active:bg-[#eb58e3]/15 dark:border-[#8c97ea]/60 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3]/70 dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
              href={safeUrl(project.github)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M6 5h5v5M11 5 5 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          ) : null}
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {highlights.length ? (
          <section
            className="rounded-2xl card-copy border border-black p-6"
            data-reveal="up"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5966cc] dark:text-[#8c97ea]">
              Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex gap-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#5966cc] dark:bg-[#8c97ea]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {tech.length ? (
          <section
            className="rounded-2xl card-copy border border-black p-6"
            data-reveal="up"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5966cc] dark:text-[#8c97ea]">
              Built with
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {tech.map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-[#eb58e3]/30 bg-[#eb58e3]/5 px-3 py-1 text-sm font-semibold text-[#eb58e3] dark:border-[#eb58e3]/30 dark:bg-[#eb58e3]/10 dark:text-[#eb58e3]"
                >
                  {label}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {controls.length ? (
          <section
            className="rounded-2xl card-copy border border-black p-6 lg:col-span-2"
            data-reveal="up"
          >
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5966cc] dark:text-[#8c97ea]">
              Controls
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {controls.map((control, index) => {
                const keys = (
                  Array.isArray(control.keys) ? control.keys : [control.keys]
                ).filter(Boolean);
                return (
                  <li
                    key={`${control.action}-${index}`}
                    className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="flex flex-wrap gap-1.5">
                      {keys.map((key) => (
                        <kbd
                          key={key}
                          className="rounded-md border border-black/15 bg-[#f5f4fb] px-2 py-1 font-mono text-[0.7rem] font-semibold text-zinc-800 dark:border-white/15 dark:bg-[#0e0d1a] dark:text-zinc-200"
                        >
                          {key}
                        </kbd>
                      ))}
                    </span>
                    <span>{control.action || ""}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </PageContainer>
  );
}
