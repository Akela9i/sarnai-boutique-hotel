import { Image } from "@/components/ui/image";
import { GALLERY } from "@/lib/hotelContent";

export default function GallerySection() {
  return (
    <section className="border-t border-border/60 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.34em] text-primary">04 — Харагдац</p>
            <h2 className="mt-6 font-display text-4xl font-light leading-[1.12] sm:text-5xl">
              Гэрэл, гадаргуу, чимээгүй байдал
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {GALLERY.map((item, index) => (
            <figure
              key={item.caption}
              className={`group relative overflow-hidden ${
                index === 0 ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div className={index === 0 ? "aspect-square w-full" : "aspect-square w-full"}>
                <Image
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent px-4 pb-3 pt-8 text-[9px] uppercase tracking-[0.2em] text-foreground">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}