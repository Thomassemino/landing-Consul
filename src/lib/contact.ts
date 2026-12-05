export const CONTACT = {
  brandName: "+consultorios",
  alternateName: "Más Consultorios",
  email: "masconsultorios@gmail.com",
  phoneDisplay: "221 400-2720",
  phoneE164: "+54-221-400-2720",
  phoneTel: "tel:+542214002720",
  whatsappNumber: "5492214002720",
  whatsappUrl:
    "https://wa.me/5492214002720?text=" +
    encodeURIComponent("Hola! Quisiera reservar un turno en +consultorios."),
  addressDisplay: "Calle 17 343, Tolosa, La Plata",
  addressFull: "FAG, C. 17 343, B1906 Tolosa, Provincia de Buenos Aires",
  address: {
    streetAddress: "Calle 17 343",
    addressLocality: "Tolosa, La Plata",
    addressRegion: "Buenos Aires",
    postalCode: "B1906FAG",
    addressCountry: "AR",
  },
  areaServed: ["Tolosa", "La Plata", "Provincia de Buenos Aires"] as const,
  // Populate exact @lat,lng from Google Business Profile once verified; do NOT use approximate coordinates.
  geo: null as { latitude: number; longitude: number } | null,
  sameAs: [] as readonly string[],
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent("C. 17 343, B1906 Tolosa, Provincia de Buenos Aires") +
    "&t=&z=16&ie=UTF8&iwloc=&output=embed",
  mapsShareUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("C. 17 343, B1906 Tolosa, Provincia de Buenos Aires"),
} as const;

export function buildBookingWhatsappUrl({
  specialty,
  name,
  phone,
  coverage,
  notes,
}: {
  specialty: string;
  name: string;
  phone: string;
  coverage?: string;
  notes?: string;
}): string {
  const lines = [
    "Hola! Quiero solicitar un turno en +consultorios.",
    `• Especialidad: ${specialty}`,
    `• Nombre y apellido: ${name.trim()}`,
    `• Teléfono: ${phone.trim()}`,
  ];
  if (coverage?.trim()) {
    lines.push(`• Cobertura: ${coverage.trim()}`);
  }
  if (notes?.trim()) {
    lines.push(`• Comentario / horario preferido: ${notes.trim()}`);
  }
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}
