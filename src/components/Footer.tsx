import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, ArrowRight, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import NeeleContactDrawer from "./NeeleContactDrawer";
import neeleImage from "@/assets/neele-ehlers.webp";
import { WinterScene, useChristmas } from "@/components/christmas/Christmas";
import logo from "@/assets/logo.svg";

const Footer = () => {
  const christmas = useChristmas();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Persönliche Note Section */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/30 to-primary/5 py-16 border-t">
        <div className="container">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <img
              src={neeleImage}
              alt="Neele Ehlers – Recruiting Managerin"
              className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-background shrink-0"
              loading="lazy"
              decoding="async"
            />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Ihre Karriere in guten Händen
              </h3>
              <p className="text-muted-foreground mb-4">
                Neele Ehlers begleitet Sie persönlich durch den Bewerbungsprozess –{" "}
                <br className="hidden md:inline" />
                ob Sie den Traumjob suchen oder die besten Talente für Ihre Kanzlei.
              </p>
              <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
                <a
                  href="mailto:info@kanzleistelle24.de"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.5} />
                  info@kanzleistelle24.de
                </a>
                <a
                  href="tel:+4905303-9578751"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  05303-9578751
                </a>
                <a
                  href="https://www.linkedin.com/in/neele-ehlers-1b80a4289/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1 text-sm"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
              <Button
                className="mt-4"
                onClick={() => setDrawerOpen(true)}
              >
                Kontakt aufnehmen
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <NeeleContactDrawer open={drawerOpen} onOpenChange={setDrawerOpen} />

    <footer className="bg-secondary/50 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="block mb-4">
              <img
                src={logo}
                alt="Kanzleistelle24"
                className="h-8 w-auto dark:brightness-0 dark:invert"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="text-sm text-muted-foreground">
              Die führende Jobbörse für{" "}
              <br className="hidden md:inline" />
              Steuerkanzleien in Deutschland.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Für Bewerber</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary">
                  Stellenangebote
                </Link>
              </li>
              <li>
                <Link to="/karrieretipps" className="text-muted-foreground hover:text-primary">
                  Karrieretipps
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Für Arbeitgeber</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/fuer-arbeitgeber" className="text-muted-foreground hover:text-primary">
                  Talente finden
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/impressum" className="text-muted-foreground hover:text-primary">
                  Impressum
                </Link>
              </li>
              <li>
                <Link to="/datenschutz" className="text-muted-foreground hover:text-primary">
                  Datenschutz
                </Link>
              </li>
               <li>
                 <Link to="/admin/login" className="text-muted-foreground/50 hover:text-muted-foreground text-xs">
                   Admin
                 </Link>
               </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Kanzleistelle24. Alle Rechte vorbehalten.</p>
          <a
            href="https://www.instagram.com/kanzleistelle24/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </a>
        </div>
      </div>
      {christmas && <WinterScene />}
    </footer>
    </>
  );
};

export default Footer;
