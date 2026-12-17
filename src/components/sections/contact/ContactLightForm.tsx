"use client";

import { useId, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactLightFormProps = {
  label?: string;
  title?: string;
  description?: string;
  phone?: string;
  email?: string;
  address?: string;
  imageSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function ContactLightForm({
  label = "Get In Touch",
  title = "Let's Build Together.",
  description = "Contact our Lakewood office to discuss your residential or commercial architectural project.",
  phone = "(732) 684-6969",
  email = "office@hoffmanbuilder.com",
  address = "1105 E County Line Rd, Suite 209, Lakewood, NJ 08701",
  imageSrc = "https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797525991861-ennkoyb2.jpg",
  ariaLabel,
  className,
}: ContactLightFormProps) {
  const uid = useId();
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());

  return (
    <section
      id="contact"
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col items-center">
        {label && (
          <p className="mb-2 font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}
        <EraTitle text={title} script="hello" align="center" rule />

        {description && (
          <p className="mt-4 max-w-[36rem] text-center font-body text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">
            {description}
          </p>
        )}

        <div className="mt-[clamp(3rem,6vw,5rem)] grid w-full grid-cols-1 gap-[clamp(3rem,6vw,6rem)] lg:grid-cols-12 lg:items-start">
          {/* Form Side */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            {form.sent ? (
              <div className="p-8 border border-accent bg-card text-card-foreground flex flex-col items-center text-center">
                <span className="font-label text-xs uppercase tracking-[var(--label-tracking)] text-accent font-semibold mb-2">Message Delivered</span>
                <h3 className="font-heading text-2xl uppercase font-bold text-foreground mb-2">Thank You</h3>
                <p className="font-body text-sm text-muted-foreground max-w-md leading-relaxed">
                  We have received your project inquiry. A representative from Hoffman Builder will contact you shortly.
                </p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={form.onSubmit} className="flex flex-col gap-8">
                {form.honeypot}

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/75">
                      Full Name *
                    </span>
                    <input
                      id={`${uid}-name`}
                      name="name"
                      type="text"
                      required
                      placeholder="John Smith"
                      disabled={form.sent || form.sending}
                      className="border-0 border-b border-border bg-transparent py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-accent disabled:opacity-60"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/75">
                      Email Address *
                    </span>
                    <input
                      id={`${uid}-email`}
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder=""
                      disabled={form.sent || form.sending}
                      className="border-0 border-b border-border bg-transparent py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-accent disabled:opacity-60"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/75">
                      Phone Number *
                    </span>
                    <input
                      id={`${uid}-phone`}
                      name="phone"
                      type="tel"
                      required
                      placeholder=""
                      disabled={form.sent || form.sending}
                      className="border-0 border-b border-border bg-transparent py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-accent disabled:opacity-60"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/75">
                      Project Type *
                    </span>
                    <select
                      id={`${uid}-topic`}
                      name="topic"
                      required
                      defaultValue="Residential Construction"
                      disabled={form.sent || form.sending}
                      className="border-0 border-b border-border bg-transparent py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-accent disabled:opacity-60"
                    >
                      <option value="Residential Construction">Residential Construction</option>
                      <option value="Commercial Construction">Commercial Construction</option>
                      <option value="Custom Remodeling">Custom Remodeling & Millwork</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/75">
                    Project Details *
                  </span>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    required
                    rows={4}
                    placeholder="Describe your architectural vision, location, or project scope..."
                    disabled={form.sent || form.sending}
                    className="resize-none border-0 border-b border-border bg-transparent py-2 font-body text-sm text-foreground outline-none transition-colors focus:border-accent disabled:opacity-60"
                  />
                </label>

                {form.failed && (
                  <p className="text-xs font-label uppercase tracking-wider text-destructive">
                    {form.error || "Submission failed. Please try again."}
                  </p>
                )}

                <div className="flex items-center gap-6 pt-2">
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary min-h-[3.25rem] px-8 font-label text-xs uppercase tracking-[var(--label-tracking)]"
                  >
                    <span className="btn-label">{form.sending ? "Sending..." : "Start Your Project"}</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Details & Photo Side */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
            className="flex flex-col gap-8 lg:col-span-5"
          >
            {/* Framed Arch Photography */}
            <div className="flex w-full flex-col border border-border p-2 bg-card">
              <EraArchWindow className="aspect-[4/3] w-full bg-muted">
                <Media
                  src={imageSrc}
                  alt="Hoffman Builder luxury primary bathroom suite with freestanding tub"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </EraArchWindow>
              <p className="mt-2 text-center font-label text-[10px] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                Luxury Interior Craftsmanship
              </p>
            </div>

            {/* Direct Contact Info */}
            <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 pt-2 border-t border-border/80">
              <div className="flex flex-col gap-1">
                <dt className="font-label text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-accent">Phone</dt>
                <dd>
                  <a href={`tel:${phone.replace(/\D/g, "")}`} className="font-heading text-lg font-bold text-foreground hover:text-accent transition-colors">
                    {phone}
                  </a>
                </dd>
              </div>

              <div className="flex flex-col gap-1 min-w-0 overflow-hidden">
                <dt className="font-label text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-accent">Email</dt>
                <dd className="min-w-0">
                  <a href={`mailto:${email}`} className="font-body text-sm font-medium text-foreground hover:text-accent break-all sm:break-normal block truncate sm:whitespace-normal">
                    {email}
                  </a>
                </dd>
              </div>

              <div className="col-span-1 sm:col-span-2 flex flex-col gap-1">
                <dt className="font-label text-xs font-semibold uppercase tracking-[var(--label-tracking)] text-accent">Lakewood Office</dt>
                <dd className="font-body text-sm leading-relaxed text-muted-foreground">
                  {address}
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
