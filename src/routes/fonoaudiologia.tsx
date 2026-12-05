import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/specialty-page";
import { buildPageHead, buildSpecialtyGraph } from "@/lib/seo";
import img from "@/assets/fonoaudiologia.jpg";

const TITLE = "Fonoaudiología en Tolosa, La Plata | Mas Consultorios";
const DESCRIPTION =
  "Atención fonoaudiológica en Tolosa, La Plata, dedicada a tu voz, audición y deglución. Seguimiento personalizado para niños y adultos. Reservá tu turno.";

export const Route = createFileRoute("/fonoaudiologia")({
  head: () =>
    buildPageHead({
      path: "/fonoaudiologia",
      title: TITLE,
      description: DESCRIPTION,
      ogImage: img,
      ogImageAlt: "Consultorio de Fonoaudiología en Mas Consultorios, Tolosa, La Plata",
      jsonLd: buildSpecialtyGraph({
        path: "/fonoaudiologia",
        name: "Fonoaudiología",
        title: TITLE,
        description: DESCRIPTION,
        medicalSpecialty: "SpeechPathology",
      }),
    }),
  component: () => (
    <SpecialtyPage
      data={{
        eyebrow: "Especialidad",
        title: "Fonoaudiología",
        lede: "Un espacio dedicado a tu voz, tu audición y tu deglución. Trabajamos a tu ritmo, sin presiones, con un seguimiento personalizado para cada etapa del proceso.",
        image: img,
        experience: [
          "Una entrevista inicial donde nos contás cómo te sentís y qué te trajo hasta acá.",
          "Una evaluación tranquila con herramientas adecuadas para tu edad y necesidad.",
          "Un plan acordado, con sesiones que se adaptan a tu vida y a tu progreso.",
        ],
        preparation: [
          "Si tenés estudios audiológicos previos, traélos.",
          "Si vienen niños, podés acompañarlos sin problema.",
          "Anotá las preguntas que tengas, las respondemos todas.",
        ],
      }}
    />
  ),
});
