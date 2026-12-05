import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonSpecialty } from "@/components/coming-soon-specialty";
import { buildPageHead, buildSpecialtyGraph } from "@/lib/seo";

const TITLE = "Psicología en Tolosa | Próximamente — Mas Consultorios";
const DESCRIPTION =
  "Próximamente atención en psicología en Mas Consultorios, Calle 17 343, Tolosa, La Plata. Consultanos por WhatsApp para conocer disponibilidad y novedades.";

export const Route = createFileRoute("/psicologia")({
  head: () =>
    buildPageHead({
      path: "/psicologia",
      title: TITLE,
      description: DESCRIPTION,
      ogImageAlt: "Psicología en Mas Consultorios, Tolosa, La Plata",
      jsonLd: buildSpecialtyGraph({
        path: "/psicologia",
        name: "Psicología",
        title: TITLE,
        description: DESCRIPTION,
        medicalSpecialty: "Psychiatric",
        comingSoon: true,
      }),
    }),
  component: () => <ComingSoonSpecialty title="Psicología" />,
});
