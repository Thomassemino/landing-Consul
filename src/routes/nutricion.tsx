import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonSpecialty } from "@/components/coming-soon-specialty";
import { buildPageHead, buildSpecialtyGraph } from "@/lib/seo";

const TITLE = "Nutrición en Tolosa | Próximamente — Mas Consultorios";
const DESCRIPTION =
  "Próximamente atención en nutrición en Mas Consultorios, Calle 17 343, Tolosa, La Plata. Escribinos por WhatsApp para recibir novedades de apertura de agenda.";

export const Route = createFileRoute("/nutricion")({
  head: () =>
    buildPageHead({
      path: "/nutricion",
      title: TITLE,
      description: DESCRIPTION,
      ogImageAlt: "Nutrición en Mas Consultorios, Tolosa, La Plata",
      jsonLd: buildSpecialtyGraph({
        path: "/nutricion",
        name: "Nutrición",
        title: TITLE,
        description: DESCRIPTION,
        medicalSpecialty: "DietNutrition",
        comingSoon: true,
      }),
    }),
  component: () => <ComingSoonSpecialty title="Nutrición" />,
});
