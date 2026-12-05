import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyPage } from "@/components/specialty-page";
import img from "@/assets/odontologia.jpg";

export const Route = createFileRoute("/odontologia")({
  head: () => ({
    meta: [
      { title: "Odontología — +consultorios" },
      {
        name: "description",
        content:
          "Consultorios odontológicos diseñados para una atención precisa, cuidada y sin apuros.",
      },
      { property: "og:title", content: "Odontología — +consultorios" },
      { property: "og:image", content: img },
    ],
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
