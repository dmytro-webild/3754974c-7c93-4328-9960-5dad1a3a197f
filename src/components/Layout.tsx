import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="outline" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Hoffman Builder"
          navItems={[
            {
              name: "Services",
              href: "#platform"
            },
            {
              name: "Portfolio",
              href: "#work"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Client Stories",
              href: "#testimonial-particle-road-1"
            }
          ]}
          primaryButton={{
            text: "Start Your Project",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore Works",
            href: "#work"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="outline" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Hoffman Builder"
          note="Premier residential and commercial construction, custom remodeling, and architectural craftsmanship in Lakewood, NJ."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Residential Construction",
                  href: "#platform"
                },
                {
                  text: "Commercial Building",
                  href: "#platform"
                },
                {
                  text: "Custom Architectural Craftsmanship",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Curated Portfolio",
                  href: "#work"
                },
                {
                  text: "Client Testimonials",
                  href: "#testimonial-particle-road-1"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 Hoffman Builder. All rights reserved."
          legal="Privacy Policy, Terms of Service"
        />
      </footer>
    </div>
  );
}
