"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/lib/use-media-query";

/**
 * Two-part cursor: a hard dot that tracks exactly, and a ring that lags behind
 * on a spring. Both are painted with `mix-blend-mode: difference`, so the same
 * element reads black on the white page and white on the inverted section —
 * the trick that lets a monochrome design get away with one cursor.
 *
 * Pointer devices only. Touch and reduced-motion users keep the native cursor.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const enabled = fine && !reduced;

  const [active, setActive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    // Tells the stylesheet to hide the native cursor, and only then — if the
    // custom one never mounts, the real cursor is never taken away.
    document.body.dataset.customCursor = "on";

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      // Grow over anything clickable, so the cursor reports affordance.
      const target = event.target as Element | null;
      setActive(Boolean(target?.closest("a, button, [data-cursor-grow]")));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      delete document.body.dataset.customCursor;
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-90 mix-blend-difference"
    >
      <motion.span
        style={{ x, y }}
        className="absolute -ml-0.75 -mt-0.75 block size-1.5 rounded-full bg-white"
      />
      <motion.span
        style={{ x: ringX, y: ringY }}
        animate={{ scale: active ? 2.1 : 1, opacity: active ? 0.6 : 1 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -ml-4 -mt-4 block size-8 rounded-full border border-white"
      />
    </div>
  );
}
