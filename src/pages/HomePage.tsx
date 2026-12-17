import HeroSplit from "@/components/sections/hero/HeroSplit";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import PortfolioFilterable from "@/components/sections/portfolio/PortfolioFilterable";
import AboutFoundation from "@/components/sections/about/AboutFoundation";
import ContactLightForm from "@/components/sections/contact/ContactLightForm";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit brand="Hoffman Builder" />

      {/* 1. Hero Section */}
      <div id="home" data-webild-section="HeroSplit" data-webild-section-id="HeroSplit-1" data-section="home">
        <HeroSplit
          label="Hoffman Builder • Lakewood, NJ"
          title="Building Your Vision. Bringing It to Life."
          description="Premier residential, commercial construction, and custom remodeling in Lakewood, NJ. Dedicated to unyielding craftsmanship, structural excellence, and architectural integrity."
          primaryButton={{
            text: "Explore Our Work",
            href: "#projects",
          }}
          secondaryButton={{
            text: "Start Your Project",
            href: "#contact",
          }}
          imageSrc="https://hoffmanbuilder.com/wp-content/uploads/2023/09/13-2.png?_wi=3"
          imageAlt="Hoffman Builder Custom Luxury Build"
        />
      </div>

      {/* 2. Services Section */}
      <div id="services" data-webild-section="ServicesGrid" data-webild-section-id="ServicesGrid-1" data-section="services">
        <ServicesGrid
          label="Services & Capabilities"
          title="Build Right, Live Better"
          description="Comprehensive construction solutions across Residential Construction, Commercial Construction, and Custom Remodeling."
        />
      </div>

      {/* 3. Projects Section (Consolidated Featured Work & Portfolio) */}
      <div id="projects" data-webild-section="PortfolioFilterable" data-webild-section-id="PortfolioFilterable-1" data-section="projects">
        <PortfolioFilterable
          label="Our Projects"
          title="Curated Work & Portfolio"
          description="Filter our extensive portfolio of custom builds by category to examine our craftsmanship across Lakewood, NJ."
        />
      </div>

      {/* 4. About Section (Merged with Why Hoffman Values) */}
      <div id="about" data-webild-section="AboutFoundation" data-webild-section-id="AboutFoundation-1" data-section="about">
        <AboutFoundation
          label="About Hoffman Builder"
          title="Built on a Foundation of Trust."
          description="Hoffman Builders is an experienced and professional construction company dedicated to providing our clients with the highest quality of construction in Lakewood, NJ. We use only the best materials and craftsmanship, take the time to understand your exact specifications, and deliver unyielding structural integrity."
        />
      </div>

      {/* 5. Contact Section */}
      <div id="contact" data-webild-section="ContactLightForm" data-webild-section-id="ContactLightForm-1" data-section="contact">
        <ContactLightForm
          label="Get In Touch"
          title="Your Vision Starts Here."
          description="Contact our office today for a comprehensive consultation on your residential build, commercial development, or custom remodeling project."
          phone="732-684-6969"
          email="office@hoffmanbuilder.com"
          address="141 Lehigh ave, Unit 1, Lakewood, NJ 08701"
        />
      </div>
    </>
  );
}
