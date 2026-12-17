import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { ShieldCheck, Award, Wrench, CheckCircle2 } from "lucide-react";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

type AboutFoundationProps = {
  label?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function AboutFoundation({
  label = "About Hoffman Builder",
  title = "Built on a Foundation of Trust.",
  description = "Hoffman Builders is an experienced and professional construction company dedicated to providing our clients with the highest quality of construction in Lakewood, NJ. We use only the best materials and craftsmanship, and take the time to get to know your specific needs and expectations. We are committed to providing you with a positive experience, and are confident that you will be satisfied with our work.",
  imageSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/8.png",
  imageAlt = "Precision structural construction framing by Hoffman Builder",
}: AboutFoundationProps) {
  const reduce = Boolean(useReducedMotion());
  const mediaRef = useRef<HTMLDivElement>(null);

  const pillars = [
    {
      icon: Award,
      title: "Master Craftsmanship",
      text: "Uncompromising standards in every joint, frame, and finish. We select premium materials and employ proven techniques built for generations.",
    },
    {
      icon: ShieldCheck,
      title: "Unwavering Professionalism",
      text: "Clear communication, transparent timelines, and surgical execution from site preparation to final walkthrough.",
    },
    {
      icon: Wrench,
      title: "Decades of Experience",
      text: "Deep expertise across complex custom residential homes, commercial developments, and comprehensive luxury remodels.",
    },
  ];

  const highlights = [
    "Unmatched material standards & structural engineering",
    "Dedicated single point-of-contact project management",
    "Complete compliance with Lakewood & NJ building codes",
    "100% commitment to client satisfaction and long-term peace of mind",
  ];

  return (
    <section id="about" className="relative bg-background py-[var(--section-space)] text-foreground">
      {/* Background Hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 w-[var(--container)] mx-auto flex flex-col gap-16">
        {/* Top Text & Statement Header */}
        <div className="flex flex-col items-start gap-4 max-w-4xl">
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

          <p className="mt-2 text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground max-w-3xl">
            {description}
          </p>

          <div className="mt-4">
            <HydraArrowPill text="Learn More About Our Process" href="#process" tone="lime" />
          </div>
        </div>

        {/* Parallax Image Band with 4-Column Hairline Strips */}
        <div ref={mediaRef} className="relative h-[65vh] w-full overflow-hidden border border-border bg-card">
          <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.15} className="absolute inset-0 aspect-auto h-full rounded-none" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
            {[0, 1, 2, 3].map((column) => (
              <div key={column} className="relative h-full border-r border-white/20 last:border-r-0" />
            ))}
          </div>
          <div className="absolute bottom-6 left-6 right-6 lg:left-8 lg:right-auto max-w-md bg-background/95 backdrop-blur-md p-6 border border-border shadow-lg">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2 py-0.5 inline-block mb-2">
              Our Guarantee
            </p>
            <p className="font-heading text-lg text-foreground font-normal">
              "We build your trust while you build your future."
            </p>
          </div>
        </div>

        {/* Core Pillars Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={idx}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: EXPO_OUT, delay: idx * 0.1 }}
                className="bg-card p-6 border border-border/80 flex flex-col justify-between"
              >
                <div>
                  <div className="size-10 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                    <IconComp className="size-5" />
                  </div>
                  <h3 className="font-heading text-xl font-normal text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlights Checklist Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-border/80">
          {highlights.map((h, i) => (
            <div key={i} className="flex items-center gap-3">
              <CheckCircle2 className="size-4 shrink-0 text-accent" />
              <span className="text-xs font-mono text-foreground">{h}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
