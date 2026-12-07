import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import RoomCard from "@/components/hotel/RoomCard";

export default function RoomsPreview({ rooms }) {
  return (
    <section id="rooms" className="border-t border-border/60 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[10px] uppercase tracking-[0.34em] text-primary">01 — Өрөөнүүд</p>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <h2 className="max-w-xl font-display text-4xl font-light leading-[1.1] sm:text-5xl">
            Дөрвөн төрлийн өрөө, нэг л мэдрэмж
          </h2>
          <Link
            to="/rooms"
            className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Бүх өрөө харах
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {rooms.map((room, index) => (
            <RoomCard key={room.id || room.slug} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}