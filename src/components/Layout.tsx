import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="outline" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Hoffman Builder"
          logoSrc="https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png"
          navItems={[
            { name: "Featured", href: "#featured" },
            { name: "About", href: "#about" },
            { name: "Services", href: "#services" },
            { name: "Portfolio", href: "#portfolio" },
            { name: "Our Process", href: "#process" },
            { name: "Why Hoffman", href: "#why-hoffman" },
            { name: "Contact", href: "#contact" },
          ]}
          primaryButton={{
            text: "Start Your Project",
            href: "#contact",
          }}
          secondaryButton={{
            text: "Explore Work",
            href: "#featured",
          }}
        />
      </header>

      <main className="flex-grow" data-button="solid" data-card="outline" data-pattern="grid">
        <Outlet />
      </main>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Hoffman Builder"
          logoSrc="https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png"
          note="Premier residential, commercial construction, and custom remodeling in Lakewood, NJ. Built on a foundation of trust, craftsmanship, and experience."
          columns={[
            {
              title: "Services",
              links: [
                { text: "Residential Construction", href: "#services" },
                { text: "Commercial Construction", href: "#services" },
                { text: "Custom Remodeling", href: "#services" },
                { text: "Structural Framing", href: "#services" },
              ],
            },
            {
              title: "Navigation",
              links: [
                { text: "Featured Work", href: "#featured" },
                { text: "About Hoffman", href: "#about" },
                { text: "Project Portfolio", href: "#portfolio" },
                { text: "Our Four-Step Process", href: "#process" },
                { text: "Why Choose Us", href: "#why-hoffman" },
                { text: "Contact Us", href: "#contact" },
              ],
            },
            {
              title: "Contact Info",
              links: [
                { text: "Phone: 732-684-6969", href: "tel:7326846969" },
                { text: "Email: office@hoffmanbuilder.com", href: "mailto:office@hoffmanbuilder.com" },
                { text: "141 Lehigh Ave, Unit 1", href: "#contact" },
                { text: "Lakewood, NJ 08701", href: "#contact" },
              ],
            },
          ]}
          socials={[
            { text: "Instagram", href: "https://instagram.com" },
            { text: "LinkedIn", href: "https://linkedin.com" },
          ]}
          copyright="© 2026 Hoffman Builder. All rights reserved."
          legal="Lakewood, NJ • Licensed & Insured Contractor"
        />
      </footer>
    </div>
  );
}
