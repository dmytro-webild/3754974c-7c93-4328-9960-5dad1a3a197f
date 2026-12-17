import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="outline">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Hoffman Builder"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797540901574-ji1d6skt.png"
          navItems={[
            { name: "About", href: "/#about" },
            { name: "Services", href: "/#services" },
            { name: "Projects", href: "/#projects" },
            { name: "Contact", href: "/#contact" },
          ]}
          primaryButton={{
            text: "Start Your Project",
            href: "/#contact",
          }}
        />
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Hoffman Builder"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NbhUmegfysYHSAGDGycR1xkEyJ/uploaded-1797540901574-ji1d6skt.png"
          note="Residential and commercial construction, built on quality and trust."
          columns={[
            {
              title: "Navigation",
              links: [
                { text: "About", href: "/#about" },
                { text: "Services", href: "/#services" },
                { text: "Projects", href: "/#projects" },
                { text: "Contact", href: "/#contact" },
              ],
            },
            {
              title: "Services",
              links: [
                { text: "Residential Construction", href: "/#services" },
                { text: "Commercial Construction", href: "/#services" },
                { text: "Custom Remodeling", href: "/#services" },
              ],
            },
            {
              title: "Contact Info",
              links: [
                { text: "Phone: (732) 684-6969", href: "tel:7326846969" },
                { text: "Email: accounting@hoffmanbuilder.com", href: "mailto:accounting@hoffmanbuilder.com" },
                { text: "1105 E County Line Rd, Suite 209", href: "/#contact" },
                { text: "Lakewood, NJ 08701", href: "/#contact" },
              ],
            },
          ]}
          copyright="© 2026 Hoffman Builder. All rights reserved."
          legal="Lakewood, NJ • Licensed & Insured Contractor"
        />
      </footer>
    </div>
  );
}
