import { cn } from "@/lib/utils";

/**
 * Edge-to-edge scrolling band. The list is rendered twice and translated by
 * exactly -50%, which is what makes the loop seamless at any width.
 *
 * Pure CSS, so it runs on the compositor and needs no JavaScript.
 */
export function Marquee({
  items,
  duration = 45,
  reverse = false,
  className,
}: {
  items: readonly string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden mask-[linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]",
        className,
      )}
    >
      <div
        className="flex w-max shrink-0 items-center [animation-name:marquee-x] [animation-timing-function:linear] [animation-iteration-count:infinite] group-hover:[animation-play-state:paused] motion-reduce:[animation-name:none]"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex items-center"
            aria-hidden={copy === 1 || undefined}
          >
            {items.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="flex items-center gap-8 whitespace-nowrap pl-8 font-mono text-sm text-muted"
              >
                {item}
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-hairline"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
