"use client";

import { useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import useMenuDialog from "@/components/kit/useMenuDialog";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

type NavItem = { name: string; href: string };
type Button = { text: string; href: string };

type NavbarGlassPlateProps = {
  brand: string;
  logoSrc?: string;
  navItems: NavItem[];
  primaryButton?: Button;
  secondaryButton?: Button;
  menuText?: string;
  closeText?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

export default function NavbarGlassPlate({
  brand,
  logoSrc,
  navItems = [],
  primaryButton,
  secondaryButton,
  menuText = "Menu",
  closeText = "Close",
}: NavbarGlassPlateProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  const { scrollY } = useScroll();
  const shift = useMotionValue(0);
  const hidden = useRef(false);
  useMotionValueEvent(scrollY, "change", (value) => {
    const previous = scrollY.getPrevious() ?? 0;
    const hide = value > 120 && value > previous;
    if (hide === hidden.current) return;
    hidden.current = hide;
    animate(shift, hide ? -140 : 0, { duration: reduce ? 0 : 0.6, ease: EASE_OUT });
  });

  const logo = logoSrc ? (
    <img src={logoSrc} alt={brand} loading="eager" decoding="async" className="h-[1.6rem] w-auto max-w-[9rem] object-contain" />
  ) : (
    <p className="whitespace-nowrap font-heading text-[length:var(--text-body-lg)] font-medium leading-none tracking-[-0.03em]">{brand}</p>
  );

  return (
    <>
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
        style={{ y: shift }}
        className="fixed inset-x-0 top-[var(--gutter)] z-50"
      >
        <div className="mx-auto flex w-[var(--container)] items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-center justify-between gap-6 rounded-[0.5rem] bg-card/95 p-4 text-card-foreground backdrop-blur-md border border-border/80 lg:flex-none lg:justify-start lg:py-3.5 shadow-sm">
            <a href="#" className="flex min-w-0 shrink-0 items-center">
              {logo}
            </a>
            {navItems.length > 0 && (
              <ul className="hidden items-center gap-6 lg:flex">
                {navItems.map((item, i) => (
                  <li key={`${i}-${item.href}`}>
                    <a href={item.href} className="btn-link whitespace-nowrap text-xs uppercase tracking-wider font-mono">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none lg:hidden font-medium text-foreground"
            >
              {menuText}
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2">
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary rounded-full px-5 text-xs font-mono tracking-wider uppercase">
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
            {primaryButton && (
              <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" />
            )}
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[70] flex flex-col bg-background text-foreground lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[var(--container)] -translate-x-1/2">
              {["0%", "25%", "50%", "75%"].map((left) => (
                <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/60" />
              ))}
              <div className="absolute inset-y-0 right-0 w-px bg-border/60" />
            </div>

            <div className="relative mx-auto mt-[var(--gutter)] flex w-[var(--container)] items-center justify-between gap-4 rounded-[0.5rem] bg-card p-4 text-card-foreground border border-border">
              <a href="#" onClick={() => setOpen(false)} className="flex min-w-0 shrink-0 items-center">
                {logo}
              </a>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="whitespace-nowrap font-mono text-[length:var(--text-label)] uppercase leading-none font-semibold text-foreground"
              >
                {closeText}
              </button>
            </div>

            <ul className="relative mx-auto mt-12 flex w-[var(--container)] flex-col gap-4">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`} className="overflow-hidden pb-1">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 + i * 0.05 }}
                    className="block font-heading text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-foreground hover:text-accent transition-colors"
                  >
                    {item.name}
                  </motion.a>
                </li>
              ))}
            </ul>

            {(primaryButton || secondaryButton) && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.4 }}
                className="relative mx-auto mt-auto w-[var(--container)] pb-8 flex flex-col gap-3"
              >
                {secondaryButton && (
                  <a href={secondaryButton.href} onClick={() => setOpen(false)} className="btn-secondary min-h-[3rem] w-full text-xs font-mono uppercase tracking-wider rounded-full">
                    <span className="btn-label">{secondaryButton.text}</span>
                  </a>
                )}
                {primaryButton && (
                  <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone="lime" className="w-full justify-between" />
                )}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
