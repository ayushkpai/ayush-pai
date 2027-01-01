"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CommandPalette,
  GithubSheet,
  LaptopModal,
  Lightbox,
  MobileNavDrawer,
  ProjectFilterDrawer,
  Toasts,
  type LightboxState,
  type ToastItem,
} from "./Overlays";
import { Header, Sections, Sidebar } from "./Sections";
import PageLoader from "./PageLoader";
import { projects } from "@/data/site";

function isPhoneOrTablet() {
  const ua = navigator.userAgent || "";
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
  if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
  return false;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [githubOpen, setGithubOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState>({
    open: false,
    src: "",
    alt: "",
    caption: "",
  });
  const [laptopModal, setLaptopModal] = useState({ open: false, href: "" });
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["all"]);
  const [initialLock, setInitialLock] = useState(true);

  const heroGlowRef = useRef<HTMLDivElement>(null);
  const chillerRef = useRef<HTMLDivElement>(null);
  const toastIdRef = useRef(0);
  const copyTimersRef = useRef(new WeakMap<HTMLElement, number>());

  const allActive = selectedFilters.includes("all") || selectedFilters.length === 0;
  const categories = useMemo(() => {
    const preferredOrder = ["all", "game", "tool", "fun", "book"];
    const present = new Set(projects.map((project) => project.category).filter(Boolean));
    return [
      ...preferredOrder.filter((category) => category === "all" || present.has(category)),
      ...[...present].filter((category) => !preferredOrder.includes(category)),
    ];
  }, []);

  const toggleFilter = useCallback((filter: string) => {
    setSelectedFilters((previous) => {
      if (filter === "all") return ["all"];
      const next = new Set(previous);
      next.delete("all");
      if (next.has(filter)) next.delete(filter);
      else next.add(filter);
      if (next.size === 0) next.add("all");
      return Array.from(next);
    });
  }, []);

  const clearFilters = useCallback(() => setSelectedFilters(["all"]), []);

  const dismissToast = useCallback((id: number) => {
    setToasts((previous) =>
      previous.map((toast) => (toast.id === id ? { ...toast, leaving: true } : toast)),
    );
    window.setTimeout(() => {
      setToasts((previous) => previous.filter((toast) => toast.id !== id));
    }, 400);
  }, []);

  const showToast = useCallback(
    (message: string, tone: "success" | "error" = "success") => {
      const id = ++toastIdRef.current;
      setToasts((previous) => [
        ...previous.filter((toast) => toast.message !== message || toast.leaving),
        { id, message, tone, leaving: false },
      ]);
      window.setTimeout(() => dismissToast(id), 3500);
    },
    [dismissToast],
  );

  useEffect(() => {
    const active = toasts.filter((toast) => !toast.leaving);
    if (active.length > 3) {
      active
        .slice(0, active.length - 3)
        .forEach((toast) => dismissToast(toast.id));
    }
  }, [toasts, dismissToast]);

  useEffect(() => {
    const yearEl = document.querySelector("[data-current-year]");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    const timer = window.setTimeout(() => setInitialLock(false), 800);
    return () => window.clearTimeout(timer);
  }, []);

  const anyOverlayOpen =
    githubOpen ||
    mobileNavOpen ||
    filterOpen ||
    commandOpen ||
    lightbox.open ||
    laptopModal.open;

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen || initialLock ? "hidden" : "";
  }, [anyOverlayOpen, initialLock]);

  // Copy buttons.
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const button = target ? target.closest<HTMLElement>(".copy-link-btn") : null;
      if (!button) return;
      const url = button.dataset.copyUrl || "";
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        showToast("Copy not supported", "error");
        return;
      }
      if (!button.dataset.defaultTooltip) {
        button.dataset.defaultTooltip = button.dataset.tooltip || "Copy link";
      }
      const defaultTooltip = button.dataset.defaultTooltip;
      const successMessage = button.dataset.copyToast || "Link copied";
      navigator.clipboard
        .writeText(url)
        .then(() => {
          button.classList.add("is-copied");
          button.dataset.tooltip = "Copied!";
          showToast(successMessage);
          const existing = copyTimersRef.current.get(button);
          if (existing) window.clearTimeout(existing);
          const timer = window.setTimeout(() => {
            button.classList.remove("is-copied");
            button.dataset.tooltip = defaultTooltip;
          }, 1400);
          copyTimersRef.current.set(button, timer);
        })
        .catch(() => {
          showToast(
            button.dataset.copyToast ? "Couldn't copy" : "Couldn't copy link",
            "error",
          );
        });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, [showToast]);

  // Phone/tablet game link -> laptop modal.
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (!isPhoneOrTablet()) return;
      const target = event.target as Element | null;
      const gameLink = target ? target.closest<HTMLAnchorElement>("[data-game-link]") : null;
      if (!gameLink) return;
      event.preventDefault();
      setLaptopModal({ open: true, href: gameLink.href });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  // Lightbox triggers.
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const trigger = target ? target.closest<HTMLElement>("[data-lightbox-src]") : null;
      if (!trigger) return;
      if (trigger.classList.contains("cert-preview-error")) return;
      setLightbox({
        open: true,
        src: trigger.dataset.lightboxSrc || "",
        alt: trigger.dataset.lightboxAlt || "",
        caption: trigger.dataset.lightboxCaption || "",
      });
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  // Escape and command palette shortcut.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLaptopModal((previous) =>
          previous.open ? { open: false, href: "" } : previous,
        );
        setLightbox((previous) =>
          previous.open ? { ...previous, open: false } : previous,
        );
        setCommandOpen(false);
        setGithubOpen(false);
        setMobileNavOpen(false);
        setFilterOpen(false);
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close mobile nav when reaching the desktop breakpoint.
  useEffect(() => {
    const xlQuery = window.matchMedia("(min-width: 1280px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileNavOpen(false);
    };
    xlQuery.addEventListener("change", onChange);
    return () => xlQuery.removeEventListener("change", onChange);
  }, []);

  // Platform shortcut tooltip.
  useEffect(() => {
    const shortcutBtn = document.getElementById("shortcutBtn");
    if (!shortcutBtn) return;
    const isMac = /Mac|iPhone|iPad|iPod/i.test(
      navigator.platform || navigator.userAgent,
    );
    shortcutBtn.dataset.tooltip = isMac ? "⌘K" : "Ctrl K";
  }, []);

  // Active section highlight in the nav.
  useEffect(() => {
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        "#pageNav a[href^='#'], #mobileNavList a[href^='#']",
      ),
    );
    if (!links.length || !("IntersectionObserver" in window)) return;
    const sections = links
      .map((link) => document.querySelector(link.getAttribute("href") || ""))
      .filter((section): section is Element => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Scroll reveal.
  useEffect(() => {
    if (!document.documentElement.classList.contains("reveal-ready")) return;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!reveals.length) return;
    reveals.forEach((el) => {
      const siblings = Array.from(el.parentElement ? el.parentElement.children : []).filter(
        (child) => child.hasAttribute("data-reveal"),
      );
      const index = siblings.indexOf(el);
      if (siblings.length > 1 && index > -1) {
        el.style.setProperty("--reveal-delay", `${Math.min(index, 5) * 90}ms`);
      }
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectedFilters]);

  // Scroll hint fade + scroll progress counter.
  useEffect(() => {
    const scrollHint = document.getElementById("scrollHint");
    const scrollProgress = document.getElementById("scrollProgress");
    const el = document.getElementById("scrollProgressNumber");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ready = false;
    let token = 0;
    let rollTimer: number | null = null;

    const setValue = (label: string, animate: boolean) => {
      if (!el || el.dataset.value === label) return;
      const previous = el.dataset.value || el.textContent?.trim() || "";
      el.dataset.value = label;
      const currentToken = ++token;
      if (rollTimer) window.clearTimeout(rollTimer);
      if (!animate) {
        el.textContent = label;
        return;
      }
      const oldDigits = previous.split("");
      const newDigits = label.split("");
      const offset = newDigits.length - oldDigits.length;
      el.textContent = "";
      newDigits.forEach((digit, index) => {
        const oldDigit = index - offset >= 0 ? oldDigits[index - offset] : "";
        const cell = document.createElement("span");
        cell.className = "digit-cell";
        if (oldDigit === digit && oldDigit !== "") {
          cell.textContent = digit;
        } else {
          if (oldDigit) {
            const oldSpan = document.createElement("span");
            oldSpan.className = "digit-old";
            oldSpan.textContent = oldDigit;
            cell.append(oldSpan);
          }
          const newSpan = document.createElement("span");
          newSpan.className = "digit-new";
          newSpan.textContent = digit;
          cell.append(newSpan);
        }
        el.append(cell);
      });
      rollTimer = window.setTimeout(() => {
        if (currentToken !== token) return;
        el.textContent = label;
      }, 300);
    };

    const update = () => {
      if (scrollHint) {
        scrollHint.classList.toggle(
          "opacity-0",
          window.scrollY > window.innerHeight * 0.6,
        );
      }
      if (scrollProgress && el) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        const percent = Math.round(progress * 100);
        const label = String(Math.min(100, Math.max(1, percent)));
        setValue(label, ready && !reduce.matches);
      }
      ready = true;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (rollTimer) window.clearTimeout(rollTimer);
    };
  }, []);

  // Bubbles chiller.
  useEffect(() => {
    const bubblesChiller = chillerRef.current;
    if (!bubblesChiller) return;
    const chillerReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chillerRoot = bubblesChiller.parentElement;
    if (!chillerRoot) return;
    const chillerInset = 12;
    let chillerPos = { x: 0, y: 0 };
    let chillerPlaced = false;
    let chillerTimer: number | null = null;
    let chillerSlideTimer: number | null = null;
    let chillerMoving = false;
    let rafId = 0;

    const getChillerSize = () => ({
      width: bubblesChiller.offsetWidth || 96,
      height: bubblesChiller.offsetHeight || 64,
    });

    const getChillerCards = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>("main .card-copy, footer .card-copy"),
      ).filter((card) => card.offsetWidth > 0 && card.offsetHeight > 0);

    const getChillerCard = () => {
      const cards = getChillerCards();
      if (!cards.length) return null;
      const viewportHeight = window.innerHeight;
      const visibleCards = cards.filter((card) => {
        const rect = card.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < viewportHeight;
      });
      if (visibleCards.length) {
        return visibleCards[Math.floor(Math.random() * visibleCards.length)];
      }
      let closest = cards[0];
      let closestDistance = Infinity;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const distance =
          rect.top > viewportHeight
            ? rect.top - viewportHeight
            : rect.bottom < 0
              ? -rect.bottom
              : 0;
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = card;
        }
      });
      return closest;
    };

    const getPointOnCard = (card: HTMLElement) => {
      const cardRect = card.getBoundingClientRect();
      const rootRect = chillerRoot.getBoundingClientRect();
      const size = getChillerSize();
      const cardLeft = cardRect.left - rootRect.left;
      const cardTop = cardRect.top - rootRect.top;
      const x = Math.max(
        cardLeft + chillerInset,
        cardLeft + cardRect.width - size.width * 0.745 - chillerInset,
      );
      return {
        x: Math.min(x, Math.max(cardLeft + chillerInset, cardLeft + cardRect.width - size.width)),
        y: cardTop - Math.round(size.height * 0.915),
      };
    };

    const pickChillerPoint = () => {
      const card = getChillerCard();
      if (!card) return null;
      return getPointOnCard(card);
    };

    const placeChiller = () => {
      bubblesChiller.style.transform = `translate3d(${chillerPos.x}px, ${chillerPos.y}px, 0)`;
      bubblesChiller.classList.toggle("is-visible", chillerPlaced);
    };

    function finishChillerSlide() {
      if (!chillerMoving) return;
      chillerMoving = false;
      if (chillerSlideTimer) window.clearTimeout(chillerSlideTimer);
      bubblesChiller!.classList.remove("is-sliding");
      scheduleChillerSlide();
    }

    function scheduleChillerSlide() {
      if (chillerTimer) window.clearTimeout(chillerTimer);
      if (chillerReducedMotion.matches) return;
      chillerTimer = window.setTimeout(() => {
        let point = pickChillerPoint();
        if (!point) {
          scheduleChillerSlide();
          return;
        }
        let distance = Math.hypot(point.x - chillerPos.x, point.y - chillerPos.y);
        let attempts = 0;
        while (distance < 120 && attempts < 4) {
          const next = pickChillerPoint();
          if (!next) break;
          point = next;
          distance = Math.hypot(point.x - chillerPos.x, point.y - chillerPos.y);
          attempts += 1;
        }
        const duration = Math.max(0.7, Math.min(2.4, distance / 320));
        chillerMoving = true;
        bubblesChiller!.style.setProperty("--slide-duration", `${duration.toFixed(2)}s`);
        bubblesChiller!.classList.add("is-sliding");
        void bubblesChiller!.offsetWidth;
        chillerPos = point;
        placeChiller();
        chillerSlideTimer = window.setTimeout(finishChillerSlide, duration * 1000 + 150);
      }, 3500 + Math.random() * 4500);
    }

    const onTransitionEnd = (event: TransitionEvent) => {
      if (event.propertyName === "transform") finishChillerSlide();
    };
    bubblesChiller.addEventListener("transitionend", onTransitionEnd);

    const startChiller = () => {
      if (chillerTimer) window.clearTimeout(chillerTimer);
      if (chillerSlideTimer) window.clearTimeout(chillerSlideTimer);
      chillerMoving = false;
      bubblesChiller.classList.remove("is-sliding");
      if (!chillerPlaced) {
        const point = pickChillerPoint();
        if (point) {
          chillerPos = point;
          chillerPlaced = true;
        }
      }
      placeChiller();
      scheduleChillerSlide();
    };

    const handleChillerResize = () => {
      if (!chillerPlaced || chillerMoving) return;
      const point = pickChillerPoint();
      if (point) {
        chillerPos = point;
        placeChiller();
      }
    };

    window.addEventListener("resize", handleChillerResize);
    if (chillerReducedMotion.addEventListener) {
      chillerReducedMotion.addEventListener("change", startChiller);
    }
    rafId = requestAnimationFrame(startChiller);

    return () => {
      cancelAnimationFrame(rafId);
      if (chillerTimer) window.clearTimeout(chillerTimer);
      if (chillerSlideTimer) window.clearTimeout(chillerSlideTimer);
      window.removeEventListener("resize", handleChillerResize);
      bubblesChiller.removeEventListener("transitionend", onTransitionEnd);
      if (chillerReducedMotion.removeEventListener) {
        chillerReducedMotion.removeEventListener("change", startChiller);
      }
    };
  }, []);

  const handleToggleTheme = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage blocked: the theme still applies for this page view.
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#0e0d1a" : "#f5f4fb");
    showToast(isDark ? "Dark mode on" : "Light mode on");
  };

  const handleLaptopContinue = () => {
    const href = laptopModal.href;
    setLaptopModal({ open: false, href: "" });
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  const onHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const glow = heroGlowRef.current;
    if (!glow) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    glow.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
    glow.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    glow.style.opacity = "1";
  };

  return (
    <div className="flex w-full flex-col bg-[#f5f4fb] font-sans text-zinc-900 dark:bg-[#0e0d1a] dark:text-zinc-200">
      <div
        id="scrollProgress"
        aria-hidden="true"
        className="pointer-events-none fixed right-4 bottom-4 z-[60] rounded-full border border-black/10 bg-white/80 px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.08em] text-[#5966cc] shadow-[0_8px_20px_rgba(9,9,11,0.08)] backdrop-blur-md dark:border-white/10 dark:bg-[#141225]/80 dark:text-[#8c97ea]"
      >
        <span id="scrollProgressNumber" data-value="1">
          1
        </span>
        <span>%</span>
      </div>
      <PageLoader />

      <Sidebar activeSection={activeSection} />

      <div className="relative flex w-full flex-col xl:pl-40">
        <Header
          mobileNavOpen={mobileNavOpen}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onToggleTheme={handleToggleTheme}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <section
          className="hero-section relative m-4 overflow-hidden rounded-3xl"
          aria-label="Hero"
          onPointerMove={onHeroPointerMove}
          onPointerLeave={() => {
            if (heroGlowRef.current) heroGlowRef.current.style.opacity = "0";
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/wallpaper.png"
            alt=""
            width="1671"
            height="941"
            fetchPriority="high"
            decoding="async"
            className="hero-wallpaper absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-white/10 dark:bg-[#0e0d1a]/15"></div>
          <div
            id="heroGlow"
            ref={heroGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
          ></div>
          <div className="relative z-10 flex h-full items-center justify-center px-4">
            <div className="liquid-glass relative flex items-center justify-center gap-4 rounded-3xl px-6 py-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.png"
                alt="Ayush Pai logo"
                width="1254"
                height="1254"
                decoding="async"
                className="h-12 w-12 flex-none rounded-full border border-[#5966cc]/40 object-cover dark:border-[#8c97ea]/40"
              />
              <div className="hero-name border-l-2 border-[#5966cc] pl-4 text-left dark:border-[#8c97ea]">
                <p className="text-2xl font-bold tracking-tight text-[#5966cc] sm:text-3xl dark:text-[#8c97ea]">
                  Ayush
                </p>
                <p className="text-3xl font-bold tracking-tight text-[#eb58e3] sm:text-4xl dark:text-[#eb58e3]">
                  Pai
                </p>
              </div>
            </div>
          </div>
          <div
            id="scrollHint"
            className="liquid-glass pointer-events-none absolute top-[66%] left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 rounded-full px-4 py-2 text-zinc-900 transition-opacity duration-300 dark:text-[#2a1f7a]"
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em]">
              scroll
            </span>
            <svg
              className="h-5 w-5 animate-bounce"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </section>

        <Sections
          selectedFilters={selectedFilters}
          allActive={allActive}
          filterOpen={filterOpen}
          openFilterDrawer={() => setFilterOpen(true)}
          openGithubSheet={() => setGithubOpen(true)}
        />

        <div id="bubblesChiller" ref={chillerRef} className="bubbles-chiller" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/bubbles.png"
            alt=""
            width="1536"
            height="1024"
            loading="lazy"
            decoding="async"
          />
        </div>

        <CommandPalette
          key={commandOpen ? "open" : "closed"}
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />
        <GithubSheet open={githubOpen} onClose={() => setGithubOpen(false)} />
        <MobileNavDrawer
          open={mobileNavOpen}
          activeSection={activeSection}
          onClose={() => setMobileNavOpen(false)}
        />
        <ProjectFilterDrawer
          open={filterOpen}
          categories={categories}
          selectedFilters={selectedFilters}
          allActive={allActive}
          toggleFilter={toggleFilter}
          clearFilters={clearFilters}
          onClose={() => setFilterOpen(false)}
        />
        <Lightbox
          state={lightbox}
          onClose={() => setLightbox((previous) => ({ ...previous, open: false }))}
        />
        <LaptopModal
          open={laptopModal.open}
          onClose={() => setLaptopModal({ open: false, href: "" })}
          onContinue={handleLaptopContinue}
        />
        <Toasts toasts={toasts} onDismiss={dismissToast} />
      </div>
    </div>
  );
}
