"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  assetTag: string;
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
    description: "Architectural single-family homes and luxury estates engineered with precision framing, refined stonework, and custom details.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991860-ne5qx51j.jpg",
    imageAlt: "Hoffman Builder custom residential estate dining and bar craftsmanship",
    assetTag: "Residential",
  },
  {
    id: "commercial",
    title: "Commercial Construction",
    description: "Modern commercial facilities and corporate developments built for structural durability, safety compliance, and operational efficiency.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991863-jozlr9w8.jpg",
    imageAlt: "Hoffman Builder commercial construction and structural timber framing in Lakewood NJ",
    assetTag: "Commercial",
  },
  {
    id: "remodeling",
    title: "Custom Remodeling & Millwork",
    description: "Comprehensive interior remodels, custom coffered ceilings, bespoke millwork, structural expansions, and premium interior finishes.",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991858-s4yvsx62.jpg",
    imageAlt: "Hoffman Builder custom coffered ceiling and luxury interior executive office",
    assetTag: "Millwork",
  },
];

const STEP_MS = 5000;
const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.75, 0, 0.25, 1];

export default function ServicesGrid({
  label = "Core Disciplines",
  title = "Our Services",
  description = "Tailored architectural construction services executed with craftsmanship, precision, and complete structural integrity.",
  services = DEFAULT_SERVICES,
  ariaLabel,
  className,
}: ServicesGridProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const animRef = useRef<Animation | null>(null);
  const reduce = useReducedMotion() ?? false;
  const seen = useInView(stageRef, { once: true, amount: 0.3 });
  const visible = useInView(stageRef, { amount: 0.3 });
  const [tabVisible, setTabVisible] = useState(true);
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);

  const count = Math.max(services.length, 1);
  const running = seen && visible && tabVisible && !reduce;
  const current = services[Math.min(active, services.length - 1)];
  const words = (current?.description ?? "").split(" ").filter(Boolean);

  const rise = (delay: number) => ({
    enter: { y: "105%" },
    show: { y: "0%", transition: { duration: reduce ? 0 : 0.8, ease: EASE, delay: reduce ? 0 : delay } },
    leave: { y: "-105%", transition: { duration: reduce ? 0 : 0.4, ease: EASE_IN_OUT } },
  });

  const select = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  useEffect(() => {
    const onChange = () => setTabVisible(!document.hidden);
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  useEffect(() => {
    const el = barRef.current;
    if (!el || reduce || count < 2) return;
    const anim = el.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: STEP_MS,
      easing: "linear",
      fill: "forwards",
    });
    anim.pause();
    anim.onfinish = () => setActive((a) => (a + 1) % count);
    animRef.current = anim;
    return () => {
      anim.cancel();
      animRef.current = null;
    };
  }, [active, cycle, reduce, count]);

  useEffect(() => {
    const anim = animRef.current;
    if (!anim) return;
    if (running) anim.play();
    else anim.pause();
  }, [running, active, cycle]);

  return (
    <section id="services" aria-label={ariaLabel ?? title} className={cn("relative bg-deep text-white isolate", className)}>
      <div ref={stageRef} className="relative min-h-[90vh] py-[var(--section-space)] flex flex-col justify-between overflow-hidden">
        {/* Background Images with Crossfade */}
        {services.map((item, i) => (
          <MotionMedia
            key={item.id || i}
            src={item.imageSrc}
            alt={i === active ? item.imageAlt : ""}
            aria-hidden={i !== active}
            loading="lazy"
            decoding="async"
            initial={false}
            animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
            transition={{
              opacity: { duration: reduce ? 0 : 1.2, ease: EASE_IN_OUT },
              scale: { duration: reduce ? 0 : 1.6, ease: EASE },
            }}
            className="absolute inset-0 size-full object-cover object-center"
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.45),rgb(0_0_0/0.3)_45%,rgb(0_0_0/0.75))]" />

        {/* Top Section Header */}
        <div className="relative z-10 mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start gap-2">
            <p className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
              {label}
            </p>
            <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-[0.92] tracking-tight text-white">
              {title}
            </h2>
            {description && (
              <p className="mt-3 max-w-[32rem] font-body text-[length:var(--text-body)] text-white/80 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Center / Right Stacked Interactive Service Titles */}
        <div className="relative z-10 mx-auto w-[var(--container)] my-auto py-12">
          <ul className="flex flex-col gap-4 lg:ml-auto lg:max-w-2xl">
            {services.map((item, i) => (
              <li key={item.id || i} className="overflow-hidden">
                <motion.h3
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: seen ? "0%" : "105%" }}
                  transition={{ duration: reduce ? 0 : 1.2, ease: EASE, delay: reduce ? 0 : i * 0.08 }}
                >
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => select(i)}
                    className={cn(
                      "relative block cursor-pointer text-left font-heading text-[length:clamp(1.5rem,1.1rem+1.8vw,2.75rem)] uppercase leading-tight transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 pb-3 break-words",
                      i === active ? "opacity-100 text-white font-bold" : "opacity-40 text-white/70",
                    )}
                  >
                    {item.title}
                    {i === active && (
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-[2px] bg-white/20">
                        <span
                          ref={barRef}
                          className="block h-full origin-left bg-accent"
                          style={{ transform: reduce || count < 2 ? "scaleX(1)" : "scaleX(0)" }}
                        />
                      </span>
                    )}
                  </button>
                </motion.h3>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Description & Interactive Ring CTA */}
        <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div aria-live="polite" className="min-h-[1px] max-w-[36rem]">
            <AnimatePresence mode="wait" initial={false}>
              {seen && current && (
                <motion.div key={active} initial="enter" animate="show" exit="leave" className="flex flex-col gap-3">
                  <div className="overflow-hidden">
                    <motion.p variants={rise(0)} className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
                      Discipline 0{active + 1} / {current.assetTag}
                    </motion.p>
                  </div>
                  {words.length > 0 && (
                    <div className="font-body text-[length:var(--text-body-lg)] leading-[1.6] text-white/90">
                      <p className="sr-only">{current.description}</p>
                      {words.map((word, i) => (
                        <Fragment key={i}>
                          <div aria-hidden="true" className="inline-block overflow-hidden pb-[0.06em] align-top">
                            <motion.div variants={rise(0.08 + i * 0.02)} className="inline-block">
                              {word}
                            </motion.div>
                          </div>
                          {i < words.length - 1 && " "}
                        </Fragment>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            className="group relative flex size-[6.5rem] shrink-0 items-center justify-center rounded-full text-white/90"
          >
            <svg aria-hidden="true" viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full -rotate-90">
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
              Inquire Now
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
