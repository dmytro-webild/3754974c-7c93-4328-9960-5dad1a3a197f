import { motion, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media from "@/components/kit/Media";

type ProjectItem = {
  id: string;
  title: string;
  category: string;
  location: string;
  imageSrc: string;
  imageAlt: string;
  aspect?: "wide" | "tall" | "square";
};

type FeaturedProjectsGridProps = {
  label?: string;
  title?: string;
  description?: string;
  projects?: ProjectItem[];
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function FeaturedProjectsGrid({
  label = "Featured Works",
  title = "Excellence in Every Framing & Detail",
  description = "A curated selection of our completed custom residential homes, commercial developments, and comprehensive structural remodels across Lakewood, NJ.",
  projects = [
    {
      id: "proj-1",
      title: "Lakewood Estate Residence",
      category: "Residential Construction",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/13-2.png?_wi=1",
      imageAlt: "Lakewood Estate Residence by Hoffman Builder",
      aspect: "wide",
    },
    {
      id: "proj-2",
      title: "Modern Commercial Center",
      category: "Commercial Construction",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/10.png?_wi=1",
      imageAlt: "Modern Commercial Building by Hoffman Builder",
      aspect: "square",
    },
    {
      id: "proj-3",
      title: "Executive Facility Expansion",
      category: "Commercial Construction",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-481.png?_wi=2",
      imageAlt: "Executive Commercial Facility",
      aspect: "square",
    },
    {
      id: "proj-4",
      title: "Architectural Custom Residence",
      category: "Residential Construction",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-482.png?_wi=1",
      imageAlt: "Custom Residential Residence",
      aspect: "wide",
    },
    {
      id: "proj-5",
      title: "Luxury Interior Remodel",
      category: "Remodeling",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-483.png?_wi=1",
      imageAlt: "Luxury Interior Remodel",
      aspect: "square",
    },
    {
      id: "proj-6",
      title: "Structural Custom Framing",
      category: "Residential Construction",
      location: "Lakewood, NJ",
      imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/8.png?_wi=2",
      imageAlt: "Structural Custom Framing Build",
      aspect: "square",
    },
  ],
}: FeaturedProjectsGridProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <section id="featured" className="relative bg-card/40 py-[var(--section-space)] text-foreground border-y border-border/80">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 w-[var(--container)] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            {label && (
              <div className="mb-3 inline-block bg-accent px-2 py-0.5 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
                {label}
              </div>
            )}
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.06}
              className="font-heading text-[length:var(--text-h2)] font-normal leading-tight text-foreground"
            />
          </div>
          {description && (
            <p className="max-w-md text-muted-foreground text-[length:var(--text-body)] leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {/* Photography Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EXPO_OUT, delay: idx * 0.08 }}
              className={`group relative flex flex-col overflow-hidden bg-background border border-border/80 shadow-sm transition-all duration-500 hover:border-accent ${
                item.aspect === "wide" ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                <Media
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
              </div>

              <div className="p-6 flex flex-col justify-between border-t border-border/60">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-medium bg-accent px-2 py-0.5">
                    {item.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.location}
                  </span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl font-normal text-foreground group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
