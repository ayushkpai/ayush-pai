import type { Metadata } from "next";
import Link from "next/link";
import "./not-found.css";

export const metadata: Metadata = {
  title: "404 — Ayush Pai",
  description: "Page not found — Ayush Pai",
};

export default function NotFound() {
  return (
    <div className="not-found-page">
      <main className="card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          id="logo"
          src="/images/logo.png"
          alt="Ayush Pai"
          width="1254"
          height="1254"
          className="logo"
        />
        <p className="eyebrow">404 · Not found</p>
        <p className="code" aria-hidden="true">
          404
        </p>
        <h1>This page got scrambled.</h1>
        <p className="lede">
          The link is broken or the page has moved. Let&apos;s get you back to
          familiar ground.
        </p>
        <Link href="/" className="home">
          Back Home
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </main>
    </div>
  );
}
