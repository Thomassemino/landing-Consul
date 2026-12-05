import { Link } from "@tanstack/react-router";
import logoColor from "@/assets/logo-color.webp";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="mt-32 pb-12 pt-24 border-t border-border/60">
      <div className="container-fluid grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img
            src={logoColor}
            alt="Mas Consultorios"
            width={800}
            height={307}
            loading="lazy"
            className="h-16 w-auto"
          />
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow mb-5">Especialidades</p>
          <nav aria-label="Especialidades">
            <ul className="space-y-1 text-sm">
              <li><Link to="/odontologia" className="inline-block py-2.5 hover:text-secondary transition-colors">Odontología</Link></li>
              <li><Link to="/fonoaudiologia" className="inline-block py-2.5 hover:text-secondary transition-colors">Fonoaudiología</Link></li>
              <li><Link to="/medicina-integral" className="inline-block py-2.5 hover:text-secondary transition-colors">Medicina integral</Link></li>
              <li><Link to="/psicologia" className="inline-block py-2.5 hover:text-secondary transition-colors">Psicología</Link></li>
              <li><Link to="/nutricion" className="inline-block py-2.5 hover:text-secondary transition-colors">Nutrición</Link></li>
            </ul>
          </nav>
        </div>
        <div className="lg:col-span-4">
          <p className="eyebrow mb-5">Contacto</p>
          <address className="not-italic">
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>
                <a
                  href={CONTACT.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 text-foreground hover:text-secondary transition-colors"
                >
                  {CONTACT.addressDisplay}
                </a>
              </li>
              <li><a href={`mailto:${CONTACT.email}`} className="inline-block py-2.5 text-foreground hover:text-secondary transition-colors [overflow-wrap:anywhere]">{CONTACT.email}</a></li>
              <li><a href={CONTACT.phoneTel} className="inline-block py-2.5 text-foreground hover:text-secondary transition-colors">{CONTACT.phoneDisplay}</a></li>
              <li>
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-2 text-foreground hover:text-secondary transition-colors"
                >
                  Instagram {CONTACT.instagramHandle}
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 font-medium text-white transition-colors hover:bg-secondary/85"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Escribinos por WhatsApp
                </a>
              </li>
            </ul>
          </address>
        </div>
      </div>
      <div className="container-fluid mt-16 flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Mas Consultorios — Todos los derechos reservados</p>
      </div>
    </footer>
  );
}
