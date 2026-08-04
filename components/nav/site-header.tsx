"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import avatar from "@/public/avatar-square.jpg";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [lifted, setLifted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => setLifted(value > 24));

  // Close on Escape, and don't let the page scroll behind the open sheet.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-soft",
        lifted
          ? "border-b border-hairline bg-paper/85 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-352 items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-center gap-3">
          <Image
            src={avatar}
            alt=""
            width={36}
            height={36}
            priority
            sizes="36px"
            className="size-9 rounded-full object-cover ring-1 ring-hairline transition-all duration-500 ease-out-soft group-hover:ring-ink"
          />
          <span className="font-display text-sm font-bold tracking-tight text-ink">
            {site.initials}
          </span>
          <span className="sr-only">{site.name} — back to top</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                {/* Underline grows from the left on hover — the same
                    background-size trick used on the contact links. */}
                <a
                  href={link.href}
                  className="block px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-ink"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-soft hover:bg-[length:100%_1px]">
                    {link.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-ink-2 sm:inline-block"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid size-10 place-items-center rounded-full border border-hairline md:hidden"
          >
            <span className="sr-only">
              {menuOpen ? "Close menu" : "Open menu"}
            </span>
            <span aria-hidden="true" className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute inset-x-0 top-0 h-px bg-ink transition-transform duration-300",
                  menuOpen && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-px bg-ink transition-transform duration-300",
                  menuOpen && "-translate-y-1.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-hairline bg-paper md:hidden"
        >
          <ul className="px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <li
                key={link.href}
                className="border-b border-hairline last:border-0"
              >
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 font-display text-2xl font-bold tracking-tight text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <a
                href={site.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex rounded-full bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.16em] text-paper"
              >
                Hire me
              </a>
            </li>
          </ul>
        </motion.div>
      ) : null}
    </header>
  );
}
