"use client"

import React from "react"
import LogoMark from "./logo-mark"
import { cn } from "@/lib/utils"

export default function ComingSoon() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReduced(prefersReduced)

    if (prefersReduced) return

    const el = containerRef.current
    if (!el) return

    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY || 0
        // subtle parallax ranges
        el.style.setProperty("--parallax-1", `${Math.min(y * 0.06, 30)}px`)
        el.style.setProperty("--parallax-2", `${Math.min(y * 0.1, 50)}px`)
        raf = 0
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={containerRef}
      aria-labelledby="coming-title"
      className={cn(
        "relative isolate overflow-hidden",
        "px-6 py-16 md:px-10 md:py-24 lg:px-16 lg:py-12",
        "flex flex-col items-center",
        "pb-28 md:pb-36",
        "text-center", // center all text site-wide on this section
      )}
      style={{
        background:
          "radial-gradient(1200px 800px at 50% 0%, rgba(255,255,255,0.06), transparent 60%), radial-gradient(900px 600px at 80% 20%, rgba(213,180,97,0.08), transparent 55%), var(--color-background)",
      }}
    >
      {/* Decorative rays - hidden with reduced motion */}
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 opacity-30", reduced && "hidden")}
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, rgba(255,255,255,0.04), rgba(213,180,97,0.08), rgba(0,0,0,0) 55%)",
          maskImage: "radial-gradient(70% 70% at 50% 50%, black 40%, transparent 80%)",
          filter: "blur(8px)",
        }}
      />

      {/* Header with Logo - left/right layout */}
      <header className="w-full max-w-5xl flex items-center justify-between">
        <div className="flex items-center gap-3" style={{ transform: "translateY(var(--parallax-1))" }}>
          <LogoMark className="size-12 md:size-14" />
          <p className="text-sm tracking-widest text-[color:var(--brand-text)]/80">Charmed Content Studio</p>
        </div>
        <div className="text-right" style={{ transform: "translateY(var(--parallax-1))" }}>
          <span className="text-xs opacity-70">Devon, UK</span>
        </div>
      </header>

      {/* Hero Copy */}
      <div className="mt-14 md:mt-20 w-full max-w-5xl">
        <div
          className="rounded-2xl p-6 md:p-10"
          style={{
            background: "linear-gradient( to bottom right, rgba(255,255,255,0.06), rgba(255,255,255,0.02) )",
            boxShadow: "0 24px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            transform: "translateY(var(--parallax-2))",
          }}
        >
          <div className="space-y-6 text-center">
            {/* Heading with gradient background */}
            <h1
              id="coming-title"
              className="text-balance font-serif text-4xl md:text-6xl lg:text-7xl tracking-wide"
              style={{
                background: "linear-gradient(135deg, var(--gold-1), var(--gold-2) 60%, var(--gold-3))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                textShadow: "0 2px 0 rgba(0,0,0,0.25), 0 6px 18px rgba(0,0,0,0.35)",
                transform: reduced ? undefined : "translateZ(0)",
              }}
            >
              COMING SOON
            </h1>

            {/* Subheading */}
            <h2
              className="text-pretty font-serif text-2xl md:text-3xl lg:text-4xl"
              style={{
                color: "var(--brand-white)",
                textShadow:
                  "0 1px 0 rgba(255,255,255,0.08), 0 10px 20px rgba(0,0,0,0.35), 0 0 0.5px rgba(255,255,255,0.2)",
              }}
            >
              Charmed Content Studio
            </h2>

            {/* Description */}
            <p className="text-sm md:text-base text-[color:var(--brand-text)]/85">
              Where Luxury Brands Find Their Magic
            </p>

            {/* Section Title and Paragraphs */}
            <div className="mt-6 max-w-3xl mx-auto space-y-4 text-center">
              <h3 className="font-serif uppercase tracking-[0.2em] text-sm md:text-base text-[color:var(--brand-text)]/80">
                DEVON LUXURY CONTENT STUDIO
              </h3>
              <p className="text-sm md:text-base text-[color:var(--brand-text)]/85">
                A new era of luxury storytelling is arriving in Devon.
              </p>
              <p className="text-sm md:text-base text-[color:var(--brand-text)]/85">
                A luxury content and lifestyle studio, soon to open in the heart of Devon.
              </p>
              <p className="text-sm md:text-base text-[color:var(--brand-text)]/85">
                Created for visionary brands and entrepreneurs, Charmed Content Studio is where storytelling meets
                sophistication. Our space is designed to capture elegance, evoke emotion, and weave a little magic into
                every frame.
              </p>
            </div>

            {/* 3D image cards */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Exclusive */}
              <div className="card-3d rounded-xl overflow-hidden border border-[color:var(--color-border)]/60 bg-[color:var(--color-card)]/60 backdrop-blur">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/images/exclusive-hero.jpg"
                    alt="Exclusive — horizontal luxury interior"
                    className="card-3d-img h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-lg tracking-wide" style={{ color: "var(--brand-white)" }}>
                    Exclusive
                  </h4>
                </div>
              </div>

              {/* Refined */}
              <div className="card-3d rounded-xl overflow-hidden border border-[color:var(--color-border)]/60 bg-[color:var(--color-card)]/60 backdrop-blur">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/images/refined-hero.jpg"
                    alt="Refined — horizontal luxury interior"
                    className="card-3d-img h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-lg tracking-wide" style={{ color: "var(--brand-white)" }}>
                    Refined
                  </h4>
                </div>
              </div>

              {/* Unforgettable */}
              <div className="card-3d rounded-xl overflow-hidden border border-[color:var(--color-border)]/60 bg-[color:var(--color-card)]/60 backdrop-blur">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src="/images/unforgettable-hero.jpg"
                    alt="Unforgettable — horizontal luxury interior"
                    className="card-3d-img h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-lg tracking-wide" style={{ color: "var(--brand-white)" }}>
                    Unforgettable
                  </h4>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href="#waitlist"
                className={cn(
                  "inline-flex select-none items-center justify-center rounded-full px-6 py-3 md:px-8 md:py-4",
                  "text-sm md:text-base font-medium tracking-wide",
                  "transition-transform duration-300 will-change-transform",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                )}
                style={{
                  color: "var(--primary-foreground)",
                  background: "linear-gradient(135deg, var(--gold-1), var(--gold-2) 60%, var(--gold-3))",
                  boxShadow: "inset 0 2px 6px rgba(0,0,0,0.25), 0 10px 24px rgba(0,0,0,0.35)",
                  transform: reduced ? undefined : "translateZ(0)",
                }}
                onMouseEnter={(e) => {
                  if (reduced) return
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-3px) scale(1.06)"
                }}
                onMouseLeave={(e) => {
                  if (reduced) return
                  ;(e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0) scale(1)"
                }}
              >
                Join the Waiting List
              </a>
            </div>
          </div>
        </div>

        {/* Subtle footer */}
        <div className="mx-auto mt-22 md:mt-42 text-center text-xs opacity-70">
          <span>© {new Date().getFullYear()} Charmed Content Studio</span>
        </div>
      </div>

      <style jsx>{`
        .shimmer {
          background-size: 200% 100%;
          animation: shimmer 2.4s linear infinite;
        }
        @keyframes shimmer {
          0% {
            background-position: -100% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
        .card-3d {
          perspective: 1000px;
        }
        .card-3d-img {
          transform: rotateY(20deg);
          transform-style: preserve-3d;
          transition: transform 0.5s ease-in-out;
        }
        .card-3d:hover .card-3d-img {
          transform: rotateY(0deg);
        }
      `}</style>
    </section>
  )
}
