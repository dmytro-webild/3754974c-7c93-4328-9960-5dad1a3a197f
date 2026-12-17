import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterNotchRevealProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  columns?: Column[];
  socials?: Link[];
  copyright?: string;
  legal?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_COLUMNS: Column[] = [
  {
    title: "Navigation",
    links: [
      { text: "Featured Work", href: "#featured" },
      { text: "About Hoffman", href: "#about" },
      { text: "Services", href: "#services" },
      { text: "Project Portfolio", href: "#portfolio" },
      { text: "Our Process", href: "#process" },
      { text: "Why Choose Us", href: "#why-hoffman" },
      { text: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { text: "Custom Residential Construction", href: "#services" },
      { text: "Commercial Construction", href: "#services" },
      { text: "Custom Remodeling & Additions", href: "#services" },
      { text: "Structural Framing", href: "#services" },
    ],
  },
  {
    title: "Contact Info",
    links: [
      { text: "Phone: 732-684-6969", href: "tel:7326846969" },
      { text: "Email: office@hoffmanbuilder.com", href: "mailto:office@hoffmanbuilder.com" },
      { text: "141 Lehigh Ave, Unit 1, Lakewood, NJ 08701", href: "#contact" },
    ],
  },
];

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

const formatTime = (timeZone: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true, timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(new Date());
  }
};

export default function FooterNotchReveal({
  brand = "HOFFMAN BUILDER",
  logoSrc,
  note = "Premier custom residential homes, commercial developments, and comprehensive structural remodels built on a foundation of trust in Lakewood, NJ.",
  columns = DEFAULT_COLUMNS,
  socials = [],
  copyright = "© 2026 Hoffman Builder. All rights reserved.",
  legal = "Lakewood, NJ • Custom Construction & Remodeling",
  ariaLabel = "Footer",
  className,
}: FooterNotchRevealProps) {
  const reduce = useReducedMotion();
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(formatTime("America/New_York"));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -5% 0px" },
    transition: { duration: 0.7, ease: EASE_OUT, delay },
  });

  return (
    <section
      aria-label={ariaLabel}
      data-tone="deep"
      className={cn("relative flex flex-col overflow-hidden bg-deep pb-6 pt-[var(--section-space)] text-deep-foreground border-t border-border/80", className)}
    >
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 grid w-[var(--container)] -translate-x-1/2 grid-cols-4">
        {[0, 1, 2, 3].map((column) => (
          <div key={column} className="border-l border-border/40 last:border-r" />
        ))}
      </div>

      <footer className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,6vw,6rem)]">
        {/* Top row: Brand summary & Navigation columns */}
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between lg:gap-[var(--gap)]">
          <div className="flex max-w-sm flex-col items-start gap-5">
            <a href="#" className="block">
              {logoSrc ? (
                <Media src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[2.4rem] w-auto max-w-[14rem] object-contain" />
              ) : (
                <p className="font-heading text-2xl font-normal tracking-tight text-foreground">{brand}</p>
              )}
            </a>
            {note && (
              <p className="text-sm leading-relaxed text-muted-foreground font-body">
                {note}
              </p>
            )}
            <motion.div {...rise(0.1)}>
              <HydraArrowPill text="Start Your Project" href="#contact" tone="lime" />
            </motion.div>
          </div>

          {/* Nav Columns */}
          <div className="flex flex-wrap gap-x-[clamp(2.5rem,5vw,4.5rem)] gap-y-10">
            {columns.map((column, index) => (
              <motion.div key={column.title} {...rise(0.1 + index * 0.08)} className="flex flex-col gap-4">
                <p className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  ↳ {column.title}
                </p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.text}>
                      <a
                        href={link.href}
                        className="text-sm font-body text-foreground transition-colors hover:text-accent"
                      >
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {socials.length > 0 && (
              <motion.div {...rise(0.3)} className="flex flex-col gap-4">
                <p className="whitespace-nowrap font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                  ↳ Connect
                </p>
                <ul className="flex flex-col gap-2">
                  {socials.map((social) => (
                    <li key={social.text}>
                      <a href={social.href} className="btn-link text-xs font-mono uppercase">
                        {social.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom row: Large Wordmark & Time/Copyright */}
        <div className="flex flex-col gap-6 pt-8 border-t border-border/60 lg:flex-row lg:items-end lg:justify-between">
          <MaskedLineReveal
            tag="p"
            text={brand}
            duration={1.2}
            className="w-auto font-heading text-[length:clamp(3rem,8vw,7.5rem)] font-normal leading-[0.95] tracking-tight text-foreground"
          />
          <motion.div {...rise(0.2)} className="flex flex-col gap-2 font-mono text-xs text-muted-foreground uppercase lg:text-right">
            <p className="tabular-nums">
              Lakewood, NJ: {time}
            </p>
            <p>{copyright}</p>
            {legal && <p className="text-[10px] text-muted-foreground/80">{legal}</p>}
          </motion.div>
        </div>
      </footer>
    </section>
  );
}
