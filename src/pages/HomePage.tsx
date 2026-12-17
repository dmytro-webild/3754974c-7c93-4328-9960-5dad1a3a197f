import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="architecture"
      />

      <LoaderNotchSplit
        brand="Hoffman Builder"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Architectural Builders"
          title="Crafting Timeless Spaces"
          description="Premier residential and commercial construction in Lakewood, New Jersey, built with architectural precision and enduring quality."
          primaryButton={{
            text: "View Our Work",
            href: "#work"
          }}
          secondaryButton={{
            text: "Inquire Today",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Our Philosophy"
          title="Precision, integrity, and architectural mastery defined over twenty-five years in Lakewood, New Jersey."
          items={[
            {
              name: "AIA Affiliate"
            },
            {
              name: "NAHB Member"
            },
            {
              name: "NJ Builders"
            },
            {
              name: "USGBC Alliance"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Expertise"
          title="Comprehensive Construction Services"
          description="From concept development to the final finishing detail, our team handles every aspect of your residential or commercial project."
          items={[
            {
              label: "Residential",
              title: "Custom Homes",
              description: "Custom estate homes and complex structural remodels defined by architectural elegance and superior finishes in Lakewood.",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-view-hand-holding-small-house-model-pencil-blueprint_23-2148203980.jpg",
              imageAlt: "High angle view of hand holding small house model and pencil over blueprint",
              cta: {
                text: "Inquire today",
                href: "#contact"
              }
            },
            {
              label: "Commercial",
              title: "Commercial Spaces",
              description: "Professional corporate environments and modern retail spaces engineered for efficiency, durability, and refined style.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-stadium_1127-110.jpg",
              imageAlt: "Modern stadium ",
              cta: {
                text: "Inquire today",
                href: "#contact"
              }
            },
            {
              label: "Craftsmanship",
              title: "Custom Millwork",
              description: "Bespoke carpentry, tailored cabinetry, and fine architectural detailing crafted to elevate living and working environments.",
              imageSrc: "https://img.b2bpic.net/free-photo/handsome-carpenter-working-with-wood_1157-26125.jpg",
              imageAlt: "Handsome carpenter working with a wood",
              cta: {
                text: "Inquire today",
                href: "#contact"
              }
            },
            {
              label: "Renovation",
              title: "Estate Remodeling",
              description: "Complete interior and exterior transformations executed with surgical precision and timeless architectural integrity.",
              imageSrc: "https://img.b2bpic.net/free-photo/scenic-view-old-residential-building-urban-area_181624-60407.jpg",
              imageAlt: "Scenic view of an old residential building in an urban area",
              cta: {
                text: "Inquire today",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Portfolio Benchmark"
          title="Curated Architectural Works"
          description="Defining Lakewood luxury residences and commercial spaces through unyielding precision, architectural discipline, and refined construction craftsmanship."
          items={[
            {
              value: 25,
              suffix: "+",
              label: "Years of integrity"
            },
            {
              value: 500,
              suffix: "+",
              label: "Completed projects"
            },
            {
              value: 100,
              suffix: "%",
              label: "Client referral rate"
            },
            {
              value: 100,
              suffix: "%",
              label: "On-time execution"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Client Stories"
          quote="The most professional construction experience we have ever had. The attention to detail on our kitchen remodel was remarkable."
          name="Callum Turner"
          role="Homeowner"
          company="Lakewood Residence"
          avatarSrc="https://img.b2bpic.net/free-photo/beautiful-middle-aged-businesswoman-standing-looking-away_74855-8812.jpg"
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Get In Touch"
          title="Start Your Construction Project With Us"
          description="Discuss your architectural vision and residential or commercial build with our team."
          itemsTitle="What Happens Next"
          items={[
            "We review your site plans promptly",
            "Initial consultation at our office",
            "Detailed estimate and project timeline"
          ]}
          note="No obligation consultation"
          topics={[
            "New Custom Home",
            "Commercial Build",
            "Home Remodeling",
            "Architectural Planning"
          ]}
          submitText="Send Consultation"
          labels={{
            name: "Full Name",
            role: "Property Type or Role",
            phone: "Phone Number",
            email: "Email Address",
            company: "Company or Organization",
            topic: "Project Scope"
          }}
          placeholders={{
            name: "Your full name",
            role: "e.g. Homeowner, Developer",
            phone: "(732) 905-1200",
            email: "you@example.com",
            company: "Company name (optional)",
            topic: "Select project type"
          }}
          successText="Thank you. Our team will review your project inquiry and reach out shortly."
          sendingText="Sending..."
          errorText="Submission error. Please try again."
        />
      </div>
    </>
  );
}
