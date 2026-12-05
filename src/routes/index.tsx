import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import heroImg from "@/assets/hero.jpg";
import logoColor from "@/assets/logo-color.webp";
import logoWhite from "@/assets/logo-white.webp";
import { Calendar, ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import {
  buildHomeGraph,
  buildPageHead,
  LAST_UPDATED_ISO,
  LAST_UPDATED_LABEL,
} from "@/lib/seo";
import { MasMark } from "@/components/mas-mark";
import { useBooking } from "@/components/booking-dialog";
import odontoImg from "@/assets/odontologia.jpg";
import fonoImg from "@/assets/fonoaudiologia.jpg";
import medGenImg from "@/assets/medicina-general.jpg";
import multiImg from "@/assets/multiespacio.jpg";

const HOME_TITLE = "Mas Consultorios — Consultorios médicos en Tolosa, La Plata";
const HOME_DESCRIPTION =
  "Odontología, fonoaudiología y medicina integral en Tolosa, La Plata. Reservá tu turno online o por WhatsApp. Próximamente psicología y nutrición.";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageHead({
      path: "/",
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      ogImageAlt: "Espacio de Mas Consultorios con luz natural en Tolosa, La Plata",
      jsonLd: buildHomeGraph({
        title: HOME_TITLE,
        description: HOME_DESCRIPTION,
      }),
    }),
  component: Home,
});

const specialties = [
  {
    slug: "odontologia",
    to: "/odontologia" as const,
    name: "Odontología",
    blurb: "Cuidados dentales con tiempo, precisión y mucha calma.",
    image: odontoImg,
    comingSoon: false,
  },
  {
    slug: "fonoaudiologia",
    to: "/fonoaudiologia" as const,
    name: "Fonoaudiología",
    blurb: "Acompañamiento para tu voz, tu audición y tu deglución.",
    image: fonoImg,
    comingSoon: false,
  },
  {
    slug: "medicina-integral",
    to: "/medicina-integral" as const,
    name: "Medicina integral",
    blurb: "Una mirada integral cuando necesitás escuchar a tu cuerpo.",
    image: medGenImg,
    comingSoon: false,
  },
  {
    slug: "psicologia",
    to: "/psicologia" as const,
    name: "Psicología",
    blurb: "Próximamente.",
    image: multiImg,
    comingSoon: true,
  },
  {
    slug: "nutricion",
    to: "/nutricion" as const,
    name: "Nutrición",
    blurb: "Próximamente.",
    image: multiImg,
    comingSoon: true,
  },
];

interface FaqItem {
  q: string;
  a: ReactNode;
}

function Home() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { openBooking } = useBooking();

  const faqs: FaqItem[] = [
    {
      q: "¿Cómo reservo un turno?",
      a: (
        <p>
          Podés{" "}
          <button
            type="button"
            onClick={() => openBooking()}
            className="cursor-pointer font-medium text-secondary underline underline-offset-4 transition-colors hover:text-primary"
          >
            reservar desde acá
          </button>{" "}
          o{" "}
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-secondary underline underline-offset-4 transition-colors hover:text-primary"
          >
            mandarnos un WhatsApp
          </a>
          . Te respondemos en el día y coordinamos el horario que mejor te quede.
        </p>
      ),
    },
    {
      q: "¿Atienden obras sociales?",
      a: (
        <p>
          Trabajamos con distintas obras sociales y prepagas, según la especialidad
          y el profesional. Consultanos indicando qué especialidad necesitás y
          cuál es tu cobertura. Te informaremos sobre las opciones disponibles,
          incluyendo la atención particular.
        </p>
      ),
    },
    {
      q: "¿Puedo ir con un acompañante?",
      a: (
        <p>
          Por supuesto. Sabemos que a veces venir acompañado hace la diferencia.
          Hay espacio para que te esperen con comodidad.
        </p>
      ),
    },
    {
      q: "¿Qué pasa si tengo que cancelar?",
      a: (
        <div className="space-y-3">
          <p>
            Si necesitás cancelar o reprogramar tu turno, te pedimos que nos
            avises con al menos 24 horas de anticipación.
          </p>
          <p>
            Las cancelaciones realizadas con menos de 24 horas de anticipación
            o la inasistencia al turno podrán implicar el cobro de la consulta.
          </p>
        </div>
      ),
    },
    {
      q: "¿Las instalaciones son accesibles?",
      a: (
        <p>
          Sí. Los consultorios cuentan con accesos adaptados y espacios amplios
          para que el tránsito sea cómodo para todos.
        </p>
      ),
    },
  ];

  return (
    <main>
      {/* HERO */}
      <section className="relative h-[100vh] min-h-[640px] w-full overflow-hidden">
        <img
          src={heroImg}
          alt="Espacio de Mas Consultorios con luz natural"
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-primary/30 to-primary/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,0,0,0.35),_transparent_60%)]" />

        <div className="container-fluid relative z-10 flex h-full flex-col justify-end pb-20 pt-32 text-primary-foreground">
          <h1 className="animate-fade-up">
            <span className="sr-only">
              Mas Consultorios — Consultorios médicos en Tolosa, La Plata
            </span>
            <img
              src={logoWhite}
              alt=""
              aria-hidden="true"
              width={800}
              height={307}
              className="w-[clamp(16rem,42vw,34rem)] h-auto"
            />
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/90 animate-fade-up sm:text-xl">
            Un espacio donde la calidez humana se encuentra con la excelencia
            profesional.
          </p>
          <div className="mt-12 flex flex-wrap gap-4 animate-fade-up">
            <a
              href="#especialidades"
              className="btn-primary !bg-primary-foreground !text-primary hover:!bg-secondary hover:!text-primary-foreground"
            >
              Conocé las especialidades
            </a>
            <a href="#contacto" className="btn-ghost">
              Reservar un turno
            </a>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-fluid grid gap-12 py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Nuestra filosofía</p>
        </div>
        <div className="lg:col-span-7">
          <p className="font-display text-3xl leading-[1.2] text-primary sm:text-4xl lg:text-5xl">
            Cuidarte merece un espacio diferente.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-foreground/85 sm:text-xl lg:text-2xl">
            En{" "}
            <img
              src={logoColor}
              alt="Mas Consultorios"
              width={800}
              height={307}
              className="mx-1.5 inline-block h-[1.35em] w-auto align-[-0.2em]"
            />{" "}
            reunimos profesionales, especialidades y espacios diseñados para que
            cada visita sea una experiencia de bienestar, confianza y calidad.
          </p>
        </div>
      </section>

      {/* HUB DE ESPECIALIDADES */}
      <section id="especialidades" className="relative overflow-hidden bg-primary text-primary-foreground">
        {/* Background image layers */}
        {specialties.map((s, i) => (
          <img
            key={s.slug}
            src={s.image}
            alt=""
            aria-hidden
            width={1600}
            height={1200}
            loading="lazy"
            decoding="async"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              hovered === i ? "opacity-30" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/70" />

        <div className="container-fluid relative z-10 grid gap-16 py-32 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4">
            <p className="eyebrow !text-primary-foreground/70">Especialidades</p>
            <h2 className="mt-6 text-5xl !text-primary-foreground lg:text-6xl">
              La comodidad de encontrar todo en un mismo lugar.
            </h2>
            <p className="mt-6 max-w-sm text-primary-foreground/80 leading-relaxed">
              Cada especialidad tiene su espacio propio, para brindarte una
              atención cómoda, personalizada y de calidad.
            </p>
          </div>
          <ul className="min-w-0 lg:col-span-8 lg:pl-8">
            {specialties.map((s, i) => (
              <li key={s.slug}>
                <Link
                  to={s.to}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="group flex items-center justify-between gap-4 border-t border-primary-foreground/15 py-8 transition-colors last:border-b hover:border-primary-foreground/40 sm:gap-6"
                >
                  <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                    <MasMark className="h-4 w-auto shrink-0 text-secondary sm:h-5" />
                    <span className="font-display text-2xl !text-primary-foreground transition-transform duration-500 group-hover:translate-x-3 min-[400px]:text-3xl sm:text-5xl xl:text-6xl">
                      {s.name}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    {s.comingSoon ? (
                      <span className="rounded-full border border-secondary/50 bg-secondary/15 px-3 py-1 text-xs font-medium uppercase tracking-wider text-secondary">
                        Próximamente
                      </span>
                    ) : (
                      <span className="hidden max-w-xs text-right text-sm text-primary-foreground/70 xl:block">
                        {s.blurb}
                      </span>
                    )}
                    <span className="hidden font-display text-secondary text-3xl opacity-0 transition-all duration-500 group-hover:opacity-100 sm:inline">
                      →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="container-fluid grid gap-16 py-32 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-heading" className="text-[2.1rem] min-[380px]:text-[2.6rem] min-[480px]:text-5xl lg:text-6xl">
            Preguntas frecuentes.
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground leading-relaxed">
            Y si quedó algo más, escribinos. Nos gusta responder en palabras simples.
          </p>
        </div>
        <ul className="lg:col-span-8">
          {faqs.map((f, i) => {
            const open = openFaq === i;
            return (
              <li key={i} className="border-t border-border last:border-b">
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-8 py-7 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-display text-xl text-primary sm:text-2xl">
                      {f.q}
                    </span>
                    <span
                      className={`plus-mark text-3xl transition-transform duration-500 ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-500 ${
                    open ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden max-w-2xl leading-relaxed text-muted-foreground">
                    {f.a}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* CONTACTO CTA */}
      <section id="contacto" className="container-fluid pb-12">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-5 py-16 text-primary-foreground sm:px-16 sm:py-24 lg:px-24">
          <p className="eyebrow !text-primary-foreground/70">Reservá tu turno</p>
          <h2 className="mt-6 max-w-4xl text-[2.1rem] leading-[1.05] !text-primary-foreground min-[380px]:text-[2.6rem] min-[480px]:text-5xl lg:text-7xl">
            Te <span className="text-secondary">esperamos.</span>
          </h2>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-primary-foreground w-full justify-center px-6 py-4 text-center font-medium sm:w-auto sm:px-8 text-primary transition-all hover:bg-secondary hover:text-primary-foreground"
            >
              <Calendar className="h-5 w-5" aria-hidden="true" />
              Sacar turno
            </button>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-secondary w-full justify-center px-6 py-4 text-center font-medium [overflow-wrap:anywhere] sm:w-auto sm:px-8 text-white transition-all hover:bg-secondary/85"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              WhatsApp {CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-3 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 w-full justify-center px-6 py-4 text-center font-medium [overflow-wrap:anywhere] sm:w-auto sm:px-8 text-primary-foreground transition-all hover:bg-primary-foreground/20"
            >
              {CONTACT.email} →
            </a>
          </div>
        </div>
      </section>

      {/* UBICACIÓN / MAPA */}
      <section id="ubicacion" className="container-fluid pt-16 pb-4">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Ubicación</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl">
              Dónde encontrarnos.
            </h2>
            <address className="not-italic mt-3 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              {CONTACT.address.streetAddress}, {CONTACT.address.postalCode} {CONTACT.address.addressLocality}
            </address>
          </div>
          <a
            href={CONTACT.mapsShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start text-sm font-medium text-primary underline-grow sm:self-end"
          >
            Abrir en Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-border/60 shadow-sm">
          <iframe
            title="Ubicación de Mas Consultorios — Calle 17 343, Tolosa, La Plata"
            src={CONTACT.mapsEmbedUrl}
            className="h-[380px] w-full border-0 sm:h-[480px] lg:h-[520px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <p className="mt-4 text-right text-xs text-muted-foreground">
          Última actualización:{" "}
          <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_LABEL}</time>
        </p>
      </section>
    </main>
  );
}
