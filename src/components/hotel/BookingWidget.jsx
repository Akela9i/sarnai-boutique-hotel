import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { nightsBetween } from "@/lib/format";

const labelClass = "block text-[10px] uppercase tracking-[0.22em] text-muted-foreground";
const fieldClass =
  "mt-2 w-full border-b border-border bg-transparent pb-2 text-sm text-foreground outline-none transition-colors focus:border-primary [color-scheme:light]";

export default function BookingWidget({ className = "", initial = {} }) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState(initial.checkIn || "");
  const [checkOut, setCheckOut] = useState(initial.checkOut || "");
  const [guests, setGuests] = useState(initial.guests || "2");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!checkIn || !checkOut) {
      setError("Орох болон гарах огноогоо сонгоно уу.");
      return;
    }
    if (nightsBetween(checkIn, checkOut) < 1) {
      setError("Гарах огноо орох огнооноос хойш байх ёстой.");
      return;
    }
    setError("");
    navigate({ to: "/rooms", search: { checkIn, checkOut, guests } });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`border border-border bg-card/95 px-6 py-6 shadow-2xl backdrop-blur sm:px-8 ${className}`}
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr_auto] lg:items-end lg:gap-7">
        <div>
          <label className={labelClass} htmlFor="checkIn">
            Орох өдөр
          </label>
          <input
            id="checkIn"
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="checkOut">
            Гарах өдөр
          </label>
          <input
            id="checkOut"
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="guests">
            Зочдын тоо
          </label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={`${fieldClass} cursor-pointer`}
          >
            <option value="1">1 зочин</option>
            <option value="2">2 зочин</option>
            <option value="3">3 зочин</option>
            <option value="4">4 зочин</option>
          </select>
        </div>
        <Button
          type="submit"
          className="h-12 w-full rounded-none px-8 text-[11px] uppercase tracking-[0.2em] lg:w-auto"
        >
          Боломж шалгах
        </Button>
      </div>
      {error && <p className="mt-4 text-xs text-destructive">{error}</p>}
    </form>
  );
}