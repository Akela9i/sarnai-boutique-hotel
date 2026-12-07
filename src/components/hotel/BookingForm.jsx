import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { createBooking } from "@/lib/server-fns";
import { formatPrice, nightsBetween } from "@/lib/format";
import { useAuth } from "@/lib/AuthContext";
import { isBase44Configured } from "@/lib/app-params";

const labelClass = "block text-[9px] uppercase tracking-[0.22em] text-muted-foreground";
const fieldClass =
  "mt-2 w-full border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/50 focus:border-primary [color-scheme:light]";

export default function BookingForm({ room, initial = {} }) {
  const navigate = useNavigate();
  const submitBooking = useServerFn(createBooking);
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [authReady, setAuthReady] = useState(false);
  const maxGuests = Math.max(1, Math.min(Math.floor(Number(room.capacity) || 2), 6));
  const initialGuests = Math.min(maxGuests, Math.max(1, Number(initial.guests) || 2));

  const [checkIn, setCheckIn] = useState(initial.checkIn || "");
  const [checkOut, setCheckOut] = useState(initial.checkOut || "");
  const [guests, setGuests] = useState(String(initialGuests));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const stay = nightsBetween(checkIn, checkOut);
  const estimate = stay * Number(room.price_per_night || 0);

  useEffect(() => {
    setAuthReady(true);
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!isAuthenticated) {
      navigateToLogin();
      return;
    }
    if (!checkIn || !checkOut || stay < 1) {
      setError("Орох, гарах огноогоо зөв сонгоно уу.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Нэрээ бүтэн бичнэ үү.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("И-мэйл хаягаа зөв бичнэ үү.");
      return;
    }
    if (phone.trim().length < 4) {
      setError("Утасны дугаараа бичнэ үү.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      const booking = await submitBooking({
        data: {
          room_id: room.id,
          guest_name: name.trim(),
          guest_email: email.trim(),
          guest_phone: phone.trim(),
          check_in: checkIn,
          check_out: checkOut,
          guests: Number(guests),
          note: note.trim(),
        },
      });
      navigate({ to: "/booking/$code", params: { code: booking.booking_code } });
    } catch (err) {
      setError(err?.message || "Захиалга хадгалагдсангүй. Дахин оролдоно уу.");
      setBusy(false);
    }
  }

  if (!isBase44Configured) {
    return (
      <div className="border border-border/70 bg-card/50 p-7 text-sm leading-relaxed text-muted-foreground">
        Орон нутгийн үзүүлэн горимд захиалга хийх боломжгүй. Захиалгыг идэвхжүүлэхийн тулд Base44 app-аа холбоно уу.
      </div>
    );
  }

  if (!authReady || isLoadingAuth) {
    return <div className="border border-border/70 bg-card/50 p-7 text-sm text-muted-foreground">Бүртгэлийг шалгаж байна…</div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="border border-border/70 bg-card/50 p-7">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Захиалга үүсгэж, мэдээллээ харахын тулд бүртгэлээрээ нэвтэрнэ үү.
        </p>
        <Button type="button" onClick={navigateToLogin} className="mt-6 h-12 w-full rounded-none text-[11px] uppercase tracking-[0.2em]">
          Нэвтэрч захиалах
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-border/70 bg-card/50 p-7">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-2xl">{room.name}</p>
        <p className="text-sm text-foreground">
          {formatPrice(room.price_per_night)}
          <span className="block text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
            нэг шөнө
          </span>
        </p>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-5">
        <div>
          <label className={labelClass} htmlFor="bf-checkin">
            Орох
          </label>
          <input
            id="bf-checkin"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="bf-checkout">
            Гарах
          </label>
          <input
            id="bf-checkout"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="col-span-2">
          <label className={labelClass} htmlFor="bf-guests">
            Зочдын тоо
          </label>
          <select
            id="bf-guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={`${fieldClass} cursor-pointer`}
          >
            {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>
                {n} зочин
              </option>
            ))}
          </select>
        </div>
        <div className="col-span-2">
          <label className={labelClass} htmlFor="bf-name">
            Нэр
          </label>
          <input
            id="bf-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Овог, нэр"
            className={fieldClass}
          />
        </div>
        <div className="col-span-2">
          <label className={labelClass} htmlFor="bf-email">
            И-мэйл
          </label>
          <input
            id="bf-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={fieldClass}
          />
        </div>
        <div className="col-span-2">
          <label className={labelClass} htmlFor="bf-phone">
            Утас
          </label>
          <input
            id="bf-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+976 9911 2233"
            className={fieldClass}
          />
        </div>
        <div className="col-span-2">
          <label className={labelClass} htmlFor="bf-note">
            Тэмдэглэл (заавал бус)
          </label>
          <input
            id="bf-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Хожуу ирэх, хүүхдийн ор гэх мэт"
            className={fieldClass}
          />
        </div>
      </div>

      {stay > 0 && (
        <div className="mt-6 flex items-baseline justify-between border-t border-border/60 pt-4 text-sm">
          <span className="text-muted-foreground">
            {stay} шөнө × {formatPrice(room.price_per_night)}
          </span>
          <span className="text-foreground">{formatPrice(estimate)}</span>
        </div>
      )}

      {error && <p className="mt-4 text-xs leading-relaxed text-destructive">{error}</p>}

      <Button
        type="submit"
        disabled={busy}
        className="mt-6 h-12 w-full rounded-none text-[11px] uppercase tracking-[0.2em]"
      >
        {busy ? "Илгээж байна…" : "Захиалга баталгаажуулах"}
      </Button>
      <p className="mt-4 text-[10px] leading-relaxed text-muted-foreground/80">
        Захиалга үүсгэхийн тулд нэвтэрсэн байх шаардлагатай. Хүсэлтийг ресепшн
        шалгаж баталгаажуулна; төлбөрийг ресепшн дээр хийнэ.
      </p>
    </form>
  );
}