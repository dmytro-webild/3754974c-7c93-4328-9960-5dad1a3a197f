import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { ShieldCheck, MessageSquare, Sparkles, Quote } from "lucide-react";

type WhyHoffmanValuesProps = {
  label?: string;
  title?: string;
  description?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function WhyHoffmanValues({
  label = "Why Hoffman Builder",
  title = "Uncompromising Standards in Construction",
  description = "We differentiate ourselves through structural excellence, transparent client partnerships, and architectural precision.",
}: WhyHoffmanValuesProps) {
  const reduce = Boolean(useReducedMotion());

  const values = [
    {
      icon: ShieldCheck,
      title: "Uncompromising Quality",
      description: "We source only premium grade materials and utilize advanced framing techniques designed to exceed local NJ building codes.",
      points: [
        "Rigorous material testing & selection",
        "Structural integrity engineered for generations",
        "Zero shortcuts on foundation and framing",
      ],
    },
    {
      icon: MessageSquare,
      title: "Transparent Communication",
      description: "No guesswork or hidden costs. We provide structured progress reports, open line item budgets, and direct site lead access.",
      points: [
        "Dedicated single point-of-contact site supervisor",
        "Weekly photo updates and milestone tracking",
        "Upfront line-item cost projections",
      ],
    },
    {
      icon: Sparkles,
      title: "Surgical Attention to Detail",
      description: "From laser-leveled structural framing to seamless trim joints, every millimeter of your build receives meticulous care.",
      points: [
        "Precision joinery and architectural alignment",
        "Flawless interior & exterior finish execution",
        "Rigorous multi-point quality control checklist",
      ],
    },
  ];

  return (
    <section id="why-hoffman" className="relative bg-background py-[var(--section-space)] text-foreground">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          {label && (
            <div className="mb-3 inline-block bg-accent px-2.5 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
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
            <p className="mt-3 text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {values.map((v, idx) => {
            const IconComp = v.icon;
            return (
              <motion.div
                key={v.title}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EXPO_OUT, delay: idx * 0.1 }}
                className="bg-card p-8 border border-border/80 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="size-11 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
                    <IconComp className="size-5" />
                  </div>

                  <h3 className="font-heading text-2xl font-normal text-foreground mb-3">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {v.description}
                  </p>
                </div>

                <ul className="pt-6 border-t border-border/60 flex flex-col gap-2.5">
                  {v.points.map((pt, i) => (
                    <li key={i} className="text-xs font-mono text-foreground flex items-center gap-2">
                      <span className="size-1.5 bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Testimonial Box */}
        <div className="bg-card border border-border/80 p-8 lg:p-10 flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="flex items-start gap-4 max-w-3xl">
            <Quote className="size-10 text-accent shrink-0 opacity-80" />
            <div>
              <p className="font-heading text-xl md:text-2xl font-normal text-foreground leading-snug mb-2">
                "The most professional construction experience we have ever had. The attention to detail on our build and the continuous communication throughout was remarkable."
              </p>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                — Verified Lakewood Homeowner & Client
              </p>
            </div>
          </div>

          <HydraArrowPill text="Start Your Project" href="#contact" tone="lime" className="shrink-0" />
        </div>
      </div>
    </section>
  );
}
