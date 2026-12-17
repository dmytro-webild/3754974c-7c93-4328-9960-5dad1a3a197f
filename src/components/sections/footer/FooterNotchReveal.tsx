"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href: string };
type Column = { title: string; links: Link[] };

type FooterNotchRevealProps = {
  brand?: string;
  logoSrc?: string;
  note?: string;
  phone?: string;
  email?: string;
  address?: string[];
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
      { text: "About", href: "/#about" },
      { text: "Services", href: "/#services" },
      { text: "Projects", href: "/#projects" },
      { text: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { text: "Residential Construction", href: "/#services" },
      { text: "Commercial Construction", href: "/#services" },
      { text: "Custom Remodeling", href: "/#services" },
    ],
  },
  {
    title: "Contact Info",
    links: [
      { text: "Phone: (732) 684-6969", href: "tel:7326846969" },
      { text: "Email: office@hoffmanbuilder.com", href: "mailto:office@hoffmanbuilder.com" },
      { text: "1105 E County Line Rd, Suite 209", href: "/#contact" },
      { text: "Lakewood, NJ 08701", href: "/#contact" },
    ],
  },
];

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function FooterNotchReveal({
  brand = "Hoffman Builder",
  logoSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png",
  note = "Residential and commercial construction, built on quality and trust.",
  phone = "(732) 684-6969",
  email = "office@hoffmanbuilder.com",
  address = ["1105 E County Line Rd, Suite 209", "Lakewood, NJ 08701"],
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Hoffman Builder. All rights reserved.",
  legal = "Lakewood, NJ • Licensed & Insured Contractor",
  ariaLabel,
  className,
}: FooterNotchRevealProps) {
  const reduce = useReducedMotion();
  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer
      aria-label={ariaLabel ?? `${brand} footer`}
      className={cn("relative z-10 bg-deep pt-[var(--section-space)] pb-[clamp(1.5rem,3vw,2.5rem)] text-deep-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {logoSrc ? (
          <Media
            src={logoSrc}
            alt={brand}
            loading="lazy"
            decoding="async"
            className="h-[3.75rem] sm:h-[4.25rem] w-auto max-w-[220px] sm:max-w-[260px] object-contain invert brightness-200 drop-shadow-md"
          />
        ) : (
          <p className="font-heading text-2xl uppercase tracking-tight text-white">{brand}</p>
        )}

        {note && (
          <p className="mt-3 max-w-[22rem] font-body text-xs leading-relaxed text-deep-foreground/75">
            {note}
          </p>
        )}

        {/* Oversized Phone Anchor Reveal */}
        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-8 sm:mt-12 overflow-hidden pb-[0.06em]"
        >
          <motion.a
            href={`tel:${phone.replace(/\D/g, "")}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.1, ease: EASE_OUT } } }}
            className="block font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight tracking-tight text-white hover:text-accent transition-colors"
          >
            {phone}
          </motion.a>
        </motion.div>

        {email && (
          <a href={`mailto:${email}`} className="btn-link mt-4 font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent">
            {email}
          </a>
        )}

        {address.length > 0 && (
          <div className="mt-4 flex flex-col gap-0.5">
            {address.map((line, index) => (
              <p key={index} className="font-body text-xs text-deep-foreground/75">
                {line}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Columns & Footer Bottom */}
      <div className="mx-auto mt-[var(--section-space)] w-[var(--container)] border-t border-deep-foreground/20 pt-[clamp(1.5rem,3vw,2.5rem)]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {columns.length > 0 && (
            <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-8 lg:flex lg:gap-[clamp(3rem,6vw,6rem)]">
              {columns.map((column, index) => (
                <nav key={index} aria-label={column.title} className="flex min-w-0 flex-col gap-3">
                  <p className="font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent font-semibold">{column.title}</p>
                  <ul className="flex flex-col gap-2">
                    {column.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a href={link.href} className="font-body text-xs text-deep-foreground/80 hover:text-white transition-colors">
                          {link.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          )}

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <button type="button" onClick={toTop} className="btn-link font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent">
              Back To Top ↑
            </button>
            {copyright && <p className="font-body text-xs text-deep-foreground/60">{copyright}</p>}
            {legal && <p className="font-body text-xs text-deep-foreground/60">{legal}</p>}
          </div>
        </div>
      </div>
    </footer>
  );
}
