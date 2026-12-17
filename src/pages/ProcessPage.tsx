import OurProcessSteps from "@/components/sections/process/OurProcessSteps";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

export default function ProcessPage() {
  return (
    <div className="pt-[clamp(6rem,12vh,8rem)] pb-[var(--section-space)] bg-background text-foreground">
      {/* Page Header */}
      <section className="relative py-12 lg:py-16 border-b border-border/80 bg-card/20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-full -translate-x-1/2 lg:w-[var(--container)]">
          {["0%", "25%", "50%", "75%"].map((left) => (
            <div key={left} style={{ left }} className="absolute inset-y-0 w-px bg-border/40" />
          ))}
        </div>

        <div className="relative z-10 w-[var(--container)] mx-auto text-center max-w-3xl flex flex-col items-center">
          <div className="mb-4 inline-block bg-accent px-3 py-1 text-accent-foreground font-mono text-[length:var(--text-label)] uppercase tracking-wider">
            Hoffman Builder • Lakewood, NJ
          </div>
          <MaskedLineReveal
            tag="h1"
            text="Our Construction Process"
            stagger={0.06}
            immediate
            className="font-heading text-[length:var(--text-display)] font-normal leading-tight text-foreground mb-4"
          />
          <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
            From initial site consultation and engineering schematics to precision structural framing and final handover, explore how we execute every build with architectural rigor.
          </p>
        </div>
      </section>

      {/* Main Process Steps Component */}
      <div id="process" data-webild-section="OurProcessSteps" data-webild-section-id="OurProcessSteps-1">
        <OurProcessSteps
          label="Methodology"
          title="Our Four-Step Build Workflow"
          description="Consultation, Planning, Construction, and Completion — structured to provide complete transparency, quality assurance, and peace of mind."
        />
      </div>

      {/* Call to Action Banner */}
      <section className="relative w-[var(--container)] mx-auto mt-16 p-8 lg:p-12 bg-card border border-border flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl">
          <span className="font-mono text-[length:var(--text-label)] uppercase tracking-wider text-accent-foreground font-semibold bg-accent px-2.5 py-1 inline-block mb-3">
            Start Your Build Journey
          </span>
          <h2 className="font-heading text-[length:var(--text-h3)] lg:text-[length:var(--text-h2)] text-foreground font-normal leading-tight mb-2">
            Have a Residential or Commercial Project in Mind?
          </h2>
          <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed">
            Our team is ready to discuss your plans, review site specifications, and provide a comprehensive project estimate.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <HydraArrowPill text="Start Your Project" href="/#contact" tone="lime" />
          <a
            href="/#projects"
            className="btn-secondary min-h-[2.5rem] px-6 text-xs font-mono uppercase tracking-wider text-foreground border border-border hover:border-accent flex items-center justify-center"
          >
            <span className="btn-label">View Our Portfolio</span>
          </a>
        </div>
      </section>
    </div>
  );
}
