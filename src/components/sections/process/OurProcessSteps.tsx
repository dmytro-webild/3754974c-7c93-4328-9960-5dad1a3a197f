import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProcessStep = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
};

type OurProcessStepsProps = {
  label?: string;
  title?: string;
  description?: string;
};

const STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    subtitle: "Discovery & Alignment",
    description: "We meet with you to explore your vision, review site conditions, understand your budget expectations, and define project milestones.",
    details: ["Initial site evaluation", "Architectural requirement review", "Preliminary budget parameters"],
  },
  {
    number: "02",
    title: "Planning",
    subtitle: "Architecture & Pre-Construction",
    description: "Engineering plans, material selections, transparent cost estimates, and securing all necessary Lakewood, NJ municipal permits.",
    details: ["Detailed construction blueprints", "Subcontractor & material scheduling", "Transparent line-item estimating"],
  },
  {
    number: "03",
    title: "Construction",
    subtitle: "Master Execution",
    description: "Precision framing, structural assembly, quality trade execution, and rigorous on-site management with weekly client updates.",
    details: ["Dedicated project manager", "Master craftsmanship & safety control", "Scheduled client progress walkthroughs"],
  },
  {
    number: "04",
    title: "Completion",
    subtitle: "Handover & Warranty",
    description: "Surgical final detailing, comprehensive walkthrough inspection, punch-list clearance, and seamless project handover with full warranty peace of mind.",
    details: ["Multi-point quality inspection", "Full occupancy clearance", "Comprehensive warranty documentation"],
  },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function StepItem({ step, index, last, reduce }: { step: ProcessStep; index: number; last: boolean; reduce: boolean }) {
  const rowRef = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start 0.65", "start 0.45"] });
  const on = useTransform(scrollYProgress, (p) => (reduce ? 1 : clamp01(p)));
  const pop = useTransform(on, (v) => 0.5 + 0.5 * v);
  const flip = index % 2 === 1;

  return (
    <li
      ref={rowRef}
      className={cn(
        "relative grid grid-cols-[2.5rem_1fr] gap-x-5 lg:grid-cols-[1fr_2.5rem_1fr] lg:gap-x-12",
        !last && "pb-16 lg:pb-20"
      )}
    >
      {/* Number Badge */}
      <div className="relative z-10 col-start-1 row-start-1 size-[2.5rem] lg:col-start-2">
        <p aria-hidden="true" className="flex size-full items-center justify-center rounded-full border border-border bg-background font-mono text-xs text-muted-foreground">
          {step.number}
        </p>
        <motion.p
          aria-hidden="true"
          style={{ opacity: on, scale: pop }}
          className="absolute inset-0 flex items-center justify-center rounded-full bg-foreground text-background font-mono text-xs font-semibold"
        >
          {step.number}
        </motion.p>
      </div>

      {/* Content Block */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className={cn(
          "col-start-2 row-start-1 flex min-w-0 flex-col pt-1 lg:w-full lg:max-w-[28rem]",
          flip ? "lg:col-start-3" : "lg:col-start-1 lg:justify-self-end"
        )}
      >
        <span className="font-mono text-[10px] uppercase tracking-wider text-accent font-semibold mb-1">
          {step.subtitle}
        </span>
        <h3 className="font-heading text-[length:var(--text-h3)] font-normal text-foreground leading-snug mb-3">
          {step.title}
        </h3>
        <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-4">
          {step.description}
        </p>

        <ul className="flex flex-col gap-2 pt-3 border-t border-border/60">
          {step.details.map((d, i) => (
            <li key={i} className="text-xs font-mono text-foreground flex items-center gap-2">
              <span className="size-1 bg-accent" />
              {d}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}

export default function OurProcessSteps({
  label = "How We Work",
  title = "Our Four-Step Build Process",
  description = "A structured, transparent methodology that transforms complex architectural visions into flawless completed builds.",
}: OurProcessStepsProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.62", "end 0.62"] });
  const fill = useTransform(scrollYProgress, (p) => (reduce ? 1 : clamp01(p)));
  const tip = useTransform(fill, (v) => `${(v - 1) * 100}%`);

  return (
    <section id="process" className="relative bg-card/40 py-[var(--section-space)] text-foreground border-y border-border/80">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-3 max-w-2xl mx-auto mb-16">
          {label && (
            <div className="bg-accent px-2.5 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
              {label}
            </div>
          )}
          <MaskedLineReveal
            tag="h2"
            text={title}
            stagger={0.06}
            className="font-heading text-[length:var(--text-h2)] font-normal leading-tight text-foreground"
          />
          {description && (
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Process Steps Rail */}
        <ol ref={listRef} className="relative mt-8 flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute top-5 bottom-0 left-[calc(1.25rem-0.5px)] w-px bg-border/80 lg:left-[calc(50%-0.5px)] overflow-hidden">
            <motion.div style={{ scaleY: fill }} className="absolute inset-y-0 left-0 w-full origin-top bg-foreground" />
            <motion.div style={{ y: tip }} className="absolute inset-0">
              <div className="absolute bottom-[-0.3rem] left-[-0.25rem] size-2.5 rounded-full bg-accent border border-foreground" />
            </motion.div>
          </div>

          {STEPS.map((step, index) => (
            <StepItem key={step.number} step={step} index={index} last={index === STEPS.length - 1} reduce={reduce} />
          ))}
        </ol>
      </div>
    </section>
  );
}
