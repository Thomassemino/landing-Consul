import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonSpecialty } from "@/components/coming-soon-specialty";

export const Route = createFileRoute("/nutricion")({
  head: () => ({
    meta: [
      { title: "Nutrición — +consultorios" },
      {
        name: "description",
        content:
          "Próximamente en +consultorios: espacio de atención en nutrición.",
      },
      { property: "og:title", content: "Nutrición — +consultorios" },
    ],
  }),
  component: () => <ComingSoonSpecialty title="Nutrición" />,
});
