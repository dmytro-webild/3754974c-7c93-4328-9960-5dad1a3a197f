import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { ShieldCheck, MessageSquare, Sparkles, Quote, CheckCircle2 } from "lucide-react";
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
  description = "Hoffman Builders is an experienced and professional construction company dedicated to providing our clients with the highest quality of construction in Lakewood, NJ. We use only the best materials and craftsmanship, take the time to understand your exact specifications, and deliver unyielding structural integrity on every project.",
  imageSrc = "https://img.b2bpic.net/free-photo/scene-from-wood-working-industry-factory_23-2151352568.jpg",
  imageAlt = "Scene from the wood working industry and factory",
}: AboutFoundationProps) {
  const reduce = Boolean(useReducedMotion());
  const mediaRef = useRef<HTMLDivElement>(null);

  const whyPillars = [
    {
      icon: ShieldCheck,
      title: "Uncompromising Quality",
      text: "We source only premium grade materials and utilize advanced framing techniques designed to exceed local NJ building codes.",
      points: [
        "Rigorous material selection",
        "Engineered for structural longevity",
        "Zero shortcuts on foundation and framing",
      ],
    },
    {
      icon: MessageSquare,
      title: "Transparent Communication",
      text: "No guesswork or hidden costs. We provide structured progress reports, transparent budgets, and direct site lead access.",
      points: [
        "Dedicated single point-of-contact site supervisor",
        "Weekly photo updates & milestone tracking",
        "Upfront transparent line-item estimating",
      ],
    },
    {
      icon: Sparkles,
      title: "Surgical Attention to Detail",
      text: "From laser-leveled structural framing to seamless trim joints, every millimeter of your build receives meticulous care.",
      points: [
        "Precision joinery & architectural alignment",
        "Flawless interior & exterior finish execution",
        "Multi-point quality control checklist",
      ],
    },
  ];

  const highlights = [
    "Unmatched material standards & structural engineering",
    "Dedicated single point-of-contact project management",
    "Complete compliance with Lakewood & NJ building codes",
    "100% commitment to client satisfaction and peace of mind",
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
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="flex flex-col items-start gap-4 max-w-2xl">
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
          </div>

          <div className="max-w-lg flex flex-col items-start gap-4">
            <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
              {description}
            </p>
            <HydraArrowPill text="Explore Our Dedicated Build Process" href="/process" tone="lime" />
          </div>
        </div>

        {/* Parallax Image Band with 4-Column Hairline Strips */}
        <div ref={mediaRef} className="relative h-[55vh] min-h-[22rem] w-full overflow-hidden border border-border bg-card shadow-sm">
          <ImageScrollParallax imageSrc={imageSrc} imageAlt={imageAlt} strength={0.15} className="absolute inset-0 aspect-auto h-full rounded-none" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
            {[0, 1, 2, 3].map((column) => (
              <div key={column} className="relative h-full border-r border-white/20 last:border-r-0" />
            ))}
          </div>
          <div className="absolute bottom-6 left-6 right-6 lg:left-8 lg:right-auto max-w-md bg-background/95 backdrop-blur-md p-6 border border-border shadow-lg">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2 py-0.5 inline-block mb-2">
              Our Core Guarantee
            </p>
            <p className="font-heading text-lg text-foreground font-normal">
              "We build your trust while you build your future."
            </p>
          </div>
        </div>

        {/* Why Hoffman Core Differentiators Grid */}
        <div>
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2.5 py-1 inline-block mb-2">
              Why Choose Hoffman
            </span>
            <h3 className="font-heading text-2xl lg:text-3xl font-normal text-foreground">
              Uncompromising Standards in Every Detail
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, ease: EXPO_OUT, delay: idx * 0.1 }}
                  className="bg-card p-6 border border-border/80 flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="size-10 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                      <IconComp className="size-5" />
                    </div>
                    <h4 className="font-heading text-xl font-normal text-foreground mb-2">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {item.text}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-border/60 flex flex-col gap-2">
                    {item.points.map((pt, i) => (
                      <li key={i} className="text-[11px] font-mono text-foreground flex items-center gap-2">
                        <span className="size-1.5 bg-accent shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Testimonial Quote Banner */}
        <div className="bg-card border border-border/80 p-8 lg:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="flex items-start gap-4 max-w-3xl">
            <Quote className="size-8 text-accent shrink-0 opacity-80" />
            <div>
              <p className="font-heading text-lg md:text-xl font-normal text-foreground leading-snug mb-1">
                "The most professional construction experience we have ever had. The attention to detail on our build and continuous communication throughout was remarkable."
              </p>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                — Lakewood Homeowner & Client
              </p>
            </div>
          </div>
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
