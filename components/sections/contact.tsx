import { WordReveal, Reveal } from "@/components/ui/reveal";
import { MagneticLink } from "@/components/ui/magnetic-link";
import { site } from "@/lib/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  {
    label: "LinkedIn",
    value: "in/abdessamadbettal",
    href: site.socials.linkedin,
  },
  { label: "GitHub", value: "abdessamadbettal", href: site.socials.github },
  { label: "Portfolio", value: "abdessamad.me", href: site.url },
];

/**
 * The page's single inversion. White on black marks the end of the document
 * and gives the one call to action the loudest surface available, without
 * introducing a colour to do it.
 */
export function Contact() {
  return (
    <section id="contact" className="inverted grain">
      <div className="mx-auto w-full max-w-352 px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <p className="eyebrow flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-paper"
          />
          Contact / {site.availability}
        </p>

        <WordReveal
          as="h2"
          text="Let's talk."
          className="mt-8 font-display text-display font-extrabold text-paper"
        />

        <Reveal delay={0.12}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-faint">
            Reach out for freelance work, open-source collaboration, pro bono
            consulting, or just an engaging tech conversation. I answer every
            message I get — in Arabic, English or French.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <MagneticLink href={`mailto:${site.email}`} variant="invert">
              {site.email}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover/btn:translate-x-1"
              >
                →
              </span>
            </MagneticLink>
            <MagneticLink
              href={site.socials.linkedin}
              variant="invert-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </MagneticLink>
          </div>
        </Reveal>

        <Reveal delay={0.28}>
          <ul className="mt-24 grid sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel) => (
              <li key={channel.label} className="hairline-t">
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    channel.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group block py-6 pr-6"
                >
                  <span className="eyebrow">{channel.label}</span>
                  <span className="mt-2.5 flex items-center gap-2 font-mono text-sm text-paper">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-soft group-hover:bg-[length:100%_1px]">
                      {channel.value}
                    </span>
                    <span
                      aria-hidden="true"
                      className="translate-y-px opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
