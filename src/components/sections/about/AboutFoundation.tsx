"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutFoundationProps = {
  label?: string;
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const pillars = [
  {
    tag: "Craftsmanship",
    text: "Every residential and commercial project is executed with precision engineering, master craftsmanship, and uncompromising quality.",
  },
  {
    tag: "Communication",
    text: "Direct site lead communication and transparent progress tracking keep clients informed and confident throughout every phase.",
  },
  {
    tag: "Professionalism",
    text: "Rooted in decades of trust and reliability, Hoffman Builder delivers exceptional structural beauty built to endure for generations.",
  },
];

export default function AboutFoundation({
  label = "About Hoffman",
  title = "Built on a Foundation of Trust.",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991863-jozlr9w8.jpg",
  imageAlt = "Hoffman Builder custom residential estate exterior construction in Lakewood NJ",
  ariaLabel,
  className,
}: AboutFoundationProps) {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      aria-label={ariaLabel ?? title}
      className={cn("relative z-10 bg-secondary py-[var(--section-space)] text-secondary-foreground rounded-t-[50vw] sm:rounded-t-[35vw] overflow-hidden", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center pt-8">
        {label && (
          <p className="mb-2 font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}

        <EraTitle text={title} script="trust" align="center" rule />

        {/* Central Arch Framed Photography Frame */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE_OUT }}
          className="mt-[clamp(2.5rem,5vw,4.5rem)] w-full max-w-[34rem] lg:max-w-[42rem]"
        >
          <div className="border border-secondary-foreground/25 p-2 bg-background/50 backdrop-blur-xs">
            <EraArchWindow className="aspect-[16/10] w-full bg-muted">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </EraArchWindow>
          </div>
          <p className="mt-3 text-center font-label text-xs uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">
            Still086 • Lakewood, NJ Residence
          </p>
        </motion.div>

        {/* Three Pillars Grid */}
        <div className="mt-[clamp(3rem,6vw,5rem)] grid w-full grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.12 }}
              className="flex flex-col justify-between border border-secondary-foreground/20 p-6 sm:p-8 bg-card text-card-foreground shadow-xs transition-colors hover:border-accent"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-border/80 pb-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                    0{i + 1} / {pillar.tag}
                  </span>
                  <div className="size-1.5 rounded-full bg-accent" />
                </div>
                <p className="font-body text-[length:var(--text-body)] leading-[1.6] text-foreground">
                  {pillar.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
