import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import Media, { MotionMedia } from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

type ContactLightFormProps = {
  label?: string;
  title?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
};

const PROJECT_PHOTOS = [
  { imageSrc: "https://img.b2bpic.net/free-photo/beautiful-architecture-window-building-pattern_1203-2674.jpg", imageAlt: "Beautiful architecture window building pattern" },
  { imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/Rectangle-481.png?_wi=1", imageAlt: "Executive Commercial Facility in Lakewood, NJ" },
  { imageSrc: "https://hoffmanbuilder.com/wp-content/uploads/2023/09/8.png?_wi=1", imageAlt: "wood framing residential construction site" },
];

export default function ContactLightForm({
  label = "Get In Touch",
  title = "Your Vision Starts Here.",
  description = "Ready to start your residential build, commercial development, or custom remodeling project? Contact our office today for a comprehensive consultation.",
  phone = "732-684-6969",
  email = "office@hoffmanbuilder.com",
  address = "141 Lehigh ave, Unit 1, Lakewood, NJ 08701",
}: ContactLightFormProps) {
  const reduce = Boolean(useReducedMotion());
  const windowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(windowRef, { once: true, amount: 0.15 });
  const form = useSiteForm();
  const [slide, setSlide] = useState({ current: 0, previous: -1, round: 0 });
  const count = PROJECT_PHOTOS.length;

  useEffect(() => {
    if (!inView || reduce || count < 2) return;
    const id = window.setInterval(() => setSlide((s) => ({ current: (s.current + 1) % count, previous: s.current, round: s.round + 1 })), 4500);
    return () => window.clearInterval(id);
  }, [inView, reduce, count]);

  const current = PROJECT_PHOTOS[slide.current] ?? PROJECT_PHOTOS[0];
  const previous = slide.previous >= 0 ? PROJECT_PHOTOS[slide.previous] : undefined;

  return (
    <section id="contact" className="relative bg-card/40 py-[var(--section-space)] text-foreground border-t border-border/80">
      {/* Background hairlines */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
        {["0%", "25%", "50%", "75%"].map((left) => (
          <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(2.5rem,5vw,5rem)] lg:grid-cols-12 lg:items-start">
        {/* Left Column: Info & Form */}
        <div className="flex flex-col lg:col-span-7">
          {label && (
            <div className="mb-3 inline-block bg-accent px-2.5 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider self-start">
              {label}
            </div>
          )}
          <MaskedLineReveal
            tag="h2"
            text={title}
            stagger={0.06}
            className="font-heading text-[length:var(--text-h2)] font-normal leading-tight text-foreground mb-4"
          />
          <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed mb-8">
            {description}
          </p>

          {/* Quick Contact Info Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="flex items-center gap-3 p-3.5 bg-background border border-border/80 hover:border-accent transition-colors group"
            >
              <div className="size-9 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
                <Phone className="size-4" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">Call Direct</span>
                <span className="font-heading text-base font-normal text-foreground group-hover:text-accent transition-colors truncate block">{phone}</span>
              </div>
            </a>

            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 p-3.5 bg-background border border-border/80 hover:border-accent transition-colors group"
            >
              <div className="size-9 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
                <Mail className="size-4" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">Email Inquiry</span>
                <span className="font-heading text-base font-normal text-foreground group-hover:text-accent transition-colors truncate block">{email}</span>
              </div>
            </a>

            <div className="flex items-center gap-3 p-3.5 bg-background border border-border/80 sm:col-span-2">
              <div className="size-9 bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <MapPin className="size-4" />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground block">Office Headquarters</span>
                <span className="font-heading text-sm font-normal text-foreground">{address}</span>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="bg-background border border-border/80 p-6 sm:p-8">
            <h3 className="font-heading text-2xl font-normal text-foreground mb-1">
              Project Inquiry Form
            </h3>
            <p className="text-xs font-mono text-muted-foreground mb-6 uppercase tracking-wider">
              Fill out the details below and a Hoffman Builder lead will respond promptly.
            </p>

            {form.sent ? (
              <div className="p-8 bg-accent/10 border border-accent/30 text-center flex flex-col items-center">
                <CheckCircle2 className="size-12 text-accent mb-3" />
                <h4 className="font-heading text-2xl font-normal text-foreground mb-2">Message Sent Successfully!</h4>
                <p className="text-sm text-muted-foreground max-w-md">
                  Thank you for reaching out to Hoffman Builder. We have received your inquiry and our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-5">
                {form.honeypot}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="firstName" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="John"
                      className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="lastName" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Doe"
                      className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      placeholder=""
                      className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="(732) 684-6969"
                      className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="projectType" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors"
                  >
                    <option value="Residential Construction">Residential Construction (Custom Estate/Home)</option>
                    <option value="Commercial Construction">Commercial Construction (Office/Retail)</option>
                    <option value="Remodeling & Addition">Remodeling & Addition</option>
                    <option value="General Architectural Inquiry">General Architectural Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="comments" className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Project Details & Comments *
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    required
                    rows={3}
                    maxLength={600}
                    placeholder="Tell us about your project, timeline, location, or questions..."
                    className="w-full border-b border-border bg-transparent py-2 text-sm text-foreground focus:outline-none focus:border-foreground transition-colors resize-none"
                  />
                </div>

                {form.failed && (
                  <div className="flex items-center gap-2 p-3 bg-destructive/10 border border-destructive/30 text-destructive text-xs font-mono">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{form.error || "Submission failed. Please check inputs or try again."}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={form.sending}
                  className="btn-pair group inline-flex items-center gap-[2px] rounded-full self-start mt-4"
                >
                  <div className="btn-primary">
                    <p className="btn-label">{form.sending ? "Sending..." : "Submit Project Inquiry"}</p>
                  </div>
                  <div className="btn-primary size-[2.5rem] shrink-0 px-0">
                    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[0.875rem] group-hover:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                    </svg>
                  </div>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Reference Animated Window Showcase */}
        <div ref={windowRef} className="relative h-[26rem] overflow-hidden border border-border bg-card lg:col-span-5 lg:h-full lg:min-h-[38rem]">
          <div className="absolute inset-0">
            {previous && <Media src={previous.imageSrc} alt="" aria-hidden="true" className="absolute inset-0 size-full object-cover" />}
            <div key={slide.round} role="img" aria-label={current.imageAlt ?? ""} className="absolute inset-0">
              {[0, 1, 2, 3].map((strip) => (
                <div
                  key={strip}
                  style={{ left: `${strip * 25}%` }}
                  className="absolute inset-y-0 w-[25.2%] overflow-hidden"
                >
                  <MotionMedia
                    src={current.imageSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    initial={reduce ? false : { scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                    style={{ left: `${-strip * 100}%` }}
                    className="absolute top-0 h-full w-[400%] max-w-none object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Vertical Hairline Divider Overlay */}
          {[1, 2, 3].map((line) => (
            <div
              key={line}
              aria-hidden="true"
              style={{ left: `${line * 25}%` }}
              className="absolute inset-y-0 w-px bg-white/30"
            />
          ))}

          <div className="absolute bottom-6 left-6 right-6 bg-background/90 backdrop-blur-sm p-4 border border-border">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2 py-0.5 inline-block mb-1">
              Project Photography
            </span>
            <p className="font-heading text-sm text-foreground font-normal">{current.imageAlt}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
