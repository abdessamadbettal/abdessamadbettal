"use client";

import { motion } from "motion/react";
import { Section, SectionHeader } from "@/components/ui/section";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { focus, stackGroups, stackMarquee } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Tech() {
  const total = stackGroups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <>
      {/* Two bands running opposite ways — the page's only ambient motion. */}
      <div className="hairline-t border-b border-hairline">
        <Marquee items={stackMarquee} duration={60} className="py-4" />
        <div className="border-t border-hairline">
          <Marquee items={[...focus]} duration={45} reverse className="py-4" />
        </div>
      </div>

      <Section id="tech">
        <SectionHeader
          eyebrow={`Tech / ${total} across ${stackGroups.length} groups`}
          title="Everything I reach for, grouped by where it sits in the system."
          intro="Deepest in the PHP and JavaScript ecosystems, comfortable taking a feature from the database all the way to a deploy."
        />

        <ul className="mt-16">
          {stackGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.04}>
              <li className="group relative isolate overflow-hidden hairline-t last:border-b last:border-hairline">
                {/* Hover fill. Wipes up from the baseline and takes the text
                    to white with it — the design's one inversion trick. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out-soft group-hover:scale-y-100 motion-reduce:transition-none"
                />

                <div className="grid items-baseline gap-x-8 gap-y-4 py-7 transition-colors duration-500 md:grid-cols-[16rem_1fr] md:py-9">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-500 group-hover:text-paper md:text-3xl">
                    {group.title}
                    <span className="ml-3 align-middle font-mono text-xs font-normal tracking-widest text-faint">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </h3>

                  <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                    {group.items.map((item, itemIndex) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10% 0px" }}
                        transition={{
                          duration: 0.5,
                          delay: itemIndex * 0.035,
                          ease: EASE,
                        }}
                        className="font-mono text-sm text-muted transition-colors duration-500 group-hover:text-paper"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>
    </>
  );
}
