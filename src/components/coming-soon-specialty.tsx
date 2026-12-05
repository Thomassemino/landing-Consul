import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import { LAST_UPDATED_ISO, LAST_UPDATED_LABEL } from "@/lib/seo";

export function ComingSoonSpecialty({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <main className="pt-24">
      <article className="container-fluid py-24 lg:py-36">
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-muted-foreground animate-fade-up">
            <Link to="/" className="hover:text-primary transition-colors">
              Inicio
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-primary font-medium">
              {title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-4 animate-fade-up">
            <p className="eyebrow">Especialidad</p>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/35 bg-secondary/15 px-4 py-1 text-xs font-medium uppercase tracking-[0.18em] text-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
              Próximamente
            </span>
          </div>

          <h1 className="mt-6 text-[2.3rem] leading-[1.05] min-[380px]:text-[2.8rem] sm:text-6xl lg:text-7xl animate-fade-up">
            {title}
          </h1>

          <div className="mt-8 rounded-[2rem] border border-border/70 bg-card p-8 sm:p-10 animate-fade-up">
            <p className="font-display text-2xl text-primary sm:text-3xl">
              Próximamente
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {subtitle ??
                `Estamos preparando el espacio de ${title.toLowerCase()} para recibirte muy pronto en Mas Consultorios. Si querés consultar disponibilidad o recibir novedades cuando abramos agenda, escribinos por WhatsApp.`}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-secondary/85"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Consultanos por WhatsApp
              </a>
              <Link to="/" className="text-sm underline-grow text-primary">
                Volver al inicio
              </Link>
            </div>
          </div>

          <p className="mt-10 text-xs text-muted-foreground">
            Última actualización:{" "}
            <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
          </p>
        </div>
      </article>
    </main>
  );
}
