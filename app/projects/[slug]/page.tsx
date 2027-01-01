import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageLoader from "@/components/PageLoader";
import { projects } from "@/data/site";
import { projectSlug, safeUrl } from "@/lib/site";
import "../project.css";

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
  const hasDetails = highlights.length > 0 || tech.length > 0 || controls.length > 0;
  const hasSide = tech.length > 0 || controls.length > 0;

  return (
    <div className="project-page">
      <PageLoader />
      <Link
        href="/#projects"
        className="page-backdrop"
        aria-label="Close and return to Projects"
      ></Link>
      <main className="stage">
        <div
          className="modal glass"
          role="dialog"
          aria-modal="true"
          aria-labelledby="projectTitle"
          aria-describedby="projectBlurb"
        >
          <div className="modal-body">
            <div className="project-header fade-in" style={{ animationDelay: "0.05s" }}>
              <span className="project-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dangerouslySetInnerHTML={{ __html: project.icon || "" }}
                />
              </span>
              <p className="eyebrow">{categoryLabel}</p>
            </div>
            <h1
              id="projectTitle"
              className="title drop-in-sm"
              style={{ animationDelay: "0.1s" }}
            >
              {project.name}
            </h1>
            <p
              id="projectBlurb"
              className="blurb fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              {project.blurb}
            </p>
            {about ? (
              <p className="about fade-in" style={{ animationDelay: "0.24s" }}>
                {about}
              </p>
            ) : null}
            {hasDetails ? (
              <div className="info-grid fade-in" style={{ animationDelay: "0.28s" }}>
                {highlights.length ? (
                  <section className="section">
                    <h2 className="section-label">Highlights</h2>
                    <ul className="highlights">
                      {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </section>
                ) : null}
                {hasSide ? (
                  <div className="section-stack">
                    {tech.length ? (
                      <div className="section">
                        <h2 className="section-label">Built with</h2>
                        <div className="chips">
                          {tech.map((label) => (
                            <span key={label} className="chip">
                              {label}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    {controls.length ? (
                      <div className="section controls-section">
                        <h2 className="section-label">Controls</h2>
                        <ul className="controls">
                          {controls.map((control, index) => {
                            const keys = (
                              Array.isArray(control.keys) ? control.keys : [control.keys]
                            ).filter(Boolean);
                            return (
                              <li key={`${control.action}-${index}`}>
                                <span className="keys">
                                  {keys.map((key) => (
                                    <kbd key={key}>{key}</kbd>
                                  ))}
                                </span>
                                <span className="control-action">{control.action || ""}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="actions fade-in" style={{ animationDelay: "0.34s" }}>
              <a className="btn-primary" href={url} target="_blank" rel="noopener noreferrer">
                <span>{action}</span>
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 5h5v5M11 5 5 11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <Link className="btn-close" href="/#projects">
                Close
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
