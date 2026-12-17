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
          title="Built with Purpose."
          description="Residential and commercial construction, built on quality and trust."
          primaryButton={{
            text: "Start Your Project",
            href: "#contact",
          }}
          secondaryButton={{
            text: "Our Projects",
            href: "#projects",
          }}
          imageSrc="https://img.b2bpic.net/free-photo/young-engineer-uniform-pointing-clipboard-front-view_176474-21304.jpg"
          imageAlt="Young engineer in uniform pointing at clipboard , front view."
        />
      </div>

      {/* 2. Services Section */}
      <div id="services" data-webild-section="ServicesGrid" data-webild-section-id="ServicesGrid-1" data-section="services">
        <ServicesGrid title="Our Services" />
      </div>

      {/* 3. Projects Section */}
      <div id="projects" data-webild-section="PortfolioFilterable" data-webild-section-id="PortfolioFilterable-1" data-section="projects">
        <PortfolioFilterable title="Our Projects" />
      </div>

      {/* 4. About Section */}
      <div id="about" data-webild-section="AboutFoundation" data-webild-section-id="AboutFoundation-1" data-section="about">
        <AboutFoundation title="About Hoffman" />
      </div>

      {/* 5. Contact Section */}
      <div id="contact" data-webild-section="ContactLightForm" data-webild-section-id="ContactLightForm-1" data-section="contact">
        <ContactLightForm
          title="Let's Build Together"
          phone="(732) 684-6969"
          email="office@hoffmanbuilder.com"
          address="1105 E County Line Rd, Suite 209, Lakewood, NJ 08701"
        />
      </div>
    </>
  );
}
