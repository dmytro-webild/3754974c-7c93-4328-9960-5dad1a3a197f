import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import Media from "@/components/kit/Media";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

type Button = { text: string; href: string };

type HeroSplitProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc?: string;
  imageAlt?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroSplit({
  label = "Hoffman Builder • Lakewood, NJ",
  title = "Built with Purpose.",
  description = "Residential and commercial construction, built on quality and trust.",
  primaryButton = { text: "Start Your Project", href: "#contact" },
  secondaryButton = { text: "Our Projects", href: "#projects" },
  imageSrc = "https://img.b2bpic.net/free-photo/front-view-young-wondering-unsure-male-construction-worker-warning-vest-with-safety-helmet-showing-blank-gray-wall_140725-149378.jpg",
  imageAlt = "Front view of young wondering unsure male construction worker in warning vest with safety helmet and showing blank on gr",
}: HeroSplitProps) {
  const reduce = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const hasButtons = Boolean(primaryButton || secondaryButton);

  return (
    <section
      ref={sectionRef}
      aria-label={title}
      className="relative z-[1] min-h-[90vh] bg-background py-[var(--section-space)] pt-[clamp(6rem,14vh,9rem)] text-foreground"
    >
      <div className="mx-auto flex h-full w-[var(--container)] flex-col justify-center lg:grid lg:grid-cols-12 lg:items-center lg:gap-[clamp(2rem,4vw,4rem)]">
        {/* Text Content */}
        <div className="flex flex-col items-start text-left lg:col-span-6">
          {label && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
              className="mb-[clamp(0.75rem,1.4vw,1.25rem)] flex items-center gap-[0.625rem]"
            >
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent rounded-full" />
              <p className="font-body text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] text-muted-foreground">
                {label}
              </p>
            </motion.div>
          )}

          <TerminalTitleSweep
            text={title}
            className="max-w-[min(100%,12em)] text-[length:var(--text-display)] leading-[1.02] tracking-[var(--heading-tracking)] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EXPO_OUT, delay: 0.4 }}
              className="mt-[clamp(1rem,2vw,1.75rem)] max-w-[32rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.45] text-muted-foreground font-body"
            >
              {description}
            </motion.p>
          )}

          {hasButtons && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EXPO_OUT, delay: 0.55 }}
              className="mt-[clamp(1.5rem,2.8vw,2.5rem)] flex w-full flex-col items-stretch gap-[0.75rem] sm:w-auto sm:flex-row sm:items-center"
            >
              {primaryButton && (
                <a
                  href={primaryButton.href}
                  className="btn-primary min-h-[3.25rem] px-[clamp(1.5rem,3vw,2.5rem)] font-body text-sm font-semibold tracking-wide"
                >
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              )}
              {secondaryButton && (
                <a
                  href={secondaryButton.href}
                  className="btn-secondary min-h-[3.25rem] bg-card px-[clamp(1.5rem,3vw,2.5rem)] font-body text-sm font-semibold tracking-wide"
                >
                  <span className="btn-label">{secondaryButton.text}</span>
                </a>
              )}
            </motion.div>
          )}
        </div>

        {/* Media Frame in Reference Card Style */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: EXPO_OUT, delay: 0.3 }}
          className="mt-[clamp(2rem,4vw,3.5rem)] lg:mt-0 lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-[calc(var(--radius-card)*0.85)] bg-card p-3 border border-border/80 shadow-lg">
            <div className="relative aspect-[4/3] lg:aspect-[1/1] w-full overflow-hidden rounded-[calc(var(--radius-card)*0.7)] bg-muted">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="eager"
                decoding="async"
                className="size-full object-cover"
              />
            </div>
            <div className="px-3 pt-3 pb-1 flex items-center justify-between gap-4">
              <p className="font-body text-xs text-muted-foreground font-medium">Residential Project • Lakewood, NJ</p>
              <div className="size-[0.375rem] rounded-full bg-accent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
