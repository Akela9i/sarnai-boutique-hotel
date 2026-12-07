import { REVIEWS } from "@/lib/hotelContent";

export default function ReviewsSection() {
  return (
    <section className="border-t border-border/60 bg-secondary/30 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[10px] uppercase tracking-[0.34em] text-primary">05 — Зочдын үг</p>
        <div className="mt-12 grid gap-px overflow-hidden border border-border/60 bg-border/60 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote key={review.name} className="bg-background px-7 py-10">
              <p className="font-display text-4xl leading-none text-primary/70">“</p>
              <p className="mt-4 font-display text-xl leading-snug text-foreground/90">
                {review.quote}
              </p>
              <footer className="mt-8 border-t border-border/60 pt-5">
                <p className="text-sm text-foreground">{review.name}</p>
                <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                  {review.city}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}