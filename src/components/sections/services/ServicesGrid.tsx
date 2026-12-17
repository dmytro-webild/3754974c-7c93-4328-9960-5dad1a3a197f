import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

type ServicesGridProps = {
  label?: string;
  title?: string;
  description?: string;
  services?: ServiceItem[];
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "residential",
    title: "Residential Construction",
    description: "Custom single-family homes and estates built with unyielding structural integrity, quality materials, and fine craftsmanship.",
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-architect-with-safety-vest-plans_23-2148269295.jpg",
    imageAlt: "Side view architect with safety vest and plans",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description: "Modern commercial developments and retail facilities engineered for durability, safety, and operational excellence.",
    imageSrc: "https://img.b2bpic.net/free-photo/construction-site_1112-937.jpg",
    imageAlt: "construction site",
  },
  {
    id: "remodeling",
    title: "Interior Craftsmanship",
    description: "Comprehensive interior remodels, custom millwork, kitchen overhauls, structural expansions, and refined finishes.",
    imageSrc: "https://img.b2bpic.net/free-photo/male-electrician-working-electrical-panel-male-electrician-overalls_169016-67244.jpg",
    imageAlt: "Male electrician working in electrical panel male electrician in overalls",
  },
];

const pad = (value: number) => String(value).padStart(2, "0");
const DESKTOP = "(min-width: 880px)";

export default function ServicesGrid({
  label,
  title = "Our Services",
  description,
  services = DEFAULT_SERVICES,
  ariaLabel,
  className,
}: ServicesGridProps) {
  const [active, setActive] = useState(0);
  const [desktop, setDesktop] = useState(() => typeof window !== "undefined" && window.matchMedia(DESKTOP).matches);
  const intent = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();
  const count = services.length;
  const grow = Math.max(2.4, count * 0.65);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const update = () => setDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
      window.clearTimeout(intent.current);
    };
  }, []);

  const hoverOpen = (index: number) => {
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => setActive(index), 140);
  };

  const rise = (open: boolean, step: number): CSSProperties =>
    reduce
      ? {}
      : {
          opacity: open ? 1 : 0,
          transform: open ? "translate3d(0,0,0)" : "translate3d(0,1.5rem,0)",
          transitionProperty: "opacity, transform",
          transitionDuration: open ? "900ms" : "200ms",
          transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
          transitionDelay: open ? `${0.22 + step * 0.08}s` : "0s",
        };

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground bg-background", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && <p className="font-body text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground font-body">{description}</p>
          )}
        </div>

        <ul
          onPointerLeave={() => window.clearTimeout(intent.current)}
          style={{ "--n": count, "--g": grow } as CSSProperties}
          className="@container mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-[var(--gap)] lg:min-h-[clamp(30rem,40vw,36rem)] lg:flex-row lg:pt-[0.875rem]"
        >
          {services.map((item, index) => {
            const open = !desktop || index === active;
            return (
              <motion.li
                key={item.id}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.08 }}
                onPointerEnter={desktop ? () => hoverOpen(index) : undefined}
                style={{ flexGrow: desktop ? (open ? grow : 1) : undefined }}
                className="relative min-w-0 transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.19,1,0.22,1)] lg:basis-0"
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-[calc(100%-1px)] left-[14%] right-[14%] hidden h-[0.875rem] origin-bottom bg-card border-t border-x border-border transition-transform duration-[700ms] ease-[cubic-bezier(0.19,1,0.22,1)] [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)] lg:block",
                    open ? "scale-y-100 delay-200" : "scale-y-0",
                  )}
                />
                <div
                  className={cn(
                    "relative isolate flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] border border-border/80 transition-colors duration-500",
                    open
                      ? "bg-card text-card-foreground shadow-lg"
                      : "bg-card/40 text-foreground hover:bg-card/70",
                  )}
                >
                  {item.imageSrc && (
                    <div
                      aria-hidden="true"
                      className={cn("absolute inset-0 -z-10 transition-opacity duration-700 ease-out", open ? "opacity-100" : "opacity-0")}
                    >
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          "size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)]",
                          open ? "scale-100" : "scale-110",
                        )}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--card)_70%,transparent)_0%,color-mix(in_srgb,var(--card)_85%,transparent)_50%,var(--card)_100%)]" />
                    </div>
                  )}

                  <div className="relative flex min-h-[18rem] grow flex-col p-[clamp(1.5rem,3.5vw,3rem)] lg:min-h-0 lg:w-[calc((100cqw-(var(--n)-1)*var(--gap))*var(--g)/(var(--g)+var(--n)-1))]">
                    <div style={rise(open, 0)} className="font-body text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] text-accent">
                      <p aria-hidden="true" className="inline">{pad(index + 1)}</p>
                    </div>
                    <h3
                      style={rise(open, 1)}
                      className="mt-3 text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[var(--heading-tracking)] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
                    >
                      {item.title}
                    </h3>
                    <p style={rise(open, 2)} className="mt-[clamp(1rem,2vw,1.5rem)] max-w-[36rem] font-body text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
                      {item.description}
                    </p>
                    <div style={rise(open, 3)} className="mt-auto pt-[clamp(1.5rem,2.5vw,2.25rem)]">
                      <a
                        href="#contact"
                        tabIndex={open ? undefined : -1}
                        className="btn-secondary min-h-[2.75rem] px-5 font-body text-xs font-semibold"
                      >
                        <span className="btn-label">Inquire About {item.title}</span>
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={open}
                    aria-label={item.title}
                    tabIndex={open ? -1 : undefined}
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    className={cn(
                      "group absolute inset-0 hidden cursor-pointer flex-col justify-between p-[clamp(1.25rem,2vw,2rem)] text-left transition-[opacity,display] transition-discrete focus-visible:outline-2 focus-visible:outline-offset-[-4px]",
                      open ? "pointer-events-none opacity-0 duration-200" : "opacity-100 delay-300 duration-500 starting:opacity-0 lg:flex",
                    )}
                  >
                    <div className="flex w-full items-start justify-between gap-3">
                      <p aria-hidden="true" className="font-body text-[length:var(--text-label)] font-semibold leading-[1.3] text-accent">{pad(index + 1)}</p>
                      <div aria-hidden="true" className="relative size-[0.875rem] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-90">
                        <div className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <div className="absolute left-1/2 top-0 h-full w-px bg-current" />
                      </div>
                    </div>
                    <p className="max-h-full whitespace-nowrap text-[length:clamp(1.125rem,0.85rem+0.7vw,1.5rem)] leading-none tracking-[-0.01em] [font-family:var(--font-heading)] [writing-mode:vertical-rl] rotate-180 text-foreground">
                      {item.title}
                    </p>
                  </button>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
