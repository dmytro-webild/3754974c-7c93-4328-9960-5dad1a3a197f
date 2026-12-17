import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalNotch from "@/components/kit/TerminalNotch";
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
      { text: "About", href: "#about" },
      { text: "Services", href: "#services" },
      { text: "Projects", href: "#projects" },
      { text: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { text: "Residential Construction", href: "#services" },
      { text: "Commercial Construction", href: "#services" },
      { text: "Interior Craftsmanship", href: "#services" },
    ],
  },
  {
    title: "Contact Info",
    links: [
      { text: "Phone: (732) 684-6969", href: "tel:7326846969" },
      { text: "Email: office@hoffmanbuilder.com", href: "mailto:office@hoffmanbuilder.com" },
      { text: "1105 E County Line Rd, Suite 209", href: "#contact" },
      { text: "Lakewood, NJ 08701", href: "#contact" },
    ],
  },
];

export default function FooterNotchReveal({
  brand = "Hoffman Builder",
  logoSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png",
  note = "Residential and commercial construction, built on quality and trust.",
  columns = DEFAULT_COLUMNS,
  socials = [],
  copyright = "© 2026 Hoffman Builder. All rights reserved.",
  legal = "Lakewood, NJ • Licensed & Insured Contractor",
  ariaLabel,
  className,
}: FooterNotchRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-25%", "0%"]);

  return (
    <footer
      ref={ref}
      aria-label={ariaLabel ?? `${brand} footer`}
      className={cn("relative z-[2] -mt-[1.25rem] text-foreground lg:-mt-[2.5rem]", className)}
    >
      <TerminalNotch top={{ from: 1, to: -1 }} className="overflow-hidden bg-card border-t border-border/80">
        <motion.div
          style={reduce ? undefined : ({ y } as MotionStyle)}
          className="mx-auto w-[var(--container)] pb-[clamp(2rem,4vw,3.5rem)] pt-[calc(var(--section-space)+2rem)]"
        >
          <div className="grid gap-[clamp(3rem,6vw,4rem)] lg:grid-cols-12 lg:gap-x-[var(--gap)]">
            <div className="flex min-w-0 flex-col items-start gap-[clamp(1.5rem,3vw,2.5rem)] lg:col-span-4">
              <a href="#" className="block max-w-full">
                {logoSrc ? (
                  <Media
                    src={logoSrc}
                    alt={brand}
                    loading="lazy"
                    decoding="async"
                    className="h-[2.25rem] w-[140px] max-w-[140px] object-contain"
                  />
                ) : (
                  <p className="text-[length:var(--text-h3)] font-heading leading-none tracking-tight">{brand}</p>
                )}
              </a>
              {note && (
                <p className="max-w-[20rem] text-pretty font-body text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                  {note}
                </p>
              )}
            </div>

            {columns.length > 0 && (
              <div className="grid min-w-0 grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,3rem)] sm:grid-cols-3 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-6">
                {columns.map((column, i) => (
                  <nav key={`${i}-${column.title}`} aria-label={column.title} className="min-w-0">
                    <p className="font-body text-[0.75rem] font-semibold uppercase leading-none tracking-wider text-accent">
                      {column.title}
                    </p>
                    <ul className="mt-[clamp(1.25rem,2.5vw,2rem)] flex flex-col gap-[0.7rem]">
                      {column.links.map((link, j) => (
                        <li key={`${j}-${link.text}`}>
                          <a
                            href={link.href}
                            className="font-body text-[length:var(--text-body)] leading-[1.35] text-foreground/80 transition-colors duration-300 hover:text-accent"
                          >
                            {link.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ))}
                {socials.length > 0 && (
                  <nav aria-label="Social" className="col-span-2 min-w-0 sm:col-span-1">
                    <ul className="flex flex-wrap gap-x-[1.25rem] gap-y-[0.75rem] sm:flex-col">
                      {socials.map((social, i) => (
                        <li key={`${i}-${social.text}`}>
                          <a href={social.href} className="btn-link font-body text-foreground hover:text-accent">
                            {social.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}
              </div>
            )}
          </div>

          {(copyright || legal) && (
            <div className="mt-[clamp(3.5rem,7vw,5.5rem)] flex flex-col gap-[0.5rem] border-t border-border/80 pt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-[var(--gap)]">
              {copyright && <p className="font-body text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">{copyright}</p>}
              {legal && <p className="font-body text-[length:var(--text-small)] leading-[1.6] text-muted-foreground sm:text-right">{legal}</p>}
            </div>
          )}
        </motion.div>
      </TerminalNotch>
    </footer>
  );
}
