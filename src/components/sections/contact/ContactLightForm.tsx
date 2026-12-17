import { useId, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { Phone, Mail, MapPin, CheckCircle2, AlertCircle } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactLightFormProps = {
  label?: string;
  title?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT = [0.19, 1, 0.22, 1] as const;

export default function ContactLightForm({
  label,
  title = "Let's Build Together",
  description = "Contact our office to discuss your residential or commercial project. We look forward to building with you.",
  phone = "(732) 684-6969",
  email = "office@hoffmanbuilder.com",
  address = "1105 E County Line Rd, Suite 209, Lakewood, NJ 08701",
  ariaLabel,
  className,
}: ContactLightFormProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const form = useSiteForm();

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {label && <p className="text-center font-body text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
        <TerminalTitleSweep
          text={title}
          className={cn("max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
        />
        {description && (
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-center font-body text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{description}</p>
        )}

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,6vw,5rem)] gap-y-[clamp(2rem,6vw,4rem)] lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Contact Info & Project Image */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EXPO_OUT }}
            className="flex flex-col gap-6 lg:col-span-5 lg:pt-2"
          >
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${phone.replace(/\D/g, "")}`}
                className="flex items-center gap-4 p-4 rounded-[calc(var(--radius-card)*0.5)] bg-card border border-border/80 hover:border-accent transition-colors shadow-xs"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent shrink-0">
                  <Phone className="size-5" />
                </div>
                <div>
                  <span className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground block">Phone</span>
                  <span className="font-heading text-lg text-foreground">{phone}</span>
                </div>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-4 p-4 rounded-[calc(var(--radius-card)*0.5)] bg-card border border-border/80 hover:border-accent transition-colors shadow-xs"
              >
                <div className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent shrink-0">
                  <Mail className="size-5" />
                </div>
                <div>
                  <span className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground block">Email</span>
                  <span className="font-heading text-lg text-foreground">{email}</span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-[calc(var(--radius-card)*0.5)] bg-card border border-border/80 shadow-xs">
                <div className="flex size-10 items-center justify-center rounded-full bg-accent/10 text-accent shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <span className="text-xs font-body font-semibold uppercase tracking-wider text-muted-foreground block">Office Location</span>
                  <span className="font-body text-sm font-medium text-foreground">{address}</span>
                </div>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[calc(var(--radius-card)*0.6)] bg-card border border-border/80 p-2 shadow-xs hidden sm:block">
              <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-card)*0.4)] bg-muted">
                <Media
                  src="https://img.b2bpic.net/free-photo/business-building-downtown-concept_53876-42976.jpg"
                  alt="Business Building Downtown Concept"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Terminal Form Card with Notch Tab */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EXPO_OUT, delay: 0.15 }}
            className="relative min-w-0 rounded-[calc(var(--radius-card)*0.85)] bg-card p-[clamp(1.5rem,3.5vw,3rem)] text-card-foreground border border-border/80 shadow-xl lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-card border-t border-x border-border/80 [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]"
            />

            {form.sent ? (
              <div className="py-12 px-6 text-center flex flex-col items-center">
                <div className="flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent mb-4">
                  <CheckCircle2 className="size-8" />
                </div>
                <h3 className="font-heading text-2xl font-normal text-foreground mb-2">Message Sent</h3>
                <p className="text-sm font-body text-muted-foreground max-w-md">
                  Thank you for reaching out to Hoffman Builder. Our team will review your inquiry and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
                {form.honeypot}

                <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.4vw,2rem)] sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-name`} className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      id={`${uid}-name`}
                      name="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-2 pt-1 font-body text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-email`} className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      id={`${uid}-email`}
                      name="email"
                      type="email"
                      required
                      placeholder=""
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-2 pt-1 font-body text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-accent disabled:opacity-60"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.4vw,2rem)] sm:grid-cols-2">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-phone`} className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      id={`${uid}-phone`}
                      name="phone"
                      type="tel"
                      required
                      placeholder="(732) 684-6969"
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-2 pt-1 font-body text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-accent disabled:opacity-60"
                    />
                  </div>

                  <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor={`${uid}-topic`} className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                      Project Type *
                    </label>
                    <select
                      id={`${uid}-topic`}
                      name="topic"
                      required
                      disabled={form.sent}
                      className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-2 pt-1 font-body text-sm text-foreground outline-none transition-colors duration-300 focus:border-accent disabled:opacity-60"
                    >
                      <option value="Residential Construction">Residential Construction</option>
                      <option value="Commercial Construction">Commercial Construction</option>
                      <option value="Custom Remodeling">Custom Remodeling</option>
                    </select>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={`${uid}-message`} className="font-body text-xs font-semibold text-foreground uppercase tracking-wider">
                    Project Details *
                  </label>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe your project, timeline, or location..."
                    disabled={form.sent}
                    className="w-full min-w-0 border-0 border-b border-border bg-transparent pb-2 pt-1 font-body text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground/60 focus:border-accent disabled:opacity-60 resize-none"
                  />
                </div>

                {form.failed && (
                  <div className="flex items-center gap-2 p-3 rounded-md bg-destructive/10 text-destructive text-xs font-body">
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{form.error || "Submission failed. Please try again."}</span>
                  </div>
                )}

                <div className="mt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary min-h-[3.25rem] w-full sm:w-auto px-8 font-body text-sm font-semibold"
                  >
                    <span className="btn-label">{form.sending ? "Sending..." : "Send Inquiry"}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
