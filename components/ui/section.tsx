import { cn } from "@/lib/utils";
import { Reveal, WordReveal } from "./reveal";

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-352 px-5 py-24 sm:px-8 md:py-32 lg:px-12",
        className,
      )}
    >
      {children}
    </section>
  );
}

/**
 * Section chrome. The eyebrow carries a real count rather than a decorative
 * number, so the label earns its line.
 */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <header className={cn("max-w-4xl", className)}>
      <Reveal>
        <p className="eyebrow flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-ink"
          />
          {eyebrow}
        </p>
      </Reveal>

      <WordReveal
        as="h2"
        text={title}
        delay={0.05}
        className="mt-6 text-headline text-ink"
      />

      {intro ? (
        <Reveal delay={0.14}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </header>
  );
}
