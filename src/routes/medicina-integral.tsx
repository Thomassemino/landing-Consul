import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/specialty-page";
import { buildPageHead, buildSpecialtyGraph } from "@/lib/seo";
import img from "@/assets/medicina-general.jpg";

const TITLE = "Medicina integral en Tolosa, La Plata | Mas Consultorios";
const DESCRIPTION =
  "Consultorio de medicina integral en Tolosa, La Plata, para controles, consultas y acompañamiento clínico cercano. Reservá tu turno online o por WhatsApp.";

export const Route = createFileRoute("/medicina-integral")({
  head: () =>
    buildPageHead({
      path: "/medicina-integral",
      title: TITLE,
      description: DESCRIPTION,
      ogImage: img,
      ogImageAlt: "Consultorio de Medicina integral en Mas Consultorios, Tolosa, La Plata",
      jsonLd: buildSpecialtyGraph({
        path: "/medicina-integral",
        name: "Medicina integral",
        title: TITLE,
        description: DESCRIPTION,
        medicalSpecialty: "PrimaryCare",
      }),
    }),
  component: () => (
    <SpecialtyPage
      data={{
        eyebrow: "Especialidad",
        title: "Medicina integral",
        lede: "Un consultorio para tus controles, consultas y dudas cotidianas. Pensamos la atención como un acompañamiento.",
        image: img,
        experience: [
          "Una conversación abierta donde se escucha más de lo que se receta.",
          "Una revisión clínica con tiempo, sin perder de vista a la persona.",
          "Una orientación clara: qué hacer, cuándo volver y a quién derivarte si hace falta.",
        ],
        preparation: [
          "Traé estudios o análisis recientes si los tenés.",
          "Anotá tus medicamentos habituales y dosis.",
          "Si querés, vení acompañado.",
        ],
      }}
    />
  ),
});
