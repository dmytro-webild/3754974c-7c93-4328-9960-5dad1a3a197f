"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarGlassPlateProps = {
  brand?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
};

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { name: "About", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function NavbarGlassPlate({
  brand = "Hoffman Builder",
  logoSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png",
  navItems = DEFAULT_NAV_ITEMS,
  primaryButton = { text: "Start Your Project", href: "/#contact" },
  secondaryButton,
  menuText = "Menu",
  closeText = "Close",
}: NavbarGlassPlateProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const percent = useTransform(scrollYProgress, (v) => String(Math.round(v * 100)).padStart(2, "0"));
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={reduce ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[var(--gutter)] pt-[clamp(1rem,2.5vh,1.75rem)] pb-3 pointer-events-none"
      >
        {/* Brand Logo / Seal */}
        <div className="pointer-events-auto flex items-center gap-3">
          <a href="#" aria-label={brand} className="relative block h-[3.75rem] sm:h-[4.25rem] w-auto max-w-[220px] sm:max-w-[260px] flex items-center">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-full w-auto object-contain drop-shadow-md brightness-105 transition-transform duration-300 hover:scale-[1.02]"
              />
            ) : (
              <span className="font-heading text-xl font-bold tracking-tight uppercase text-foreground">{brand}</span>
            )}
          </a>
        </div>

        {/* Center Desktop Navigation Links */}
        {navItems.length > 0 && (
          <div className="pointer-events-auto hidden items-center gap-[clamp(1.5rem,2.5vw,2.5rem)] rounded-full border border-border/80 bg-background/85 px-7 py-2.5 backdrop-blur-md shadow-xs lg:flex">
            {navItems.map((item, i) => (
              <a
                key={`${i}-${item.href}`}
                href={item.href}
                className="whitespace-nowrap font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/80 transition-colors duration-300 hover:text-accent"
              >
                {item.name}
              </a>
            ))}
          </div>
        )}

        {/* Right CTA & Mobile Toggle */}
        <div className="pointer-events-auto flex items-center gap-3">
          {primaryButton && (
            <a
              href={primaryButton.href}
              className="btn-primary hidden min-h-[2.625rem] px-6 sm:inline-flex text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]"
            >
              <span className="btn-label">{primaryButton.text}</span>
            </a>
          )}
          {secondaryButton && (
            <a
              href={secondaryButton.href}
              className="btn-secondary hidden min-h-[2.625rem] px-6 lg:inline-flex text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]"
            >
              <span className="btn-label">{secondaryButton.text}</span>
            </a>
          )}

          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((v) => !v)}
              className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.35rem] rounded-full border border-border bg-background text-foreground shadow-xs lg:hidden"
            >
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "translate-y-[calc(0.2rem+0.5px)] rotate-45" : ""}`} />
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "-translate-y-[calc(0.2rem+0.5px)] -rotate-45" : ""}`} />
            </button>
          )}
        </div>

        {/* Left Scroll Indicator Line (Desktop) */}
        <div className="pointer-events-none fixed left-[calc(var(--gutter)/2)] top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 xl:flex">
          <div className="relative h-[6rem] w-px bg-foreground/20">
            <motion.div style={{ scaleY: scrollYProgress }} className="absolute inset-0 origin-top bg-accent" />
          </div>
          <motion.p aria-hidden="true" className="font-mono text-[10px] tabular-nums tracking-widest text-muted-foreground"><motion.span>{percent}</motion.span>%</motion.p>
        </div>
      </motion.nav>

      {/* Mobile Drawer Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0% round 0 0 0vw 0vw)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0% round 0 0 50vw 50vw)" }}
            transition={{ duration: 0.8, ease: [0.75, 0, 0.25, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-deep px-[var(--gutter)] pb-[var(--gutter)] pt-[clamp(1.5rem,3vh,2.5rem)] text-deep-foreground lg:hidden"
          >
            <div className="flex items-center justify-between pb-6 border-b border-deep-foreground/20">
              {logoSrc ? (
                <img src={logoSrc} alt={brand} className="h-[2.75rem] sm:h-[3.25rem] w-auto max-w-[170px] sm:max-w-[200px] object-contain brightness-0 invert" />
              ) : (
                <span className="font-heading text-lg font-bold">{brand}</span>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.75rem] items-center justify-center rounded-full border border-deep-foreground/30 text-deep-foreground"
              >
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>

            <ul className="mt-[clamp(2.5rem,8vh,5rem)] flex flex-col items-center gap-6 text-center">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden pb-1">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.2 + i * 0.06 }}
                    className="block font-heading text-[length:var(--text-h2)] uppercase tracking-tight text-deep-foreground hover:text-accent transition-colors"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>

            {primaryButton && (
              <div className="mt-auto flex justify-center pt-8">
                <a
                  href={primaryButton.href}
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full max-w-xs min-h-[3.25rem] font-label text-xs uppercase tracking-[var(--label-tracking)]"
                >
                  <span className="btn-label">{primaryButton.text}</span>
                </a>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
