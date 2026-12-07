import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/hotelContent";

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-border/60 px-6 py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden">
            <Image
              src={IMAGES.detail}
              alt="Хүрэл бариул, буудлын хаалга"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden border border-border bg-background px-6 py-5 sm:block">
            <p className="font-display text-3xl leading-none">2019</p>
            <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
              оноос хойш
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-[10px] uppercase tracking-[0.34em] text-primary">02 — Буудлын тухай</p>
          <h2 className="mt-6 font-display text-4xl font-light leading-[1.12] sm:text-5xl">
            Хотын чимээг хаалганы цаана үлдээх газар
          </h2>
          <div className="mt-7 space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              Сарнай нь 1970-аад оны орон сууцны барилгыг шинэчлэн бүтээсэн жижиг
              буудал. Бид 24 өрөөгөө хэт чимэглэлгүй, зөвхөн хэрэгтэй зүйлээр
              тохижуулсан: өтгөн даавуу, дулаан гэрэл, чимээ тусгаарлалт.
            </p>
            <p>
              Лоббид өглөөний кофе үнэгүй. Орой дээврийн бар нээгдэж, хотын
              гэрэл доор нэг аяга дарс уух боломжтой. Талбай, театр, галерей бүгд
              алхах зайд. Аялал, ажлын уулзалт, хоёр хүний амралт, гэр бүлийн
              амралт — аль ч тохиолдолд өрөө тань таарах болно.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border/60 pt-8">
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Өрөө
              </dt>
              <dd className="mt-2 font-display text-2xl">24</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Давхар
              </dt>
              <dd className="mt-2 font-display text-2xl">4</dd>
            </div>
            <div>
              <dt className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Ажилтан
              </dt>
              <dd className="mt-2 font-display text-2xl">18</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}