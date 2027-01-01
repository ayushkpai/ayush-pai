export function safeUrl(url?: string | null): string {
  const value = String(url ?? "").trim();
  if (!value) return "#";
  if (/^(https?:\/\/|\/|#)/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return "#";
  return value;
}

export function projectSlug(name: string): string {
  return String(name ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const projectPillClass =
  "group inline-flex min-w-0 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 px-5 py-2 text-sm font-semibold text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.12)] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1),0_10px_25px_rgba(235,88,227,0.18)] active:bg-[#eb58e3]/20 dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]";

export const copyPillButtonClass =
  "copy-link-btn inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border-2 border-[#5966cc]/60 bg-[#5966cc]/5 text-[#5966cc] shadow-[0_0_0_4px_rgba(89,102,204,0.08),0_8px_20px_rgba(89,102,204,0.12)] transition hover:border-[#eb58e3] hover:bg-[#eb58e3]/10 hover:text-[#eb58e3] hover:shadow-[0_0_0_4px_rgba(235,88,227,0.1),0_10px_25px_rgba(235,88,227,0.18)] active:bg-[#eb58e3]/20 dark:border-[#8c97ea]/50 dark:bg-[#8c97ea]/5 dark:text-[#8c97ea] dark:hover:border-[#eb58e3] dark:hover:bg-[#eb58e3]/10 dark:hover:text-[#eb58e3]";

export const githubCardIconPath =
  "M12 2C6.475 2 2 6.588 2 12.253c0 4.537 2.862 8.369 6.838 9.727.5.09.687-.218.687-.487 0-.243-.013-1.05-.013-1.91C7 20.059 6.35 18.957 6.15 18.38c-.113-.295-.6-1.205-1.025-1.448-.35-.192-.85-.667-.013-.68.788-.012 1.35.744 1.538 1.051.9 1.551 2.338 1.116 2.912.846.088-.666.35-1.115.638-1.371-2.225-.256-4.55-1.14-4.55-5.062 0-1.115.387-2.038 1.025-2.756-.1-.256-.45-1.307.1-2.717 0 0 .837-.269 2.75 1.051.8-.23 1.65-.346 2.5-.346.85 0 1.7.115 2.5.346 1.912-1.333 2.75-1.05 2.75-1.05.55 1.409.2 2.46.1 2.716.637.718 1.025 1.628 1.025 2.756 0 3.934-2.337 4.806-4.562 5.062.362.32.675.936.675 1.897 0 1.371-.013 2.473-.013 2.82 0 .268.188.589.688.486a10.039 10.039 0 0 0 4.932-3.74A10.447 10.447 0 0 0 22 12.253C22 6.588 17.525 2 12 2Z";

export const githubSmallIconPath =
  "M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z";

export const navSections = [
  { key: "about", label: "About", href: "/about" },
  { key: "links", label: "Links", href: "/links" },
  { key: "projects", label: "Projects", href: "/projects" },
  { key: "events", label: "Events", href: "/events" },
  { key: "competitions", label: "Competitions", href: "/competitions" },
  { key: "certificates", label: "Certificates", href: "/certificates" },
  { key: "pay-it-forward", label: "Pay It Forward", href: "/pay-it-forward" },
  { key: "testimonials", label: "Testimonials", href: "/testimonials" },
  { key: "ignite", label: "Ignite", href: "/ignite" },
  { key: "dotfiles", label: "dotfiles", href: "/dotfiles" },
  { key: "ap", label: "ap", href: "/ap" },
  { key: "cake-lover", label: "Cake Lover", href: "/cake-lover" },
] as const;

export function normalizePathname(pathname: string | null | undefined): string {
  const value = String(pathname || "/");
  const trimmed = value.replace(/\/+$/, "");
  return trimmed || "/";
}

export function activeSectionForPath(pathname: string | null | undefined): string {
  const normalized = normalizePathname(pathname);
  if (normalized === "/") return "";
  if (normalized === "/projects" || normalized.startsWith("/projects/")) return "projects";
  const match = navSections.find((section) => section.href === normalized);
  return match?.key ?? "";
}
