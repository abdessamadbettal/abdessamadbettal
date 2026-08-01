"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useReducedMotion } from "@/lib/use-media-query";
import { cn } from "@/lib/utils";

const variants = {
  solid: "bg-ink text-paper hover:bg-ink-2",
  ghost: "border border-hairline text-ink hover:border-ink",
  invert: "bg-paper text-ink hover:bg-faint",
  "invert-ghost": "border border-hairline-invert text-paper hover:border-paper",
} as const;

/**
 * A link that leans toward the cursor inside its own bounds. Used only on the
 * primary calls to action — if everything is magnetic, nothing is.
 */
export function MagneticLink({
  href,
  children,
  className,
  variant = "solid",
  strength = 0.32,
  target,
  rel,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  strength?: number;
  target?: string;
  rel?: string;
}) {
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 180, damping: 16, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 180, damping: 16, mass: 0.4 });

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduced) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - (bounds.left + bounds.width / 2)) * strength);
    rawY.set((event.clientY - (bounds.top + bounds.height / 2)) * strength);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.a
      href={href}
      target={target}
      rel={rel}
      style={reduced ? undefined : { x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onBlur={reset}
      className={cn(
        "group/btn inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
    </motion.a>
  );
}
