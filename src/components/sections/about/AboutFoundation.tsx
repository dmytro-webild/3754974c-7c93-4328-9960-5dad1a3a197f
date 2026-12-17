import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutFoundationProps = {
  label?: string;
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO_IN_OUT: [number, number, number, number] = [0.87, 0, 0.13, 1];
const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Cross = ({ index, still }: { index: number; still: boolean }) => (
  <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[1] size-3 -translate-x-1/2 -translate-y-1/2">
    <motion.div
      className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border"
      animate={still ? undefined : { scaleY: [1, 0, 1] }}
      transition={{ duration: 5, ease: EXPO_IN_OUT, repeat: Infinity, delay: ((index * 7) % 20) / 10 }}
    />
    <motion.div
      className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-border"
      animate={still ? undefined : { scaleX: [1, 0, 1] }}
      transition={{ duration: 5, ease: EXPO_IN_OUT, repeat: Infinity, delay: ((index * 11) % 20) / 10 }}
    />
  </div>
);

const differentiators = [
  {
    title: "Quality Craftsmanship",
    text: "Premium materials and meticulous assembly engineered to exceed building standards.",
  },
  {
    title: "Clear Communication",
    text: "Direct site lead contact and transparent progress tracking from start to finish.",
  },
  {
    title: "Structural Integrity",
    text: "Precision framing and construction built to endure for generations.",
  },
];

export default function AboutFoundation({
  label,
  title = "About Hoffman",
  imageSrc = "https://img.b2bpic.net/free-photo/new-york-city-central-park-aerial-view_649448-1415.jpg",
  imageAlt = "New York City Central Park aerial view",
  ariaLabel,
  className,
}: AboutFoundationProps) {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);
  const visible = useInView(gridRef);
  const still = !!reduce || !visible;

  return (
    <section id="about" aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && <p className="font-body text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
        <TerminalTitleSweep
          text={title}
          className={cn("max-w-[16em] text-[length:var(--text-h1)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
        />
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EXPO_OUT, delay: 0.2 }}
          className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[42rem] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground font-body text-pretty"
        >
          Hoffman Builder is an experienced residential and commercial construction company based in Lakewood, NJ. We work closely with our clients to understand exact specifications and deliver lasting structural quality. Every build is executed with fine craftsmanship, premium materials, and complete integrity.
        </motion.p>
      </div>

      {/* Feature Photo Frame */}
      <div className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)]">
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EXPO_OUT }}
          className="relative h-[42vh] min-h-[18rem] w-full overflow-hidden rounded-[calc(var(--radius-card)*0.85)] bg-card border border-border/80 p-2.5 shadow-md"
        >
          <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-card)*0.7)] bg-muted">
            <Media
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
        </motion.div>
      </div>

      {/* Differentiators Grid with Reference Line Accents */}
      <div ref={gridRef} className="mx-auto mt-[clamp(2.5rem,5vw,4rem)] w-[var(--container)]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--gap)]">
          {differentiators.map((diff, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO_OUT, delay: i * 0.1 }}
              className="relative flex flex-col justify-between rounded-[calc(var(--radius-card)*0.75)] bg-card border border-border/80 p-[clamp(1.5rem,3vw,2.25rem)] shadow-sm"
            >
              <Cross index={i} still={still} />
              <div className="flex flex-col gap-3">
                <span className="font-body text-[length:var(--text-label)] font-semibold uppercase text-accent tracking-[var(--label-tracking)]">
                  0{i + 1}
                </span>
                <h3 className="font-heading text-[length:var(--text-h3)] font-normal text-foreground leading-[1.2]">
                  {diff.title}
                </h3>
                <p className="font-body text-[length:var(--text-body)] text-muted-foreground leading-[1.45]">
                  {diff.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
