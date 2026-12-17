import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

type ProjectPhoto = {
  src: string;
  caption: string;
};

type PropertyGroup = {
  id: string;
  propertyName: string;
  category: string;
  location: string;
  mainImageSrc: string;
  photos: ProjectPhoto[];
  caption: string;
};

type PortfolioFilterableProps = {
  label?: string;
  title?: string;
  description?: string;
};

const PROPERTIES: PropertyGroup[] = [
  {
    id: "17-rodeo",
    propertyName: "17 Rodeo",
    category: "Residential Construction",
    location: "Lakewood, NJ",
    mainImageSrc: "https://img.b2bpic.net/free-photo/team-multi-ethnic-architects-designing-blueprint-plan_482257-12295.jpg",
    caption: "Custom residential build featuring precision framing, exterior masonry, and refined interior detailing.",
    photos: [
      { src: "https://img.b2bpic.net/free-photo/comitted-team-engineers-partners-discussing-construction-plans-standing-desk-modern-architectural-office-team-two-women-architects-designing-blueprints-real-estate-housing-project_482257-33576.jpg", caption: "17 Rodeo — Project Photo 1" },
      { src: "https://img.b2bpic.net/free-photo/happy-workers-construction-site-young-civil-engineer-manager-architects-handshaking-construction-site-looking-construction-phase-cooperation-teamwork-concept_640221-293.jpg", caption: "17 Rodeo — Project Photo 3" },
      { src: "https://img.b2bpic.net/free-photo/close-up-portrait-smiling-construction-worker_23-2148233742.jpg", caption: "17 Rodeo — Project Photo 8" },
      { src: "https://img.b2bpic.net/free-photo/cheerful-female-engineer-with-drafts_23-2147771738.jpg", caption: "17 Rodeo — Project Photo 10" },
      { src: "https://img.b2bpic.net/free-photo/side-view-people-with-helmets_23-2148269322.jpg", caption: "17 Rodeo — Project Photo 12" },
      { src: "https://img.b2bpic.net/free-photo/skilled-carpenter-is-using-power-sander-as-tool-polish-his-furniture_23-2147944857.jpg", caption: "17 Rodeo — Project Photo 16" },
    ],
  },
  {
    id: "163-skyline",
    propertyName: "163 Skyline",
    category: "Residential Construction",
    location: "Lakewood, NJ",
    mainImageSrc: "https://img.b2bpic.net/free-photo/beautiful-sunset-landscape_1417-1685.jpg",
    caption: "Modern residential estate construction engineered for structural durability and architectural elegance.",
    photos: [
      { src: "https://img.b2bpic.net/free-photo/business-skyscapers-buildings-bottom-up-shot_53876-14164.jpg", caption: "163 Skyline — Still 086" },
      { src: "https://img.b2bpic.net/free-photo/front-view-front-doors-with-blue-orange-wall_23-2149360641.jpg", caption: "163 Skyline — Still 003" },
    ],
  },
  {
    id: "commercial-builds",
    propertyName: "Commercial Projects",
    category: "Commercial Construction",
    location: "Lakewood, NJ",
    mainImageSrc: "https://img.b2bpic.net/free-photo/empty-square-modern-architecture_1359-395.jpg",
    caption: "Commercial facilities built for operational efficiency and structural compliance.",
    photos: [
      { src: "https://img.b2bpic.net/free-photo/tall-glass-business-building-urban-city_181624-3791.jpg", caption: "Commercial Facility — Exterior View (Placeholder)" },
    ],
  },
];

const pad = (v: number) => String(v).padStart(2, "0");

export default function PortfolioFilterable({
  label,
  title = "Our Projects",
  description,
}: PortfolioFilterableProps) {
  const reduce = Boolean(useReducedMotion());
  const [selectedProperty, setSelectedProperty] = useState<PropertyGroup | null>(null);

  return (
    <section id="projects" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Heading */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center">
          {label && <p className="font-body text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <TerminalTitleSweep
            text={title}
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[16em] text-balance text-[length:var(--text-h1)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-muted-foreground font-body">{description}</p>
          )}
        </div>

        {/* Property Grid in Reference Style */}
        <div className="mt-[clamp(3rem,6vw,4.5rem)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[var(--gap)]">
          {PROPERTIES.map((prop, index) => (
            <motion.div
              key={prop.id}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1], delay: index * 0.1 }}
              onClick={() => setSelectedProperty(prop)}
              className="group cursor-pointer relative isolate flex flex-col overflow-hidden rounded-[calc(var(--radius-card)*0.85)] bg-card border border-border/80 p-[clamp(1.25rem,2.5vw,2rem)] transition-all duration-500 hover:border-accent hover:shadow-lg"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-body text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-accent">
                  {pad(index + 1)} / {prop.category}
                </span>
                <span className="font-body text-xs text-muted-foreground">{prop.location}</span>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius-card)*0.6)] bg-muted mb-5">
                <Media
                  src={prop.mainImageSrc}
                  alt={prop.propertyName}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col grow">
                <h3 className="font-heading text-[length:var(--text-h3)] font-normal text-foreground leading-[1.2] group-hover:text-accent transition-colors">
                  {prop.propertyName}
                </h3>
                <p className="font-body text-[length:var(--text-body)] text-muted-foreground mt-2 line-clamp-2 leading-[1.45]">
                  {prop.caption}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between">
                  <span className="btn-link font-body text-xs font-semibold text-foreground">
                    View Property Gallery ({prop.photos.length}) →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Property Gallery */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProperty(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-foreground/40 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-card border border-border p-6 sm:p-8 rounded-[var(--radius-card)] shadow-2xl text-card-foreground"
            >
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-muted/60 text-foreground hover:bg-muted transition-colors"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>

              <div className="mb-6 pr-10">
                <span className="font-body text-xs font-semibold uppercase text-accent tracking-wider">
                  {selectedProperty.category} • {selectedProperty.location}
                </span>
                <h3 className="font-heading text-3xl font-normal text-foreground mt-1">
                  {selectedProperty.propertyName}
                </h3>
                <p className="font-body text-sm text-muted-foreground mt-2 leading-relaxed">
                  {selectedProperty.caption}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedProperty.photos.map((photo, i) => (
                  <div key={i} className="flex flex-col bg-background border border-border/80 p-3 rounded-[calc(var(--radius-card)*0.6)]">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[calc(var(--radius-card)*0.5)] bg-muted">
                      <Media src={photo.src} alt={photo.caption} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </div>
                    <p className="mt-3 text-xs font-body text-muted-foreground px-1">{photo.caption}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
