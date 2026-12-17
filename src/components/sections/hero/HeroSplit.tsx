import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import Media from "@/components/kit/Media";

type Button = { text: string; href: string };

type HeroSplitProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc?: string;
  imageAlt?: string;
  stats?: { value: string; label: string }[];
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function HeroSplit({
  label = "Hoffman Builder • Lakewood, NJ",
  title = "Building Your Vision. Bringing It to Life.",
  description = "Premier residential, commercial construction, and custom remodeling defined by unyielding craftsmanship, structural excellence, and architectural integrity.",
  primaryButton = { text: "Explore Our Work", href: "#featured" },
  secondaryButton = { text: "Start Your Project", href: "#contact" },
  imageSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/13-2.png",
  imageAlt = "Hoffman Builder custom luxury residential project",
  stats = [
    { value: "25+", label: "Years Experience" },
    { value: "100%", label: "Satisfaction Rate" },
    { value: "500+", label: "Builds Delivered" },
  ],
}: HeroSplitProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <section className="relative overflow-hidden bg-background pt-[clamp(7.5rem,14vh,10rem)] pb-[var(--section-space)] text-foreground">
      {/* Hydra Hairline Grid background overlay */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
        <div className="absolute inset-y-0 right-0 hidden w-px bg-border/40 lg:block" />
      </div>

      <div className="relative z-10 w-[var(--container)] mx-auto grid items-center gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12">
        {/* Left Split Column: Text & Content */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EXPO_OUT }}
          className="flex flex-col items-start lg:col-span-6"
        >
          {label && (
            <div className="mb-5 inline-flex items-center gap-2 bg-accent px-2.5 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
              <span className="size-1.5 rounded-full bg-accent-foreground" />
              {label}
            </div>
          )}

          <MaskedLineReveal
            tag="h1"
            text={title}
            immediate
            stagger={0.08}
            duration={1}
            className="font-heading text-[length:var(--text-display)] font-normal leading-[1.05] tracking-tight text-foreground"
          />

          {description && (
            <p className="mt-6 max-w-xl text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {primaryButton && (
              <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" />
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="btn-secondary min-h-[2.5rem] border border-border px-6 text-xs font-mono uppercase tracking-wider text-foreground hover:border-primary/50"
              >
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
          </div>

          {stats && stats.length > 0 && (
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border/80 pt-6 w-full">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-heading text-2xl font-normal text-foreground lg:text-3xl">{stat.value}</span>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Right Split Column: Photography Grid framing */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EXPO_OUT, delay: 0.15 }}
          className="relative lg:col-span-6"
        >
          <div className="relative overflow-hidden bg-card border border-border/80 shadow-sm rounded-[var(--radius-card)]">
            <div className="relative aspect-[4/3] lg:aspect-[1/1] w-full overflow-hidden">
              <Media
                src={imageSrc}
                alt={imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 pointer-events-none" />
            </div>

            {/* Micro Caption Bar */}
            <div className="p-4 bg-card/95 border-t border-border/70 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2 py-0.5 inline-block mb-1">
                  Featured Build
                </p>
                <p className="font-heading text-base text-foreground font-normal">Custom Residential Estate in Lakewood, NJ</p>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground shrink-0 uppercase tracking-widest">
                Hoffman Builder
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
