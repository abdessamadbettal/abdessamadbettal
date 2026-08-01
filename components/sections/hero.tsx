"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { intro } from "@/lib/content";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Each headline line rises out of its own clip, one after the next. */
function Line({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    /* The clip box runs past the baseline and is pulled back with a negative
       margin, so descenders are never sliced by `overflow-hidden`. */
    <span className="block overflow-hidden pb-[0.14em] mb-[-0.14em]">
      <motion.span
        className="block"
        initial={{ y: "108%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // The portrait drifts and fades as the page leaves, handing off to the
      // next section rather than just scrolling out of frame.
      gsap.to("[data-hero-object]", {
        yPercent: 14,
        scale: 0.9,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      gsap.to("[data-hero-copy]", {
        yPercent: -10,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      id="top"
      /* Mobile: the portrait sits above the copy, so the top padding clears
         it. Desktop: the portrait moves into the right column and the copy is
         capped at 54% so black type never lands on black dots. */
      className="grain relative flex min-h-svh flex-col justify-end overflow-hidden pt-[46vh] sm:pt-[52vh] lg:pt-28"
    >
      {/* Exactly one screen tall, pinned to the top. The intro scatters the
          points across the full viewport before they assemble, so the canvas
          has to span it — but sizing it to the hero instead would make the
          scene's world units depend on how long the copy runs. The scene
          places the resolved portrait in the right column on desktop and the
          upper band on mobile. */}
      <HeroCanvas
        data-hero-object
        className="pointer-events-none absolute inset-x-0 top-0 h-svh"
      />

      <div className="relative mx-auto w-full max-w-352 px-5 pb-14 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2"
        >
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full">
            <svg className="w-6 h-6 text-gray-800 dark:text-white animate-pulse" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 8-4 4 4 4m8 0 4-4-4-4m-2-3-4 14"/>
              </svg>

          </span>
          {site.availability}
          <span aria-hidden="true" className="text-hairline">
            /
          </span>
          {site.location.city}, {site.location.country}
        </motion.p>

        <div data-hero-copy className="lg:max-w-[54%]">
          <h1 className="mt-8 font-display text-display font-extrabold text-ink">
            {/* The trailing space keeps the accessible name and the crawled
                text as "Abdessamad Bettal", not one run-together word. */}
            <Line delay={0.2}>Abdessamad </Line>
            <Line delay={0.32}>Bettal</Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
            className="mt-7 max-w-2xl font-display text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl"
          >
            Full Stack Developer building robust, scalable web applications —
            REST APIs in Laravel, interfaces in React, Next.js and Vue.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.68, ease: EASE }}
            className="mt-8 max-w-xl space-y-4"
          >
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticLink href="#contact">
              Get in touch
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              >
                →
              </span>
            </MagneticLink>
            <MagneticLink href="#tech" variant="ghost">
              See the stack
            </MagneticLink>
          </motion.div>
        </div>
      </div>

      {/* Facts sit on the hairline, which doubles as the section's base rule. */}
      <motion.dl
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        className="hairline-t relative mx-auto grid w-full max-w-352 grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12"
      >
        {intro.facts.map((fact) => (
          <div key={fact.label} className="py-6 pr-6">
            <dt className="eyebrow">{fact.label}</dt>
            <dd className="mt-2.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {fact.value}
            </dd>
          </div>
        ))}
      </motion.dl>
    </div>
  );
}
