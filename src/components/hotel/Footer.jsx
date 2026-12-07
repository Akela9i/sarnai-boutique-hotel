import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";
import { HOTEL } from "@/lib/hotelContent";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl tracking-[0.18em]">
              {HOTEL.name.toUpperCase()}
            </p>
            <p className="mt-2 text-[9px] uppercase tracking-[0.42em] text-muted-foreground">
              Boutique Hotel
            </p>
            <p className="mt-6 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
              {HOTEL.tagline}. 24 өрөө, нэг л мэдрэмж.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Хаяг</p>
            <div className="mt-5 space-y-3 text-sm text-muted-foreground">
              <p className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                {HOTEL.address}
              </p>
              <a
                href={HOTEL.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block border-b border-border pb-0.5 text-xs uppercase tracking-[0.16em] transition-colors hover:border-primary hover:text-foreground"
              >
                Газрын зураг дээр харах
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Холбоо</p>
            <div className="mt-5 space-y-3 text-sm text-muted-foreground">
              <a
                href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
                className="flex gap-2.5 transition-colors hover:text-foreground"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                {HOTEL.phone}
              </a>
              <a
                href={`mailto:${HOTEL.email}`}
                className="flex gap-2.5 transition-colors hover:text-foreground"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary/80" />
                {HOTEL.email}
              </a>
              <p className="text-xs leading-relaxed text-muted-foreground/80">{HOTEL.hours}</p>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary">Цэс</p>
            <div className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">
              <Link to="/rooms" className="transition-colors hover:text-foreground">
                Өрөөнүүд
              </Link>
              <Link to="/reservations" className="transition-colors hover:text-foreground">
                Захиалга шалгах
              </Link>
              <Link to="/" hash="about" className="transition-colors hover:text-foreground">
                Буудлын тухай
              </Link>
              <Link to="/" hash="contact" className="transition-colors hover:text-foreground">
                Холбоо барих
              </Link>
            </div>
            <div className="mt-6 flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border/60 pt-6 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {HOTEL.fullName}</span>
          <span>Улаанбаатар · Монгол</span>
        </div>
      </div>
    </footer>
  );
}