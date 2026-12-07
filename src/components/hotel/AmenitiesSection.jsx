import { Coffee, Wifi, Wine, Bell, Car, Dumbbell } from "lucide-react";
import { AMENITIES } from "@/lib/hotelContent";

const ICONS = { Coffee, Wifi, Wine, Bell, Car, Dumbbell };

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="border-t border-border/60 bg-secondary/30 px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-primary">
              03 — Үйлчилгээ
            </p>
            <h2 className="mt-6 max-w-lg font-display text-4xl font-light leading-[1.12] sm:text-5xl">
              Хэт их зүйлгүй, дутуу зүйлгүй
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Бүх үйлчилгээ таны захиалгад багтсан. Зочин бүрд хувийн хариуцлагатай
            ажилтан хариуцаж, нэмэлт хүсэлтийг ресепшнээс асууна.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item) => {
            const Icon = ICONS[item.icon] || Coffee;
            return (
              <div key={item.title} className="bg-background px-7 py-9">
                <Icon className="h-5 w-5 text-primary" strokeWidth={1.4} />
                <h3 className="mt-6 font-display text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}