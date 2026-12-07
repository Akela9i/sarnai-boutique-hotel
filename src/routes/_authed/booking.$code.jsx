import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight } from "lucide-react";
import { getBookingByCode } from "@/lib/server-fns";
import { formatDateMn, formatPrice } from "@/lib/format";

const STATUS = {
  pending: { label: "Хүлээгдэж буй", note: "Ресепшн удахгүй баталгаажуулна." },
  confirmed: { label: "Баталгаажсан", note: "Захиалга баталгаажсан. Тантай уулзахаар хүлээж байна." },
  cancelled: { label: "Цуцлагдсан", note: "Энэ захиалга цуцлагдсан байна." },
};

export const Route = createFileRoute("/_authed/booking/$code")({
  loader: ({ params }) => getBookingByCode({ data: { code: params.code } }),
  head: () => ({
    meta: [
      { title: "Захиалгын мэдээлэл — Сарнай Бутик Отель" },
      { name: "description", content: "Захиалгын кодоор захиалгынхаа мэдээллийг харна уу." },
    ],
  }),
  component: BookingPage,
});

function BookingPage() {
  const booking = Route.useLoaderData();

  if (!booking) {
    return (
      <div className="mx-auto max-w-[720px] px-6 py-28 text-center">
        <p className="text-[10px] uppercase tracking-[0.34em] text-primary">Захиалга</p>
        <h1 className="mt-6 font-display text-4xl font-light">Ийм кодтой захиалга олдсонгүй</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Кодоо шалгаад дахин оролдоно уу. Код нь 12 тэмдэгтээс бүрдэнэ.
        </p>
        <Link
          to="/reservations"
          className="mt-8 inline-block border border-primary px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Дахин шалгах
        </Link>
      </div>
    );
  }

  const status = STATUS[booking.status] || STATUS.pending;

  return (
    <div className="mx-auto max-w-[900px] px-6 py-16 lg:py-24">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/60 text-primary">
          <Check className="h-4 w-4" />
        </span>
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">{status.label}</p>
      </div>

      <h1 className="mt-6 font-display text-4xl font-light leading-[1.1] sm:text-5xl">
        {booking.guest_name}, захиалга бүртгэгдлээ
      </h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">{status.note}</p>

      <div className="mt-10 border border-border/70 bg-card/50 p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border/60 pb-6">
          <div>
            <p className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
              Захиалгын код
            </p>
            <p className="mt-2 font-display text-3xl tracking-[0.16em]">{booking.booking_code}</p>
          </div>
          <p className="text-right">
            <span className="block text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
              Нийт
            </span>
            <span className="mt-2 block font-display text-2xl">
              {formatPrice(booking.total_price)}
            </span>
          </p>
        </div>

        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <Row label="Өрөө" value={booking.room_name} />
          <Row label="Зочдын тоо" value={`${booking.guests} зочин`} />
          <Row label="Орох" value={`${formatDateMn(booking.check_in)} · 14:00`} />
          <Row label="Гарах" value={`${formatDateMn(booking.check_out)} · 12:00`} />
          <Row label="Шөнийн тоо" value={`${booking.nights} шөнө`} />
          <Row label="Төлбөр" value="Ресепшн дээр" />
        </dl>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          Өөр өрөө үзэх
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/reservations"
          className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground underline decoration-border underline-offset-8 transition-colors hover:text-foreground"
        >
          Захиалга шалгах
        </Link>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <dt className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground">{label}</dt>
      <dd className="mt-1.5 text-sm text-foreground">{value}</dd>
    </div>
  );
}