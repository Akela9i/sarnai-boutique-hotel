import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/hotelContent";

export default function ReserveBand() {
  return (
    <section className="relative overflow-hidden border-t border-border/60">
      <Image
        src={IMAGES.rooftop}
        alt="Дээврийн террас"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/80" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col items-start gap-8 px-6 py-24 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.34em] text-primary">Захиалга</p>
          <h2 className="mt-5 max-w-xl font-display text-4xl font-light leading-[1.1] sm:text-5xl">
            Өнөөдөр шөнөө талбайн гэрэл доор өнгөрүүлээрэй
          </h2>
        </div>
        <Link
          to="/rooms"
          className="inline-flex items-center gap-3 border border-primary px-8 py-4 text-[11px] uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Өрөө сонгох
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}