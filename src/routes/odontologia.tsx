import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/specialty-page";
import { buildPageHead, buildSpecialtyGraph } from "@/lib/seo";
import img from "@/assets/odontologia.jpg";

const TITLE = "Consultorios de Odontología en Tolosa | Mas Consultorios";
const DESCRIPTION =
  "Atención odontológica en Tolosa, La Plata, con equipamiento moderno, materiales de calidad y profesionales capacitados. Reservá tu turno por WhatsApp.";

export const Route = createFileRoute("/odontologia")({
  head: () =>
    buildPageHead({
      path: "/odontologia",
      title: TITLE,
      description: DESCRIPTION,
      ogImage: img,
      ogImageAlt: "Consultorio de Odontología en Mas Consultorios, Tolosa, La Plata",
      jsonLd: buildSpecialtyGraph({
        path: "/odontologia",
        name: "Odontología",
        title: TITLE,
        description: DESCRIPTION,
        medicalSpecialty: "Dentistry",
      }),
    }),
  component: () => (
    <SpecialtyPage
      data={{
        eyebrow: "Especialidad",
        title: "Odontología",
        lede: "Te recibimos en consultorios pensados para que la visita al odontólogo deje de sentirse incómoda. Equipamiento moderno, materiales de calidad y profesionales capacitados.",
        image: img,
        experience: [
          "Una primera consulta donde escuchamos lo que te preocupa.",
          "Un diagnóstico claro, con explicaciones en palabras simples.",
          "Un plan de tratamiento consensuado, priorizando tus necesidades.",
        ],
        preparation: [
          "Si tomás medicación habitual, contános cuál.",
          "Llegá unos minutos antes para acomodarte.",
          "Si tenés estudios previos, traélos en mano o por mail.",
        ],
      }}
    />
  ),
});
