export const CONTACT = {
  brandName: "Mas Consultorios",
  alternateName: ["Más Consultorios", "masconsultorios"] as const,
  email: "masconsultorios@gmail.com",
  phoneDisplay: "221 400-2720",
  phoneE164: "+54-221-400-2720",
  phoneTel: "tel:+542214002720",
  whatsappNumber: "5492214002720",
  whatsappUrl:
    "https://wa.me/5492214002720?text=" +
    encodeURIComponent("Hola! Quisiera reservar un turno en Mas Consultorios."),
  addressDisplay: "Calle 17 343, Tolosa, La Plata",
  addressFull: "C. 17 343, B1902CWM Tolosa, Provincia de Buenos Aires",
  address: {
    streetAddress: "Calle 17 343",
    addressLocality: "Tolosa, La Plata",
    addressRegion: "Buenos Aires",
    postalCode: "B1902CWM",
    addressCountry: "AR",
  },
  areaServed: ["Tolosa", "La Plata", "Provincia de Buenos Aires"] as const,
  geo: {
    latitude: -34.9067831,
    longitude: -57.9831059,
  },
  instagramUrl: "https://www.instagram.com/masconsultorios/",
  instagramHandle: "@masconsultorios",
  sameAs: [
    "https://www.instagram.com/masconsultorios/",
    "https://www.google.com/maps/place/Mas+Consultorios/@-34.9067831,-57.9831059,17z/data=!3m1!4b1!4m6!3m5!1s0x95a2e748cf42eb9d:0xb0c2c026f082f45b!8m2!3d-34.9067831!4d-57.9831059!16s%2Fg%2F11_210p855",
  ] as readonly string[],
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(
      "Mas Consultorios, C. 17 343, B1902CWM Tolosa, Provincia de Buenos Aires",
    ) +
    "&ll=-34.9067831,-57.9831059&z=17&ie=UTF8&iwloc=B&output=embed",
  mapsShareUrl:
    "https://www.google.com/maps/place/Mas+Consultorios/@-34.9067831,-57.9831059,17z/data=!3m1!4b1!4m6!3m5!1s0x95a2e748cf42eb9d:0xb0c2c026f082f45b!8m2!3d-34.9067831!4d-57.9831059!16s%2Fg%2F11_210p855?hl=es-419",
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
    "Hola! Quiero solicitar un turno en Mas Consultorios.",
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
