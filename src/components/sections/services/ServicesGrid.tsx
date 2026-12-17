import { useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { MotionMedia } from "@/components/kit/Media";
import { Check } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ServiceItem = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  features: string[];
  ctaHref: string;
};

type ServicesGridProps = {
  label?: string;
  title?: string;
  description?: string;
  services?: ServiceItem[];
};

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "residential",
    title: "Residential Construction",
    subtitle: "Custom Luxury Estates & Homes",
    description: "From custom structural framing to pristine architectural finishes, we build custom luxury homes designed to endure for generations with unyielding structural integrity.",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-482.png?_wi=3",
    imageAlt: "Hoffman Builder Custom Residential Construction",
    features: [
      "Architectural Plan Review & Site Prep",
      "Heavy Timber & Steel Structural Framing",
      "High-Efficiency Building Envelopes",
      "Custom Interior & Exterior Finishes",
    ],
    ctaHref: "#contact",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    subtitle: "Corporate, Retail & Institutional",
    description: "Delivering modern commercial developments, corporate headquarters, and retail facilities engineered for operational efficiency, safety, and architectural distinction.",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/10.png?_wi=3",
    imageAlt: "Hoffman Builder Commercial Construction",
    features: [
      "Executive Office Facilities & Outlets",
      "Concrete, Steel & Structural Systems",
      "Full Commercial Code & ADA Compliance",
      "Accelerated Schedule Management",
    ],
    ctaHref: "#contact",
  },
  {
    id: "remodeling",
    title: "Remodeling & Additions",
    subtitle: "Whole-Home & Luxury Renovations",
    description: "Transform existing spaces with surgical precision. We execute comprehensive interior remodels, gourmet kitchen overhauls, structural expansions, and exterior modernizations.",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-483.png?_wi=3",
    imageAlt: "Hoffman Builder Custom Remodeling",
    features: [
      "Gourmet Kitchen & Suite Renovations",
      "Structural Wall Removal & Steel Beams",
      "Second-Story & Expansion Additions",
      "Custom Millwork & Detailing",
    ],
    ctaHref: "#contact",
  },
];

type ServiceFlipCardProps = {
  item: ServiceItem;
  index: number;
  reduce: boolean;
};

function ServiceFlipCard({ item, index, reduce }: ServiceFlipCardProps) {
  const backId = useId();
  const liRef = useRef<HTMLLIElement>(null);
  const inView = useInView(liRef, { once: true, margin: "0px 0px -10% 0px" });
  const [flipped, setFlipped] = useState(false);
  const frontRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openCard = () => {
    setFlipped(true);
    requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
  };

  const closeCard = () => {
    setFlipped(false);
    requestAnimationFrame(() => frontRef.current?.focus({ preventScroll: true }));
  };

  const onFrontKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCard();
    }
  };

  const onBackKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") closeCard();
  };

  return (
    <motion.li
      ref={liRef}
      initial={reduce ? false : "hidden"}
      animate={reduce || inView ? "shown" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: "2rem" },
        shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 } },
      }}
      className="flex"
    >
      <div className="relative aspect-[4/5] w-full perspective-[1400px] lg:aspect-[3/4]">
        <div
          className={cn(
            "relative size-full transform-3d",
            !reduce && "transition-transform duration-700 ease-in-out",
            !reduce && flipped && "rotate-y-180"
          )}
        >
          {/* Front Face */}
          <div
            ref={frontRef}
            role="button"
            tabIndex={flipped ? -1 : 0}
            aria-expanded={flipped}
            aria-controls={backId}
            aria-label={`Show capabilities for ${item.title}`}
            aria-hidden={flipped}
            inert={flipped}
            onClick={openCard}
            onKeyDown={onFrontKey}
            className={cn(
              "kit-card group absolute inset-0 flex cursor-pointer flex-col justify-between overflow-hidden p-6 text-left border border-border/80 outline-none backface-hidden focus-visible:ring-2 focus-visible:ring-accent",
              flipped && "pointer-events-none",
              reduce && "transition-opacity duration-500 ease-out",
              reduce && flipped && "opacity-0"
            )}
          >
            <div aria-hidden="true" className="flex items-center justify-between w-full">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2 py-0.5">
                0{index + 1} • {item.subtitle}
              </span>
              <div className="grid size-9 place-items-center rounded-full bg-background border border-border text-foreground transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4 12L12 4M12 4H6M12 4V10" />
                </svg>
              </div>
            </div>

            {item.imageSrc && (
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted my-4 border border-border/60">
                <MotionMedia
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            )}

            <div>
              <h3 className="font-heading text-2xl font-normal text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </h3>
              <p className="font-mono text-xs text-muted-foreground mt-1">Click or tap to flip for scope & details →</p>
            </div>
          </div>

          {/* Back Face */}
          <div
            id={backId}
            aria-hidden={!flipped}
            inert={!flipped}
            onKeyDown={onBackKey}
            className={cn(
              "absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[var(--radius-card)] bg-deep p-6 text-foreground border border-border backface-hidden",
              !flipped && "pointer-events-none",
              reduce ? cn("transition-opacity duration-500 ease-out", flipped ? "opacity-100" : "opacity-0") : "rotate-y-180"
            )}
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close details"
              onClick={closeCard}
              className="absolute right-4 top-4 grid size-8 cursor-pointer place-items-center rounded-full bg-accent text-accent-foreground border border-accent hover:opacity-90 outline-none"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </button>

            <div className="flex flex-col gap-3 pt-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {item.subtitle}
              </span>
              <h3 className="font-heading text-2xl font-normal text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>

            {item.features && item.features.length > 0 && (
              <ul className="flex flex-col gap-2 py-4 border-y border-border/70 my-2">
                {item.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs font-mono text-foreground">
                    <Check className="size-3.5 text-accent shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            <HydraArrowPill text={`Inquire About ${item.title.split(" ")[0]}`} href={item.ctaHref} tone="lime" className="self-start" />
          </div>
        </div>
      </div>
    </motion.li>
  );
}

export default function ServicesGrid({
  label = "Services & Capabilities",
  title = "Build Right, Live Better",
  description = "Comprehensive construction solutions tailored for residential estate owners, commercial developers, and property investors across Lakewood, NJ.",
  services = DEFAULT_SERVICES,
}: ServicesGridProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <section id="services" className="relative bg-card/30 py-[var(--section-space)] text-foreground border-y border-border/80">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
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
          </div>
          {description && (
            <p className="max-w-md text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* 3D Flip Card Grid */}
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <ServiceFlipCard key={item.id} item={item} index={index} reduce={reduce} />
          ))}
        </ul>
      </div>
    </section>
  );
}
