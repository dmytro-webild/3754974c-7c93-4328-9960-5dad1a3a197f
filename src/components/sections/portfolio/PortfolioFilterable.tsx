import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import { X, ExternalLink, MapPin, Tag } from "lucide-react";
import Media from "@/components/kit/Media";

type PortfolioItem = {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Remodeling";
  location: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  details: string[];
};

type PortfolioFilterableProps = {
  label?: string;
  title?: string;
  description?: string;
};

const ALL_PROJECTS: PortfolioItem[] = [
  {
    id: "p1",
    title: "Lakewood Premier Residence",
    category: "Residential",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/13-2.png?_wi=2",
    imageAlt: "Lakewood Custom Luxury Residence Exterior",
    summary: "Complete ground-up luxury single-family build with custom timber framing, energy-efficient envelope, and architectural exterior detailing.",
    details: ["Custom Framing", "Architectural Windows", "High-End Masonry", "Full Interior Completion"],
  },
  {
    id: "p2",
    title: "Modern Executive Office Plaza",
    category: "Commercial",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/10.png?_wi=2",
    imageAlt: "Modern Executive Commercial Office Plaza",
    summary: "Multi-story corporate facility featuring modern glass facades, reinforced concrete structural framing, and custom interior office layouts.",
    details: ["Steel & Concrete Frame", "Energy Envelope", "Commercial Grade HVAC", "ADA Compliance"],
  },
  {
    id: "p3",
    title: "Commercial Development Center",
    category: "Commercial",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-481.png?_wi=3",
    imageAlt: "Commercial Development Center",
    summary: "High-visibility commercial structure engineered for retail, executive operations, and structural durability.",
    details: ["Structural Engineering", "Custom Facade", "Flexible Floor Plan", "Turnkey Handover"],
  },
  {
    id: "p4",
    title: "Architectural Custom Estate",
    category: "Residential",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-482.png?_wi=2",
    imageAlt: "Architectural Custom Residence",
    summary: "Spacious luxury residence showcasing classic architectural lines, solid timber framing, and fine exterior stonework.",
    details: ["Spacious Layout", "Custom Millwork", "Stone Veneer Exterior", "Custom Roofing"],
  },
  {
    id: "p5",
    title: "Bespoke Gourmet Kitchen & Living",
    category: "Remodeling",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-483.png?_wi=2",
    imageAlt: "Bespoke Kitchen & Living Remodel",
    summary: "Complete interior luxury renovation replacing load-bearing walls with steel beams, custom cabinetry, and premium stone surfaces.",
    details: ["Open-Concept Structural Removal", "Custom Cabinetry", "Quartz Surfaces", "Designer Lighting Integration"],
  },
  {
    id: "p6",
    title: "Precision Structural Framing",
    category: "Residential",
    location: "Lakewood, NJ",
    imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/8.png?_wi=3",
    imageAlt: "Structural Framing Construction",
    summary: "Heavy-duty custom wood framing and joist installation for a complex residential build.",
    details: ["Laser-Leveled Framing", "Load Distribution Engineering", "Sheathing & Insulation", "Code Compliance Guaranteed"],
  },
];

const CATEGORIES = ["All", "Residential", "Commercial", "Remodeling"] as const;

export default function PortfolioFilterable({
  label = "Our Work",
  title = "Curated Projects & Portfolio",
  description = "Filter our extensive portfolio of completed custom builds by category to examine our craftsmanship across Lakewood, NJ.",
}: PortfolioFilterableProps) {
  const reduce = Boolean(useReducedMotion());
  const [activeTab, setActiveTab] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const filteredProjects = activeTab === "All"
    ? ALL_PROJECTS
    : ALL_PROJECTS.filter((p) => p.category === activeTab);

  return (
    <section id="projects" className="relative bg-card/30 py-[var(--section-space)] text-foreground border-y border-border/80">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 w-[var(--container)] mx-auto">
        {/* Header & Category Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            {label && (
              <div className="mb-3 inline-block bg-accent px-2.5 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
                {label}
              </div>
            )}
            <MaskedLineReveal
              tag="h2"
              text={title}
              stagger={0.06}
              className="font-heading text-[length:var(--text-h2)] font-normal leading-tight text-foreground"
            />
            {description && (
              <p className="mt-3 text-muted-foreground text-[length:var(--text-body)] max-w-lg leading-relaxed">
                {description}
              </p>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-card border border-border/80 self-start lg:self-auto">
            {CATEGORIES.map((cat) => {
              const active = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`relative px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors duration-200 ${
                    active ? "bg-accent text-accent-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(item)}
                className="group cursor-pointer bg-card border border-border/80 overflow-hidden shadow-sm hover:border-accent transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="bg-background/95 text-foreground font-mono text-xs uppercase tracking-wider font-semibold px-4 py-2 border border-border shadow-md inline-flex items-center gap-2">
                      View Project Details <ExternalLink className="size-3.5 text-accent" />
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col border-t border-border/60">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-medium bg-accent px-2 py-0.5">
                      {item.category}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3 text-accent" /> {item.location}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-normal text-foreground group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Modal for Individual Project View */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-background border border-border shadow-2xl p-6 md:p-8"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-card hover:bg-accent hover:text-accent-foreground text-foreground transition-colors border border-border"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="border border-border bg-muted overflow-hidden">
                  <Media
                    src={selectedProject.imageSrc}
                    alt={selectedProject.imageAlt}
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-mono text-xs uppercase tracking-widest text-accent-foreground font-semibold bg-accent px-2.5 py-1">
                      {selectedProject.category}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3.5 text-accent" /> {selectedProject.location}
                    </span>
                  </div>

                  <h3 className="font-heading text-3xl font-normal text-foreground mb-4">
                    {selectedProject.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {selectedProject.summary}
                  </p>

                  <h4 className="font-mono text-xs uppercase tracking-wider text-foreground font-semibold mb-3 flex items-center gap-2">
                    <Tag className="size-3.5 text-accent" /> Key Project Scope
                  </h4>
                  <ul className="grid grid-cols-1 gap-2 mb-8">
                    {selectedProject.details.map((d, i) => (
                      <li key={i} className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                        <span className="size-1.5 bg-accent" />
                        {d}
                      </li>
                    ))}
                  </ul>

                  <HydraArrowPill text="Inquire About Similar Build" href="#contact" tone="lime" className="self-start" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
