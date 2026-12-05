import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { buildBookingWhatsappUrl } from "@/lib/contact";

const ACTIVE_SPECIALTIES = [
  "Odontología",
  "Fonoaudiología",
  "Medicina integral",
] as const;

interface BookingContextValue {
  openBooking: (defaultSpecialty?: string) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return ctx;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [specialty, setSpecialty] = useState<string>(ACTIVE_SPECIALTIES[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [coverage, setCoverage] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const openBooking = useCallback((defaultSpecialty?: string) => {
    const matched = ACTIVE_SPECIALTIES.find(
      (s) => s.toLowerCase() === defaultSpecialty?.trim().toLowerCase(),
    );
    setSpecialty(matched ?? ACTIVE_SPECIALTIES[0]);
    setSubmittedUrl(null);
    setOpen(true);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const url = buildBookingWhatsappUrl({
      specialty,
      name,
      phone,
      coverage,
      notes,
    });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const resetForAnother = () => {
    setSubmittedUrl(null);
    setName("");
    setPhone("");
    setCoverage("");
    setNotes("");
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-w-lg rounded-[1.75rem] border-border bg-card p-6 sm:p-8">
          <DialogHeader className="text-left">
            <p className="eyebrow">Turnos</p>
            <DialogTitle className="mt-2 font-display text-3xl font-normal text-primary">
              Reservá tu turno
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              Completá tus datos y te redirigimos a WhatsApp con el mensaje listo para coordinar el horario.
            </DialogDescription>
          </DialogHeader>

          {submittedUrl ? (
            <div className="mt-4 space-y-5 rounded-2xl border border-border bg-background p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-medium text-primary">
                    Tu solicitud quedó preparada
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Si no se abrió WhatsApp automáticamente, podés continuar desde el botón de abajo.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-secondary/85"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Abrir en WhatsApp
                </a>
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="inline-flex items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-muted"
                >
                  Nueva consulta
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                className="w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
              >
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-primary">
                  Especialidad
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {ACTIVE_SPECIALTIES.map((item) => {
                    const selected = specialty === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setSpecialty(item)}
                        aria-pressed={selected}
                        className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all ${
                          selected
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-input bg-background text-primary hover:border-secondary"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="booking-name" className="block text-sm font-medium text-primary">
                    Nombre y apellido *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="booking-phone" className="block text-sm font-medium text-primary">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="221 ..."
                    className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-coverage" className="block text-sm font-medium text-primary">
                  Obra social / prepaga o particular
                </label>
                <input
                  id="booking-coverage"
                  type="text"
                  value={coverage}
                  onChange={(e) => setCoverage(e.target.value)}
                  placeholder="Ej: IOMA, OSDE, Particular"
                  className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="booking-notes" className="block text-sm font-medium text-primary">
                  Preferencia horaria o consulta
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Turno por la tarde, primera consulta..."
                  className="w-full resize-none rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-primary placeholder:text-muted-foreground/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Solicitar turno por WhatsApp
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}
