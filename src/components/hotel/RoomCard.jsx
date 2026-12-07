import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Maximize, Users } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatPrice } from "@/lib/format";

export default function RoomCard({ room, index, unavailable = false }) {
  return (
    <Link to="/rooms/$slug" params={{ slug: room.slug }} className="group block">
      <div className="relative overflow-hidden border border-border/70">
        <div className="aspect-[4/3] w-full overflow-hidden">
          <Image
            src={room.image}
            alt={room.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/25 to-transparent" />
        <span className="absolute left-5 top-5 bg-background/85 px-2.5 py-1 text-[11px] uppercase tracking-[0.3em] text-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-background/70 bg-background/85 text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
          <ArrowUpRight className="h-4 w-4" />
        </span>
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
          <h3 className="font-display text-2xl leading-none">{room.name}</h3>
          <p className="whitespace-nowrap text-right">
            <span className="text-sm text-foreground">{formatPrice(room.price_per_night)}</span>
            <span className="block text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              нэг шөнө
            </span>
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{room.short_description}</p>
      <div className="mt-4 flex items-center gap-6 text-[10px] uppercase tracking-[0.18em] text-muted-foreground/80">
        <span className="flex items-center gap-2">
          <Maximize className="h-3.5 w-3.5" />
          {room.size_sqm} м²
        </span>
        <span className="flex items-center gap-2">
          <Users className="h-3.5 w-3.5" />
          {room.capacity} зочин
        </span>
      </div>
      {unavailable && (
        <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-destructive">
          Сонгосон өдрүүдэд боломжгүй
        </p>
      )}
    </Link>
  );
}