"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { X, ArrowRight, Camera } from "lucide-react";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";
import EraTitle from "@/components/kit/EraTitle";

type ProjectPhoto = {
  src: string;
  caption: string;
  tag: string;
};

type PropertyGroup = {
  id: string;
  propertyName: string;
  category: string;
  location: string;
  mainImageSrc: string;
  photos: ProjectPhoto[];
  caption: string;
  specs: string;
};

type PortfolioFilterableProps = {
  label?: string;
  title?: string;
  description?: string;
};

const PROPERTIES: PropertyGroup[] = [
  {
    id: "17-rodeo",
    propertyName: "17 Rodeo Residence",
    category: "Residential Construction",
    location: "Lakewood, NJ",
    mainImageSrc: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991862-xk3fbz1s.jpg",
    specs: "Custom Luxury Estate • Gourmet Kitchen & Primary Suite",
    caption: "A comprehensive custom luxury residential build featuring precision architectural framing, custom coffered ceilings, marble waterfall kitchen island, and bespoke interior millwork.",
    photos: [
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991862-xk3fbz1s.jpg", caption: "Gourmet Kitchen with Waterfall Marble Island", tag: "10_hl7a5161" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535788-eccuub97.jpg", caption: "Chef's Kitchen with Marble Slab Wall & Island Sink", tag: "Gourmet Kitchen" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535787-ne47oe80.jpg", caption: "Integrated Refrigerator & Custom Cabinetry Nook", tag: "Custom Cabinetry" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991860-ne5qx51j.jpg", caption: "Dining Room & Custom Wet Bar Area", tag: "1_hl7a5134" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991858-s4yvsx62.jpg", caption: "Executive Office with Coffered Ceiling", tag: "8_hl7a5152" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991861-ennkoyb2.jpg", caption: "Luxury Spa Primary Bathroom with Tub & Double Vanity", tag: "16_hl7a5179" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535786-kw3prmza.jpg", caption: "En-Suite Walk-In Glass Shower & Pebble Tile", tag: "Walk-In Shower" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535784-lrmo01sb.jpg", caption: "Custom Primary Walk-In Closet & Millwork", tag: "Walk-In Closet" },
    ],
  },
  {
    id: "163-skyline",
    propertyName: "163 Skyline Estate",
    category: "Residential Construction",
    location: "Lakewood, NJ",
    mainImageSrc: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991863-jozlr9w8.jpg",
    specs: "Architectural Residence • Modern Exterior & Framing",
    caption: "Modern residential estate construction engineered for structural durability, seamless indoor-outdoor flow, and refined architectural proportions.",
    photos: [
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991863-jozlr9w8.jpg", caption: "Custom Estate Architectural Build", tag: "Still086" },
      { src: "https://img.b2bpic.net/free-photo/low-angle-building-with-many-windows_23-2148252801.jpg", caption: "Front Elevation & Architectural Entryway", tag: "Still003" },
    ],
  },
];

const pad = (v: number) => String(v).padStart(2, "0");

export default function PortfolioFilterable({
  label = "Portfolio",
  title = "Featured Projects",
  description = "A curated showcase of Hoffman Builder's residential and commercial architectural achievements.",
}: PortfolioFilterableProps) {
  const [selectedProperty, setSelectedProperty] = useState<PropertyGroup | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [active, setActive] = useState(0);

  const onSelect = useCallback((api: EmblaCarouselType) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="projects" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center">
        {/* Header with EraTitle styling */}
        {label && (
          <p className="mb-2 font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}
        <EraTitle text={title} script="portfolio" align="center" rule />

        {description && (
          <p className="mt-4 max-w-[36rem] text-center font-body text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            {description}
          </p>
        )}

        {/* Arch-Framed Editorial Carousel Slider */}
        <div className="mt-[clamp(3rem,6vw,5rem)] w-full">
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex">
              {PROPERTIES.map((prop, index) => (
                <li
                  key={prop.id}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${PROPERTIES.length}`}
                  className="min-w-0 shrink-0 grow-0 basis-full px-[calc(var(--gap)/2)] lg:basis-[82%]"
                >
                  <div
                    onClick={() => setSelectedProperty(prop)}
                    className="group cursor-pointer relative overflow-hidden rounded-[var(--radius-card)] bg-card border border-border/80 p-4 sm:p-6 shadow-sm transition-all duration-500 hover:border-accent hover:shadow-xl"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      <div className="lg:col-span-7">
                        <EraArchWindow className="aspect-[16/10] w-full rounded-[var(--radius-image)] bg-muted">
                          <Media
                            src={prop.mainImageSrc}
                            alt={prop.propertyName}
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                          />
                        </EraArchWindow>
                      </div>

                      <div className="lg:col-span-5 flex flex-col justify-between h-full py-2">
                        <div>
                          <div className="flex items-center justify-between font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent mb-2">
                            <span>{pad(index + 1)} / Property</span>
                            <span>{prop.location}</span>
                          </div>

                          <h3 className="font-heading text-[length:var(--text-h2)] font-bold text-foreground leading-[0.98] uppercase tracking-tight transition-colors group-hover:text-accent">
                            {prop.propertyName}
                          </h3>
                          <p className="font-label text-xs font-semibold text-accent/90 mt-2 uppercase tracking-wider">
                            {prop.specs}
                          </p>
                          <p className="font-body text-[length:var(--text-body)] text-muted-foreground mt-3 leading-[1.55]">
                            {prop.caption}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between">
                          <span className="font-label text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground flex items-center gap-1.5">
                            <Camera className="size-3.5 text-accent" />
                            {prop.photos.length} Photographs
                          </span>
                          <span className="btn-link font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent group-hover:translate-x-1 transition-transform flex items-center gap-1">
                            Explore Gallery <ArrowRight className="size-3.5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Slider Pagination Controls */}
          {PROPERTIES.length > 1 && (
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous property"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M10 3L5 8L10 13" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="flex items-center gap-4 font-label text-xs font-semibold tabular-nums uppercase tracking-[var(--label-tracking)]">
                <p aria-hidden="true">{active + 1}</p>
                <div aria-hidden="true" className="h-px w-16 bg-current opacity-40" />
                <p aria-hidden="true">{PROPERTIES.length}</p>
              </div>
              <button
                type="button"
                aria-label="Next property"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 3L11 8L6 13" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {selectedProperty && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProperty(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-deep/80 backdrop-blur-md overflow-y-auto text-deep-foreground"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-deep border border-deep-foreground/20 p-6 sm:p-10 rounded-[var(--radius-card)] shadow-2xl"
            >
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-6 right-6 flex size-10 items-center justify-center rounded-full border border-deep-foreground/30 text-deep-foreground hover:border-accent transition-colors"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>

              <div className="mb-8 pr-12">
                <div className="flex items-center gap-2 mb-2 font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent">
                  <span>{selectedProperty.category}</span>
                  <span>•</span>
                  <span>{selectedProperty.location}</span>
                </div>
                <h3 className="font-heading text-3xl sm:text-4xl uppercase font-bold text-white">
                  {selectedProperty.propertyName}
                </h3>
                <p className="font-body text-sm text-deep-foreground/80 mt-2 max-w-2xl leading-relaxed">
                  {selectedProperty.caption}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedProperty.photos.map((photo, i) => (
                  <div key={i} className="flex flex-col bg-deep-foreground/5 border border-deep-foreground/15 p-3 rounded-none shadow-xs">
                    <EraArchWindow className="aspect-[4/3] w-full bg-muted">
                      <Media
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </EraArchWindow>
                    <div className="mt-3 flex items-center justify-between px-1 font-label text-xs uppercase tracking-[var(--label-tracking)]">
                      <span className="text-deep-foreground">{photo.caption}</span>
                      <span className="text-accent">{photo.tag}</span>
                    </div>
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
