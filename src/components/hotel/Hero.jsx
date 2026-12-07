import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/hotelContent";
import BookingWidget from "@/components/hotel/BookingWidget";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative flex flex-col justify-center px-6 pb-16 pt-16 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-28">
          <p className="text-[10px] uppercase tracking-[0.34em] text-primary">
            Улаанбаатар · Сүхбаатарын талбай
          </p>
          <h1 className="mt-7 max-w-[15ch] font-display text-5xl font-light leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[5.2rem]">
            Хотын зүрхэнд орших нам гүм орогнол
          </h1>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            24 өрөө. Гантиг, хүрэл, дулаан гэрэл. Сүхбаатарын талбайгаас таван
            минутын алхалт.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.22em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Өрөө үзэх
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/reservations"
              className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground underline decoration-border underline-offset-8 transition-colors hover:text-foreground"
            >
              Захиалга шалгах
            </Link>
          </div>

          <div className="mt-14 flex items-center gap-8 border-t border-border/60 pt-6">
            <div>
              <p className="font-display text-3xl">24</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                өрөө
              </p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-display text-3xl">5</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                минут талбай хүртэл
              </p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-display text-3xl">24/7</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                ресепшн
              </p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[420px] lg:min-h-[680px]">
          <Image
            src={IMAGES.lobby}
            alt="Сарнай бутик отелийн лобби"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-foreground/5 to-transparent" />
          <div className="absolute bottom-8 left-8 hidden border-l border-primary-foreground/40 pl-4 lg:block">
            <p className="text-[9px] uppercase tracking-[0.24em] text-primary-foreground/80">Лобби</p>
            <p className="mt-1 font-display text-lg italic text-primary-foreground">18:40, өвөл</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-6 max-w-[1240px] px-6 sm:-mt-10">
        <BookingWidget />
      </div>
    </section>
  );
}