"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { X, ArrowRight, Camera, ChevronDown, Maximize2, ChevronLeft, ChevronRight } from "lucide-react";
import { useLenis } from "lenis/react";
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
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991862-xk3fbz1s.jpg", caption: "Gourmet Kitchen with Waterfall Marble Island", tag: "Gourmet Kitchen" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535788-eccuub97.jpg", caption: "Chef's Kitchen with Marble Slab Wall & Island Sink", tag: "Chef's Kitchen" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527535787-ne47oe80.jpg", caption: "Integrated Refrigerator & Custom Cabinetry Nook", tag: "Custom Cabinetry" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991860-ne5qx51j.jpg", caption: "Dining Room & Custom Wet Bar Area", tag: "Dining Room" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991858-s4yvsx62.jpg", caption: "Executive Office with Coffered Ceiling", tag: "Executive Office" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991861-ennkoyb2.jpg", caption: "Luxury Spa Primary Bathroom with Tub & Double Vanity", tag: "Primary Spa Bath" },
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
    specs: "Custom Architectural Interiors",
    caption: "Modern residential estate construction engineered for structural durability, seamless indoor-outdoor flow, and refined architectural proportions.",
    photos: [
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991863-jozlr9w8.jpg", caption: "Grand Architectural Interior Staircase & Custom Millwork", tag: "Interior Staircase" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527816708-xmoxdq9l.jpg", caption: "Vaulted Great Room with Cove Lighting & Arched Window", tag: "Great Room" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527816709-6ltz9kqa.jpg", caption: "Custom Marble Fireplace & Wood Chevron Chimney Breast", tag: "Fireplace Hearth" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527816710-aqc4fh9e.jpg", caption: "Executive Study with Coffered Ceiling & Built-in Shelving", tag: "Executive Study" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527816711-g01nu6ar.jpg", caption: "Gourmet Kitchen with Custom Wood Cabinetry & Brass Accents", tag: "Chef's Kitchen" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797527816712-wrd5vn6o.jpg", caption: "Bespoke Interior Millwork & Architectural Finishing", tag: "Interior Millwork" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797528275259-iytx4wo6.jpg", caption: "Coffered Ceiling Detail & Marble Fireplace Craftsmanship", tag: "Ceiling Craftsmanship" },
      { src: "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797528275261-jxo3asm5.jpg", caption: "Luxury Primary Bath with Floating Double Vanity & Brass Accents", tag: "Bathroom Finishes" },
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
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedPhotoIndex, setExpandedPhotoIndex] = useState<number | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const lenis = useLenis();
  const modalRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [active, setActive] = useState(0);

  const handleOpenProperty = (prop: PropertyGroup) => {
    setSelectedProperty(prop);
    setIsExpanded(true);
    setExpandedPhotoIndex(null);
  };

  const onSelect = useCallback((api: EmblaCarouselType) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const isGalleryOpen = Boolean(selectedProperty || expandedPhotoIndex !== null);

  // Complete background page scroll locking & position restoration
  useEffect(() => {
    if (!isGalleryOpen) return;

    // Stop Lenis smooth scrolling for body while modal is open
    lenis?.stop();

    // Capture current scroll position before locking
    const scrollY = window.scrollY || document.documentElement.scrollTop;

    // Save existing inline styles
    const prevBodyPosition = document.body.style.position;
    const prevBodyTop = document.body.style.top;
    const prevBodyLeft = document.body.style.left;
    const prevBodyRight = document.body.style.right;
    const prevBodyWidth = document.body.style.width;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    // Lock background scroll completely on html and body across desktop and mobile browsers
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      // Restore inline styles
      document.body.style.position = prevBodyPosition;
      document.body.style.top = prevBodyTop;
      document.body.style.left = prevBodyLeft;
      document.body.style.right = prevBodyRight;
      document.body.style.width = prevBodyWidth;
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;

      // Restore exact scroll position
      window.scrollTo({
        top: scrollY,
        left: 0,
        behavior: "instant" as ScrollBehavior,
      });

      // Resume Lenis smooth scrolling for body
      lenis?.start();
    };
  }, [isGalleryOpen, lenis]);

  // Direct scroll focus to gallery modal container immediately upon opening
  useEffect(() => {
    if (selectedProperty && expandedPhotoIndex === null) {
      const timer = setTimeout(() => {
        modalRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [selectedProperty, expandedPhotoIndex]);

  useEffect(() => {
    if (expandedPhotoIndex !== null) {
      const timer = setTimeout(() => {
        lightboxRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [expandedPhotoIndex]);

  // Keyboard navigation for photo viewer and modal escape
  useEffect(() => {
    if (!selectedProperty) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (expandedPhotoIndex !== null) {
          setExpandedPhotoIndex(null);
        } else {
          setSelectedProperty(null);
        }
      } else if (expandedPhotoIndex !== null) {
        if (e.key === "ArrowLeft") {
          setExpandedPhotoIndex((prev) =>
            prev !== null && prev > 0 ? prev - 1 : selectedProperty.photos.length - 1
          );
        } else if (e.key === "ArrowRight") {
          setExpandedPhotoIndex((prev) =>
            prev !== null && prev < selectedProperty.photos.length - 1 ? prev + 1 : 0
          );
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [expandedPhotoIndex, selectedProperty]);

  const handleNextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedProperty && expandedPhotoIndex !== null) {
      setExpandedPhotoIndex((expandedPhotoIndex + 1) % selectedProperty.photos.length);
    }
  };

  const handlePrevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedProperty && expandedPhotoIndex !== null) {
      setExpandedPhotoIndex((expandedPhotoIndex - 1 + selectedProperty.photos.length) % selectedProperty.photos.length);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNextPhoto();
      else handlePrevPhoto();
    }
    setTouchStartX(null);
  };

  return (
    <section id="projects" className="relative bg-background py-[var(--section-space)] text-foreground overflow-hidden">
      <div className="mx-auto w-[var(--container)] flex flex-col items-center">
        {/* Header with EraTitle styling */}
        {label && (
          <p className="mb-2 font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}
        <EraTitle text={title} align="center" rule />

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
                    onClick={() => handleOpenProperty(prop)}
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

                          <h3 className="font-heading text-[length:var(--text-h2)] font-bold text-foreground leading-[1.02] pb-1 uppercase tracking-tight transition-colors group-hover:text-accent">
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
            onClick={() => {
              setSelectedProperty(null);
              setExpandedPhotoIndex(null);
            }}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            data-lenis-prevent-touch="true"
            data-lenis-prevent-wheel="true"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-md select-none focus:outline-none overflow-hidden"
          >
            <motion.div
              ref={modalRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProperty.propertyName} Gallery`}
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              data-lenis-prevent-touch="true"
              data-lenis-prevent-wheel="true"
              className="relative my-auto w-full max-w-5xl max-h-[88vh] sm:max-h-[90vh] overflow-y-auto overscroll-contain bg-deep border border-deep-foreground/20 p-6 sm:p-10 rounded-[var(--radius-card)] shadow-2xl focus:outline-none select-text [-webkit-overflow-scrolling:touch]"
            >
              <div className="sticky top-0 z-40 flex justify-between items-center bg-deep/95 pt-2 pb-4 mb-6 border-b border-deep-foreground/15 backdrop-blur-md -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 px-6 sm:px-10 rounded-t-[var(--radius-card)]">
                <div className="pr-4">
                  <div className="flex items-center gap-2 font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent mb-1">
                    <span>{selectedProperty.category}</span>
                    <span>•</span>
                    <span>{selectedProperty.location}</span>
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl uppercase font-bold text-white leading-tight">
                    {selectedProperty.propertyName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProperty(null);
                    setExpandedPhotoIndex(null);
                  }}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-deep border border-deep-foreground/40 text-white hover:border-accent hover:text-accent shadow-md backdrop-blur-md transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="size-5" />
                </button>
              </div>

              <p className="font-body text-sm sm:text-base text-deep-foreground/80 mb-8 max-w-3xl leading-relaxed">
                {selectedProperty.caption}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(isExpanded ? selectedProperty.photos : selectedProperty.photos.slice(0, 4)).map((photo, i) => (
                  <div
                    key={i}
                    onClick={() => setExpandedPhotoIndex(i)}
                    className="group/card cursor-pointer flex flex-col bg-deep-foreground/5 border border-deep-foreground/15 p-3 rounded-none shadow-xs hover:border-accent/60 transition-all duration-300"
                  >
                    <EraArchWindow className="relative aspect-[4/3] w-full bg-muted overflow-hidden">
                      <Media
                        src={photo.src}
                        alt={photo.caption}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/card:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="p-2.5 rounded-full bg-deep/80 text-white border border-white/20 backdrop-blur-sm">
                          <Maximize2 className="size-4 text-accent" />
                        </span>
                      </div>
                    </EraArchWindow>
                    <div className="mt-3 flex items-center justify-between px-1 font-label text-xs uppercase tracking-[var(--label-tracking)]">
                      <span className="text-deep-foreground font-medium">{photo.caption}</span>
                      <span className="text-accent shrink-0 ml-2">{photo.tag}</span>
                    </div>
                  </div>
                ))}
              </div>

              {selectedProperty.photos.length > 4 && (
                <div className="mt-8 flex justify-center border-t border-deep-foreground/15 pt-6">
                  <button
                    type="button"
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2.5 px-6 py-3 rounded-full border border-accent/40 bg-accent/10 text-accent font-label text-xs uppercase tracking-[var(--label-tracking)] font-semibold transition-all hover:bg-accent hover:text-white hover:border-accent cursor-pointer"
                  >
                    <span>
                      {isExpanded
                        ? "Show Featured View"
                        : `Expand Full Gallery (${selectedProperty.photos.length} Photographs)`}
                    </span>
                    <ChevronDown className={`size-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Single Photo Lightbox View */}
      <AnimatePresence>
        {expandedPhotoIndex !== null && selectedProperty && (
          <motion.div
            ref={lightboxRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${expandedPhotoIndex + 1} of ${selectedProperty.photos.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setExpandedPhotoIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onWheel={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            data-lenis-prevent-touch="true"
            data-lenis-prevent-wheel="true"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-black/95 backdrop-blur-lg select-none focus:outline-none"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] flex flex-col items-center justify-center"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setExpandedPhotoIndex(null)}
                className="absolute -top-12 right-0 sm:right-2 flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/60 text-white hover:border-accent hover:text-accent transition-colors cursor-pointer z-50"
                aria-label="Close photo view"
              >
                <X className="size-5" />
              </button>

              {/* Navigation Arrows */}
              {selectedProperty.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    className="absolute left-2 sm:-left-12 top-1/2 -translate-y-1/2 flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white hover:border-accent hover:text-accent transition-colors cursor-pointer z-50"
                    aria-label="Previous photograph"
                  >
                    <ChevronLeft className="size-6" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    className="absolute right-2 sm:-right-12 top-1/2 -translate-y-1/2 flex size-11 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white hover:border-accent hover:text-accent transition-colors cursor-pointer z-50"
                    aria-label="Next photograph"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}

              {/* Photo Display */}
              <div className="relative flex items-center justify-center max-h-[78vh] w-full overflow-hidden">
                <Media
                  src={selectedProperty.photos[expandedPhotoIndex].src}
                  alt={selectedProperty.photos[expandedPhotoIndex].caption}
                  className="max-h-[78vh] max-w-full object-contain rounded-sm border border-white/10 shadow-2xl"
                />
              </div>

              {/* Photo Caption & Counter */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-center font-label text-xs uppercase tracking-[var(--label-tracking)] text-white/90">
                <span className="text-accent font-semibold">
                  Photo {expandedPhotoIndex + 1} of {selectedProperty.photos.length}
                </span>
                <span>•</span>
                <span>{selectedProperty.photos[expandedPhotoIndex].caption}</span>
                <span className="text-accent">• {selectedProperty.photos[expandedPhotoIndex].tag}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
