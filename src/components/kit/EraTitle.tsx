"use client";

import { useRef } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useWordLines } from "@/components/kit/useWordLines";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type EraTitleProps = {
  text?: string;
  script?: string;
  as?: "h1" | "h2" | "h3" | "p";
  align?: "center" | "left";
  rule?: boolean;
  delay?: number;
  play?: boolean;
  className?: string;
  scriptClassName?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const EraTitle = ({ text, script, as = "h2", align = "center", rule = false, delay = 0, play, className }: EraTitleProps) => {
  const reduce = useReducedMotion();
  const Tag = as;
  const wordsRef = useRef<HTMLDivElement>(null);
  const words = (text ?? "").split(/\s+/).filter(Boolean);
  const lineOf = useWordLines(wordsRef, text ?? "");
  if (!words.length && !script) return null;
  const trigger =
    play === undefined
      ? { initial: reduce ? false : ("hidden" as const), whileInView: "show", viewport: { once: true, amount: 0.3 } }
      : { initial: reduce ? false : ("hidden" as const), animate: play ? "show" : "hidden" };
  const lineVariants = (i: number): Variants => ({
    hidden: { y: "105%" },
    show: { y: "0%", transition: { duration: 1.2, ease: EASE, delay: delay + i * 0.08 } },
  });

  return (
    <div className={cn("flex w-full flex-col", align === "center" ? "items-center text-center" : "items-start text-left")}>
      <motion.div className="relative" {...trigger}>
        {words.length > 0 && (
          <Tag aria-label={text} className={cn("text-[length:var(--text-h1)] [overflow-wrap:anywhere]", className)}>
            <div ref={wordsRef} aria-hidden="true">
              {words.flatMap((word, i) => [
                <div key={i} data-word className="inline-block overflow-hidden pb-[0.2em] -mb-[0.1em] align-top">
                  <motion.div className="block" variants={lineVariants(lineOf[i] ?? 0)}>
                    {word}
                  </motion.div>
                </div>,
                i < words.length - 1 ? " " : null,
              ])}
            </div>
          </Tag>
        )}
      </motion.div>
      {rule && (
        <div className="mt-6 h-12 w-px">
          <DrawOnScroll d="" viewBox="0 0 1 48" strokeWidth={1} className="h-12 text-current opacity-50" />
        </div>
      )}
    </div>
  );
};

export default EraTitle;
