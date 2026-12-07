import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { isBase44Configured } from "@/lib/app-params";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [
      { title: "Захиалга шалгах — Сарнай Бутик Отель" },
      { name: "description", content: "Захиалгын кодоор захиалгынхаа төлөвийг шалгана уу." },
    ],
  }),
  component: ReservationsPage,
});

function ReservationsPage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const value = code.trim().toUpperCase();
    if (value.length !== 12) {
      setError("12 тэмдэгттэй захиалгын кодоо бүрэн бичнэ үү.");
      return;
    }
    setError("");
    if (isBase44Configured) navigate({ to: "/booking/$code", params: { code: value } });
  }

  return (
    <div className="mx-auto max-w-[720px] px-6 py-20 lg:py-28">
      <p className="text-[10px] uppercase tracking-[0.34em] text-primary">Захиалга</p>
      <h1 className="mt-6 font-display text-4xl font-light leading-[1.1] sm:text-5xl">
        Захиалгаа шалгах
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        Захиалга хийх үед олгогдсон 12 тэмдэгт кодоо оруулна уу. Захиалгынхаа
        мэдээллийг харахын тулд ижил бүртгэлээрээ нэвтэрсэн байх шаардлагатай.
      </p>
      {!isBase44Configured && (
        <p className="mt-4 text-sm text-muted-foreground">
          Захиалга шалгахыг идэвхжүүлэхийн тулд Base44 app-аа холбоно уу.
        </p>
      )}

      <form onSubmit={handleSubmit} className="mt-10 border border-border/70 bg-card/50 p-8">
        <label
          htmlFor="booking-code"
          className="block text-[9px] uppercase tracking-[0.24em] text-muted-foreground"
        >
          Захиалгын код
        </label>
        <input
          id="booking-code"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          maxLength={12}
          disabled={!isBase44Configured}
          placeholder="Жишээ: K7M2QPR6W3AC"
          className="mt-3 w-full border-b border-border bg-transparent pb-3 font-display text-2xl tracking-[0.16em] text-foreground outline-none placeholder:font-body placeholder:text-sm placeholder:tracking-normal placeholder:text-muted-foreground/50 focus:border-primary"
        />
        {error && <p className="mt-4 text-xs text-destructive">{error}</p>}
        <Button
          type="submit"
          disabled={!isBase44Configured}
          className="mt-7 h-12 w-full rounded-none text-[11px] uppercase tracking-[0.2em]"
        >
          Хайх
        </Button>
      </form>
    </div>
  );
}