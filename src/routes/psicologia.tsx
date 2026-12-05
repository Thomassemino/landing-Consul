import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonSpecialty } from "@/components/coming-soon-specialty";

export const Route = createFileRoute("/psicologia")({
  head: () => ({
    meta: [
      { title: "Psicología — +consultorios" },
      {
        name: "description",
        content:
          "Próximamente en +consultorios: espacio de atención en psicología.",
      },
      { property: "og:title", content: "Psicología — +consultorios" },
    ],
  }),
  component: () => <ComingSoonSpecialty title="Psicología" />,
});
