"use client";

import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";

type Button = { text: string; href: string };

type HeroSplitProps = {
  label?: string;
  title?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  imageSrc?: string;
  imageAlt?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_RISE: [number, number, number, number] = [0.75, 0, 0.25, 1];

export default function HeroSplit({
  label = "Hoffman Builder • Lakewood, NJ",
  title = "Built with Purpose.",
  description = "Residential and commercial construction, built on quality and trust.",
  primaryButton = { text: "Explore Our Work", href: "#projects" },
  secondaryButton = { text: "Start Your Project", href: "#contact" },
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991862-xk3fbz1s.jpg",
  imageAlt = "Hoffman Builder custom gourmet kitchen with waterfall marble island",
}: HeroSplitProps) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  const [geo] = useState(() => {
    const H = typeof window === "undefined" ? 900 : window.innerHeight;
    return { H };
  });

  const scrollYProgress = useTransform(scrollY, (v) => Math.min(1, Math.max(0, v / (geo.H || 1))));
  const imageY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-8%"]);
  const titleY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "-40vh"]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 18 });
  const sy = useSpring(my, { stiffness: 180, damping: 18 });

  const pull = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.3);
    my.set((e.clientY - r.top - r.height / 2) * 0.3);
  };

  const release = () => {
    mx.set(0);
    my.set(0);
  };

  const cta = primaryButton || secondaryButton;

  return (
    <section
      ref={trackRef}
      aria-label={title}
      className="relative z-10 min-h-svh bg-deep text-deep-foreground overflow-hidden flex flex-col justify-between"
    >
      {/* Background Architectural Poster Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          style={reduce ? undefined : { y: imageY }}
          className="size-full object-cover object-center brightness-95"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep/90 via-deep/25 to-black/15" />
      </div>

      {/* Hero Header & Architectural Poster Details */}
      <div className="relative z-10 mx-auto flex w-[var(--container)] grow flex-col justify-center pt-[clamp(7rem,16vh,10rem)] pb-[clamp(4rem,10vh,7rem)] text-center">
        <motion.div
          style={reduce ? undefined : { y: titleY }}
          className="flex flex-col items-center"
        >
          {label && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
              className="mb-4 flex items-center gap-3"
            >
              <div aria-hidden="true" className="h-[2px] w-6 bg-accent" />
              <p className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                {label}
              </p>
              <div aria-hidden="true" className="h-[2px] w-6 bg-accent" />
            </motion.div>
          )}

          {/* Headline in Manrope Bold Editorial Case */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.3 }}
            className="max-w-[16em] text-balance font-heading text-[length:var(--text-display)] font-bold leading-[0.92] tracking-tight uppercase text-white"
          >
            {title}
          </motion.h1>

          {/* Script Accent line */}
          <motion.p
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: EASE_RISE, delay: 0.45 }}
            className="mt-2 font-script text-[length:clamp(2.5rem,5vw,4.5rem)] text-accent/90 -rotate-3"
          >
            Hoffman Craftsmanship
          </motion.p>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.55 }}
              className="mt-6 max-w-[34rem] font-body text-[length:var(--text-body-lg)] leading-[1.6] text-white/85 text-pretty"
            >
              {description}
            </motion.p>
          )}

          {/* Action Buttons */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.65 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-4"
          >
            {primaryButton && (
              <a
                href={primaryButton.href}
                className="btn-primary min-h-[3.25rem] px-8 bg-accent border-accent text-white hover:bg-white hover:text-deep transition-colors"
              >
                <span className="btn-label">{primaryButton.text}</span>
              </a>
            )}
            {secondaryButton && (
              <a
                href={secondaryButton.href}
                className="btn-secondary min-h-[3.25rem] px-8 border-white/60 text-white hover:border-white hover:bg-white/10"
              >
                <span className="btn-label">{secondaryButton.text}</span>
              </a>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Poster Ring Indicator at Bottom */}
      {cta && (
        <div className="relative z-10 pb-8 flex justify-center">
          <motion.a
            href={cta.href}
            onMouseMove={pull}
            onMouseLeave={release}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.85 }}
            style={{ x: sx, y: sy }}
            className="group relative flex size-[6.5rem] items-center justify-center rounded-full text-white/90"
          >
            <svg viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full -rotate-90">
              <circle cx="56" cy="56" r="55" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
              <circle
                cx="56"
                cy="56"
                r="55"
                stroke="currentColor"
                strokeWidth={1}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
                className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
              />
            </svg>
            <p className="relative max-w-[4.5rem] text-center font-label text-[10px] uppercase leading-[1.3] tracking-[var(--label-tracking)]">
              {cta.text}
            </p>
          </motion.a>
        </div>
      )}
    </section>
  );
}
