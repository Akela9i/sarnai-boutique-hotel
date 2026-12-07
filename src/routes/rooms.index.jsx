import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { listRooms, searchRooms } from "@/lib/server-fns";
import BookingWidget from "@/components/hotel/BookingWidget";
import RoomCard from "@/components/hotel/RoomCard";
import { formatDateMn, nightsBetween } from "@/lib/format";
import { useAuth } from "@/lib/AuthContext";
import { isBase44Configured } from "@/lib/app-params";

const searchSchema = z.object({
  checkIn: z.string().optional(),
  checkOut: z.string().optional(),
  guests: z.preprocess(
    (value) => (value === undefined || value === null ? undefined : String(value)),
    z.string().optional()
  ),
});

export const Route = createFileRoute("/rooms/")({
  validateSearch: (search) => searchSchema.parse(search),
  loaderDeps: ({ search }) => ({
    checkIn: search.checkIn,
    checkOut: search.checkOut,
    guests: search.guests,
  }),
  loader: () => listRooms(),
  head: () => ({
    meta: [
      { title: "Өрөөнүүд — Сарнай Бутик Отель" },
      {
        name: "description",
        content:
          "Делюкс, сюит, ихэр болон гэр бүлийн өрөө. Үнэ, багтаамж, боломжийг хараад шууд захиалаарай.",
      },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  const initialRooms = Route.useLoaderData();
  const search = Route.useSearch();
  const searchAvailability = useServerFn(searchRooms);
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [availabilityRooms, setAvailabilityRooms] = useState(null);
  const [availabilityError, setAvailabilityError] = useState("");
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const stay = nightsBetween(search.checkIn, search.checkOut);
  const hasDates = Boolean(search.checkIn && search.checkOut);
  const rooms = availabilityRooms ?? initialRooms;
  const availableCount = availabilityRooms?.filter((room) => room.available).length;

  useEffect(() => {
    let active = true;
    if (!isBase44Configured || !hasDates || !isAuthenticated || isLoadingAuth) {
      setAvailabilityRooms(null);
      setAvailabilityError("");
      setIsCheckingAvailability(false);
      return () => {
        active = false;
      };
    }

    setAvailabilityError("");
    setIsCheckingAvailability(true);
    searchAvailability({
      data: {
        checkIn: search.checkIn,
        checkOut: search.checkOut,
        guests: search.guests,
      },
    })
      .then((result) => {
        if (active) setAvailabilityRooms(result);
      })
      .catch((error) => {
        if (active) setAvailabilityError(error?.message || "Боломж шалгаж чадсангүй.");
      })
      .finally(() => {
        if (active) setIsCheckingAvailability(false);
      });

    return () => {
      active = false;
    };
  }, [
    hasDates,
    isBase44Configured,
    isAuthenticated,
    isLoadingAuth,
    search.checkIn,
    search.checkOut,
    search.guests,
    searchAvailability,
  ]);

  return (
    <div className="px-6 pb-24 pt-14 lg:px-10">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-[10px] uppercase tracking-[0.34em] text-primary">Өрөөнүүд</p>
        <h1 className="mt-6 max-w-2xl font-display text-4xl font-light leading-[1.08] sm:text-6xl">
          Дөрвөн төрлийн өрөө, нэг л мэдрэмж
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
          24 өрөө, дөрвөн давхар. Бүх өрөөнд өглөөний цай, Wi-Fi, чимээ
          тусгаарлалт багтсан.
        </p>

        <BookingWidget
          className="mt-10"
          initial={{ checkIn: search.checkIn, checkOut: search.checkOut, guests: search.guests }}
        />

        {stay > 0 && (
          <div className="mt-6 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            <p>
              {formatDateMn(search.checkIn)} — {formatDateMn(search.checkOut)} · {stay} шөнө ·{" "}
              {search.guests || "1"} зочин
              {availableCount !== undefined && ` · ${availableCount} өрөө боломжтой`}
            </p>
            {!isBase44Configured && (
              <p className="mt-2">Орон нутгийн үзүүлэн горим: боломж шалгахын тулд Base44 app-аа холбоно уу.</p>
            )}
            {isBase44Configured && !isAuthenticated && !isLoadingAuth && (
              <Button variant="link" className="mt-2 h-auto p-0 text-[11px]" onClick={navigateToLogin}>
                Боломж шалгахын тулд нэвтэрнэ үү
              </Button>
            )}
            {isCheckingAvailability && <p className="mt-2">Боломж шалгаж байна…</p>}
            {availabilityError && (
              <p role="alert" className="mt-2 text-destructive">
                {availabilityError}
              </p>
            )}
          </div>
        )}

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rooms.map((room, index) => (
            <RoomCard
              key={room.id}
              room={room}
              index={index}
              unavailable={Boolean(availabilityRooms && stay > 0 && !room.available)}
            />
          ))}
        </div>

        {rooms.length === 0 && (
          <p className="mt-16 border border-border/60 px-6 py-12 text-center text-sm text-muted-foreground">
            Одоогоор өрөө бүртгэгдээгүй байна.
          </p>
        )}
      </div>
    </div>
  );
}