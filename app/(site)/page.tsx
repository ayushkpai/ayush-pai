import Link from "next/link";
import Hero from "@/components/Hero";
import TiltCard from "@/components/TiltCard";
import { navSections } from "@/lib/site";

const descriptions: Record<string, string> = {
  about: "Who I am, what I use, and the cubes I solve.",
  links: "GitHub, Pai & Co, and where to find me.",
  projects: "Games, tools, and experiments I've built.",
  events: "Hackathons and events I've been part of.",
  competitions: "Contests and challenges I've entered.",
  certificates: "Certificates I've earned along the way.",
  "pay-it-forward": "Ways I've tried to help others.",
  testimonials: "Kind words from people I've worked with.",
  ignite: "My zero-to-development macOS setup guide.",
  dotfiles: "My personal Mac setup and dotfiles.",
  ap: "A tiny interactive CLI for my links.",
  "cake-lover": "A science fiction story I wrote.",
};

export default function Page() {
  return (
    <main className="flex-auto">
      <Hero />
      <div className="mt-16 sm:mt-20">
        <div className="sm:px-8">
          <div className="mx-auto w-full max-w-7xl lg:px-8">
            <div className="relative px-4 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-2xl lg:max-w-5xl">
                <section aria-labelledby="explore-heading">
                  <div className="mb-5 flex items-center gap-4" data-reveal="heading">
                    <h2
                      id="explore-heading"
                      className="section-label font-mono text-xs font-semibold tracking-[0.05em] text-zinc-500 dark:text-zinc-400"
                    >
                      $ ls ~/
                    </h2>
                    <div className="h-px flex-1 bg-black/10 dark:bg-white/10"></div>
                  </div>
                  <p
                    className="mb-8 max-w-2xl text-base font-semibold text-black dark:text-white"
                    data-reveal="up"
                  >
                    Coding, cubing, and building things. Pick a section to explore.
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {navSections.map((section) => (
                      <TiltCard
                        key={section.key}
                        reveal="up"
                        innerClass="rounded-2xl card-copy border border-black p-6"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {section.label}
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                              {descriptions[section.key] ?? ""}
                            </p>
                          </div>
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs font-semibold text-[#5966cc] dark:text-[#8c97ea]"
                          >
                            /
                            {section.key}
                          </span>
                        </div>
                        <div className="mt-6">
                          <Link
                            href={section.href}
                            className="group inline-flex items-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] transition hover:border-[#eb58e3]/70 hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] active:bg-[#eb58e3]/15 dark:border-[#8c97ea]/60 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3]/70 dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]"
                          >
                            <span>Open</span>
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                              className="h-4 w-4 transition-transform group-hover:translate-x-1"
                            >
                              <path
                                d="M5 12h14m-6-5 5 5-5 5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        </div>
                      </TiltCard>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
