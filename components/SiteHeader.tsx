"use client";

import Link from "next/link";
import GradualBlur from "./GradualBlur";
import { useWorkBackground } from "./PageTransitionProvider";

export function SiteHeader() {
  const { auroraAnimated, setAuroraAnimated } = useWorkBackground();

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex w-full items-baseline justify-between overflow-visible px-5 py-4 md:py-5">
      <GradualBlur
        position="top"
        height="var(--site-header-blur-height)"
        strength={2}
        divCount={6}
        curve="bezier"
        exponential
        opacity={1}
        zIndex={0}
        className="site-header-blur"
        style={{ top: "calc(var(--site-header-blur-offset) * -1)", bottom: "auto" }}
      />
      <div className="relative z-[1] flex flex-col items-start gap-x-1 gap-y-1 md:flex-row md:items-baseline">
        <Link className="header-readable text-heading-sm shrink-0 font-bold leading-none md:text-heading-sm-pc" href="/">
          soh okano
        </Link>
        <div className="header-readable text-caption uppercase tracking-[0.12em]">
          <span aria-hidden="true" className="hidden md:inline">
            {" · "}
          </span>
          Product Designer · Tokyo
        </div>
      </div>
      <button
        aria-label={auroraAnimated ? "Pause Aurora animation" : "Play Aurora animation"}
        aria-pressed={auroraAnimated}
        className="hover-only-motion relative z-[1] flex items-center gap-2 p-0"
        onClick={() => setAuroraAnimated(!auroraAnimated)}
        type="button"
      >
        <span className="text-body-sm text-text-100">Motion</span>
        <span aria-hidden="true" className="hover-only-motion-target flex shrink-0 rounded-full bg-black/10 p-2 text-text-100 transition-colors">
          {auroraAnimated ? (
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" />
              <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" />
            </svg>
          ) : (
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" />
            </svg>
          )}
        </span>
      </button>
    </header>
  );
}
