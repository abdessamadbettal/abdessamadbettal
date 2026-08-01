"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

/**
 * WebGL loads on the client only, after the shell has painted — three.js is
 * the largest dependency on the page and nothing above the fold waits on it.
 */
const PhotoParticles = dynamic(() => import("./photo-particles"), {
  ssr: false,
});

export function HeroCanvas({
  className,
  ...rest
}: React.ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("relative", className)} {...rest}>
      <PhotoParticles className="absolute inset-0" />
    </div>
  );
}
