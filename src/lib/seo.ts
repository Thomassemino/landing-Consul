import { CONTACT } from "@/lib/contact";

const rawSiteUrl =
  (import.meta as { env?: Record<string, string | undefined> }).env
    ?.VITE_SITE_URL ?? "https://masconsultorios.com";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const LAST_UPDATED_ISO = "2026-12-05";
export const LAST_UPDATED_LABEL = "5 de diciembre de 2026";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export interface SiteRouteMeta {
  path: string;
  lastmod: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

export const SITE_ROUTES: readonly SiteRouteMeta[] = [
  { path: "/", lastmod: LAST_UPDATED_ISO, changefreq: "weekly", priority: "1.0" },
  { path: "/odontologia", lastmod: LAST_UPDATED_ISO, changefreq: "monthly", priority: "0.9" },
  { path: "/fonoaudiologia", lastmod: LAST_UPDATED_ISO, changefreq: "monthly", priority: "0.9" },
  { path: "/medicina-integral", lastmod: LAST_UPDATED_ISO, changefreq: "monthly", priority: "0.9" },
  { path: "/psicologia", lastmod: LAST_UPDATED_ISO, changefreq: "monthly", priority: "0.6" },
  { path: "/nutricion", lastmod: LAST_UPDATED_ISO, changefreq: "monthly", priority: "0.6" },
];

export const HOME_FAQS_PLAIN = [
  {
    q: "¿Cómo reservo un turno?",
    a: "Podés reservar desde acá o mandarnos un WhatsApp. Te respondemos en el día y coordinamos el horario que mejor te quede.",
  },
  {
    q: "¿Atienden obras sociales?",
    a: "Trabajamos con distintas obras sociales y prepagas, según la especialidad y el profesional. Consultanos indicando qué especialidad necesitás y cuál es tu cobertura. Te informaremos sobre las opciones disponibles, incluyendo la atención particular.",
  },
  {
    q: "¿Puedo ir con un acompañante?",
    a: "Por supuesto. Sabemos que a veces venir acompañado hace la diferencia. Hay espacio para que te esperen con comodidad.",
  },
  {
    q: "¿Qué pasa si tengo que cancelar?",
    a: "Si necesitás cancelar o reprogramar tu turno, te pedimos que nos avises con al menos 24 horas de anticipación. Las cancelaciones realizadas con menos de 24 horas de anticipación o la inasistencia al turno podrán implicar el cobro de la consulta.",
  },
  {
    q: "¿Las instalaciones son accesibles?",
    a: "Sí. Los consultorios cuentan con accesos adaptados y espacios amplios para que el tránsito sea cómodo para todos.",
  },
] as const;

export function canonicalUrl(path: string): string {
  if (path === "/" || path === "") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

function resolveAbsoluteImage(image?: string): string {
  if (!image) return DEFAULT_OG_IMAGE;
  if (image.startsWith("https://") || image.startsWith("http://")) {
    return image;
  }
  if (image.startsWith("/")) {
    return `${SITE_URL}${image}`;
  }
  return DEFAULT_OG_IMAGE;
}

export function buildSitemapXml(): string {
  const urls = SITE_ROUTES.map(
    (route) => `  <url>
    <loc>${canonicalUrl(route.path)}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  logo: `${SITE_URL}/#logo`,
} as const;

function buildBaseGraph(): Record<string, unknown>[] {
  const organization: Record<string, unknown> = {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": IDS.organization,
    name: CONTACT.brandName,
    alternateName: [...CONTACT.alternateName],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": IDS.logo,
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    image: DEFAULT_OG_IMAGE,
    telephone: CONTACT.phoneE164,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.streetAddress,
      addressLocality: CONTACT.address.addressLocality,
      addressRegion: CONTACT.address.addressRegion,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.addressCountry,
    },
    areaServed: [...CONTACT.areaServed],
    hasMap: CONTACT.mapsShareUrl,
    medicalSpecialty: ["Dentistry", "SpeechPathology", "PrimaryCare"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "appointments",
      telephone: CONTACT.phoneE164,
      email: CONTACT.email,
      availableLanguage: ["Spanish"],
      areaServed: "AR",
    },
  };

  if (CONTACT.geo) {
    organization.geo = {
      "@type": "GeoCoordinates",
      latitude: CONTACT.geo.latitude,
      longitude: CONTACT.geo.longitude,
    };
  }

  if (CONTACT.sameAs.length > 0) {
    organization.sameAs = [...CONTACT.sameAs];
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": IDS.website,
    url: `${SITE_URL}/`,
    name: CONTACT.brandName,
    inLanguage: "es-AR",
    publisher: { "@id": IDS.organization },
  };

  return [organization, website];
}

export function buildHomeGraph({
  title,
  description,
}: {
  title: string;
  description: string;
}): Record<string, unknown> {
  const pageUrl = canonicalUrl("/");
  const webPageId = `${pageUrl}#webpage`;
  const faqId = `${pageUrl}#faq`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildBaseGraph(),
      {
        "@type": "WebPage",
        "@id": webPageId,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "es-AR",
        dateModified: LAST_UPDATED_ISO,
        isPartOf: { "@id": IDS.website },
        about: { "@id": IDS.organization },
        mainEntity: { "@id": faqId },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        isPartOf: { "@id": webPageId },
        mainEntity: HOME_FAQS_PLAIN.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildSpecialtyGraph({
  path,
  name,
  title,
  description,
  medicalSpecialty,
  comingSoon = false,
}: {
  path: string;
  name: string;
  title: string;
  description: string;
  medicalSpecialty: string;
  comingSoon?: boolean;
}): Record<string, unknown> {
  const pageUrl = canonicalUrl(path);
  const webPageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const serviceId = `${pageUrl}#service`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      ...buildBaseGraph(),
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: canonicalUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name,
        serviceType: name,
        description,
        url: pageUrl,
        category: medicalSpecialty,
        provider: { "@id": IDS.organization },
        areaServed: [...CONTACT.areaServed],
        ...(comingSoon ? { availability: "https://schema.org/PreOrder" } : {}),
      },
      {
        "@type": "MedicalWebPage",
        "@id": webPageId,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "es-AR",
        dateModified: LAST_UPDATED_ISO,
        isPartOf: { "@id": IDS.website },
        about: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        publisher: { "@id": IDS.organization },
      },
    ],
  };
}

export function buildPageHead({
  path,
  title,
  description,
  ogImage,
  ogImageAlt,
  jsonLd,
}: {
  path: string;
  title: string;
  description: string;
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd: Record<string, unknown>;
}) {
  const url = canonicalUrl(path);
  const image = resolveAbsoluteImage(ogImage);
  const alt = ogImageAlt ?? title;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: alt },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: serializeJsonLd(jsonLd),
      },
    ],
  };
}
