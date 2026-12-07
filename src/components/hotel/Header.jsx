import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Phone } from "lucide-react";
import { HOTEL } from "@/lib/hotelContent";

const NAV = [
  { label: "Өрөөнүүд", to: "/rooms" },
  { label: "Буудлын тухай", to: "/", hash: "about" },
  { label: "Үйлчилгээ", to: "/", hash: "amenities" },
  { label: "Холбоо барих", to: "/", hash: "contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:px-10">
        <Link to="/" className="group flex flex-col leading-none">
          <span className="font-display text-2xl tracking-[0.18em] text-foreground">
            {HOTEL.name.toUpperCase()}
          </span>
          <span className="mt-1 text-[9px] uppercase tracking-[0.42em] text-muted-foreground">
            Boutique Hotel
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              hash={item.hash}
              className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <Phone className="h-3.5 w-3.5" />
            {HOTEL.phone}
          </a>
          <Link
            to="/rooms"
            className="border border-primary/70 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Захиалах
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Цэс"
          className="text-foreground lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border/60 bg-background px-6 pb-8 pt-4 lg:hidden">
          <div className="flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                hash={item.hash}
                onClick={() => setOpen(false)}
                className="text-xs uppercase tracking-[0.22em] text-muted-foreground"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${HOTEL.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-primary"
            >
              <Phone className="h-3.5 w-3.5" />
              {HOTEL.phone}
            </a>
            <Link
              to="/rooms"
              onClick={() => setOpen(false)}
              className="border border-primary/70 px-6 py-3 text-center text-[11px] uppercase tracking-[0.22em] text-primary"
            >
              Захиалах
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}