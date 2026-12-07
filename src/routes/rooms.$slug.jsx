import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Maximize, Users, BedDouble, Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { getRoomBySlug } from "@/lib/server-fns";
import BookingForm from "@/components/hotel/BookingForm";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/rooms/$slug")({
  loader: async ({ params }) => {
    const room = await getRoomBySlug({ data: { slug: params.slug } });
    if (!room) throw notFound();
    return room;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name || "Өрөө"} — Сарнай Бутик Отель` },
      { name: "description", content: loaderData?.short_description || "Сарнай бутик отелийн өрөө." },
    ],
  }),
  component: RoomPage,
});

function RoomPage() {
  const room = Route.useLoaderData();
  const gallery = room.images && room.images.length ? room.images : [room.image];

  return (
    <div className="px-6 pb-24 pt-12 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Бүх өрөө
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden border border-border/60">
              <Image
                src={gallery[0]}
                alt={room.name}
                className="h-full w-full object-cover"
                fittingType="fill"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-4 grid grid-cols-2 gap-4">
                {gallery.slice(1, 3).map((src, i) => (
                  <div key={src + i} className="aspect-[4/3] overflow-hidden border border-border/60">
                    <Image
                      src={src}
                      alt={`${room.name} ${i + 2}`}
                      className="h-full w-full object-cover"
                      fittingType="fill"
                    />
                  </div>
                ))}
              </div>
            )}

            <p className="mt-12 text-[10px] uppercase tracking-[0.34em] text-primary">Өрөө</p>
            <h1 className="mt-5 font-display text-4xl font-light leading-[1.08] sm:text-5xl">
              {room.name}
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              {room.short_description}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-px border border-border/60 bg-border/60 sm:grid-cols-4">
              <Stat icon={Maximize} label="Хэмжээ" value={`${room.size_sqm} м²`} />
              <Stat icon={Users} label="Багтаамж" value={`${room.capacity} зочин`} />
              <Stat icon={BedDouble} label="Ор" value={room.bed} />
              <Stat icon={Check} label="Үнэ" value={formatPrice(room.price_per_night)} />
            </div>

            {room.description && (
              <div className="mt-12 max-w-2xl space-y-4 text-sm leading-relaxed text-muted-foreground">
                {String(room.description)
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
              </div>
            )}

            {room.amenities && room.amenities.length > 0 && (
              <div className="mt-12">
                <p className="text-[10px] uppercase tracking-[0.28em] text-primary">
                  Өрөөнд багтсан
                </p>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {room.amenities.map((item) => (
                    <li
                      key={item}
                      className="border border-border/70 px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <BookingForm room={room} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="bg-background px-5 py-6">
      <Icon className="h-4 w-4 text-primary" strokeWidth={1.5} />
      <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className="mt-1.5 text-sm text-foreground">{value}</p>
    </div>
  );
}