"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function NavbarGlassPlate({
  brand = "Hoffman Builder",
  logoSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png",
  navItems = DEFAULT_NAV_ITEMS,
  primaryButton = { text: "Start Your Project", href: "#contact" },
  secondaryButton,
  menuText = "Menu",
  closeText = "Close",
}: NavbarGlassPlateProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useMenuDialog(open, panelRef, () => setOpen(false));

  return (
    <>
      <motion.nav
        aria-label="Main navigation"
        initial={reduce ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EXPO_OUT, delay: 0.2 }}
        className="fixed inset-x-0 top-[1.25rem] z-50 flex justify-center px-[var(--gutter)] lg:top-[2rem]"
      >
        <div className="flex w-full max-w-[62rem] items-center justify-between gap-[clamp(0.75rem,1.6vw,1.5rem)] rounded-[var(--radius)] bg-card/90 border border-border/80 p-[0.5rem] pl-[1rem] text-foreground backdrop-blur-[30px] shadow-sm lg:p-[0.875rem] lg:pl-[1.25rem]">
          <a href="#" className="flex min-w-0 shrink-0 items-center gap-[0.5rem]">
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={brand}
                loading="eager"
                decoding="async"
                className="h-[2rem] w-[140px] max-w-[140px] object-contain"
              />
            ) : (
              <p className="truncate text-[length:var(--text-body-lg)] font-heading leading-none tracking-tight">{brand}</p>
            )}
          </a>

          {navItems.length > 0 && (
            <ul className="hidden min-w-0 items-center gap-[clamp(1rem,1.8vw,1.75rem)] lg:flex">
              {navItems.map((item, i) => (
                <li key={`${i}-${item.href}`}>
                  <a
                    href={item.href}
                    className="whitespace-nowrap font-body text-[length:var(--text-small)] font-medium text-foreground/80 transition-colors duration-300 hover:text-accent"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          )}

          <div className="flex shrink-0 items-center gap-[0.5rem]">
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary hidden min-h-[2.625rem] px-[1.25rem] sm:inline-flex">
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary hidden min-h-[2.625rem] bg-background px-[1.25rem] lg:inline-flex">
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((value) => !value)}
              className="flex size-[2.625rem] flex-col items-center justify-center gap-[0.3rem] rounded-[var(--radius)] bg-muted/60 text-foreground lg:hidden"
            >
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "translate-y-[calc(0.15rem+0.5px)] rotate-45" : ""}`} />
              <div aria-hidden="true" className={`h-px w-[1.1rem] bg-current transition-transform duration-300 ${open ? "-translate-y-[calc(0.15rem+0.5px)] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[60] bg-foreground/20 backdrop-blur-xs lg:hidden"
          />
        )}
        {open && (
          <motion.div
            key="panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: "0%" }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.6, ease: EXPO_OUT }}
            className="fixed inset-y-0 right-0 z-[70] flex w-[min(100%,24rem)] flex-col bg-card p-[var(--gutter)] pt-[1.5rem] text-card-foreground shadow-2xl backdrop-blur-[30px] lg:hidden"
          >
            <div className="flex justify-between items-center pb-4 border-b border-border">
              {logoSrc ? (
                <img src={logoSrc} alt={brand} className="h-[1.75rem] w-[120px] object-contain" />
              ) : (
                <p className="font-heading text-lg">{brand}</p>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={closeText}
                className="flex size-[2.5rem] items-center justify-center rounded-[var(--radius)] bg-muted"
              >
                <div aria-hidden="true" className="relative size-[1rem]">
                  <div className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
                  <div className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
                </div>
              </button>
            </div>
            <ul className="mt-8 flex flex-col gap-5">
              {navItems.map((item, i) => (
                <motion.li
                  key={`${i}-${item.href}`}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EXPO_OUT, delay: 0.1 + i * 0.05 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block font-heading text-[length:var(--text-h3)] leading-[1.2] text-foreground hover:text-accent transition-colors"
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            {primaryButton && (
              <div className="mt-auto pt-6">
                <a
                  href={primaryButton.href}
                  onClick={() => setOpen(false)}
                  className="btn-primary min-h-[3.25rem] w-full text-center font-body text-sm font-semibold"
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
