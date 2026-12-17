import HeroSplit from "@/components/sections/hero/HeroSplit";
import FeaturedProjectsGrid from "@/components/sections/featured/FeaturedProjectsGrid";
import AboutFoundation from "@/components/sections/about/AboutFoundation";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import PortfolioFilterable from "@/components/sections/portfolio/PortfolioFilterable";
import OurProcessSteps from "@/components/sections/process/OurProcessSteps";
import WhyHoffmanValues from "@/components/sections/why/WhyHoffmanValues";
import ContactLightForm from "@/components/sections/contact/ContactLightForm";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <LoaderNotchSplit brand="Hoffman Builder" />

      {/* Hero Section */}
      <div id="home" data-webild-section="HeroSplit" data-webild-section-id="HeroSplit-1" data-section="home">
        <HeroSplit
          label="Hoffman Builder • Lakewood, NJ"
          title="Building Your Vision. Bringing It to Life."
          description="Premier residential, commercial construction, and custom remodeling in Lakewood, NJ. Dedicated to unyielding craftsmanship, structural excellence, and architectural integrity."
          primaryButton={{
            text: "Explore Our Work",
            href: "#featured",
          }}
          secondaryButton={{
            text: "Start Your Project",
            href: "#contact",
          }}
          imageSrc="https://hoffmanbuilder.com/wp-content/uploads/2023/09/13-2.png"
          imageAlt="Hoffman Builder Custom Luxury Build"
        />
      </div>

      {/* 1. Featured Projects immediately below Hero */}
      <div id="featured" data-webild-section="FeaturedProjectsGrid" data-webild-section-id="FeaturedProjectsGrid-1" data-section="featured">
        <FeaturedProjectsGrid
          label="Featured Projects"
          title="Excellence in Every Framing & Detail"
          description="Showcasing real completed luxury residences, commercial facilities, and interior remodels across Lakewood, NJ."
        />
      </div>

      {/* 2. About Section */}
      <div id="about" data-webild-section="AboutFoundation" data-webild-section-id="AboutFoundation-1" data-section="about">
        <AboutFoundation
          label="About Hoffman Builder"
          title="Built on a Foundation of Trust."
          description="Hoffman Builders is an experienced and professional construction company dedicated to providing our clients with the highest quality of construction. We use only the best materials and craftsmanship, and take the time to get to know your needs and expectations. We are committed to providing you with a positive experience, and are confident that you will be satisfied with our work."
          imageSrc="https://hoffmanbuilder.com/wp-content/uploads/2023/09/8.png"
          imageAlt="Precision structural framing construction by Hoffman Builder"
        />
      </div>

      {/* 3. Services Section */}
      <div id="services" data-webild-section="ServicesGrid" data-webild-section-id="ServicesGrid-1" data-section="services">
        <ServicesGrid
          label="Services & Capabilities"
          title="Build Right, Live Better"
          description="Large project photography and specialized engineering across Residential Construction, Commercial Construction, and Remodeling."
        />
      </div>

      {/* 4. Portfolio Section */}
      <div id="portfolio" data-webild-section="PortfolioFilterable" data-webild-section-id="PortfolioFilterable-1" data-section="portfolio">
        <PortfolioFilterable
          label="Curated Works"
          title="Our Project Galleries"
          description="Filter our extensive portfolio of custom builds by project scope to examine our craftsmanship across Lakewood, NJ."
        />
      </div>

      {/* 5. Our Process Section */}
      <div id="process" data-webild-section="OurProcessSteps" data-webild-section-id="OurProcessSteps-1" data-section="process">
        <OurProcessSteps
          label="How We Work"
          title="Our Four-Step Build Process"
          description="Consultation, Planning, Construction, and Completion — executed with architectural precision every step of the way."
        />
      </div>

      {/* 6. Why Hoffman Section */}
      <div id="why-hoffman" data-webild-section="WhyHoffmanValues" data-webild-section-id="WhyHoffmanValues-1" data-section="why-hoffman">
        <WhyHoffmanValues
          label="Why Hoffman Builder"
          title="Quality, Communication & Precision"
          description="High-grade materials, direct site supervisor access, and laser-focused attention to detail on every residential and commercial build."
        />
      </div>

      {/* 7. Contact Section */}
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
