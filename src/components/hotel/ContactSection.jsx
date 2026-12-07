import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { HOTEL, NEIGHBOURS } from "@/lib/hotelContent";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-border/60 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-[10px] uppercase tracking-[0.34em] text-primary">06 — Холбоо барих</p>
          <h2 className="mt-6 max-w-md font-display text-4xl font-light leading-[1.12] sm:text-5xl">
            Бид таныг хүлээж байна
          </h2>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">Хаяг</p>
                <p className="mt-1.5 text-sm leading-relaxed">{HOTEL.address}</p>
                <a
                  href={HOTEL.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block border-b border-border pb-0.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  Газрын зураг дээр
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  Утас
                </p>
                <a
                  href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
                  className="mt-1.5 block text-sm transition-colors hover:text-primary"
                >
                  {HOTEL.phone}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  И-мэйл
                </p>
                <a
                  href={`mailto:${HOTEL.email}`}
                  className="mt-1.5 block text-sm transition-colors hover:text-primary"
                >
                  {HOTEL.email}
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  Цагийн хуваарь
                </p>
                <p className="mt-1.5 text-sm leading-relaxed">{HOTEL.hours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-border/60 bg-card/40 p-8 sm:p-10">
          <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Таны хөршүүд</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Бид зөвхөн таван газрыг санал болгодог. Бүгд алхах зайд.
          </p>
          <ul className="mt-8 divide-y divide-border/60">
            {NEIGHBOURS.map((place) => (
              <li key={place.name} className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <p className="text-sm text-foreground">{place.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{place.note}</p>
                </div>
                <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.2em] text-primary">
                  {place.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}