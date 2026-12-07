import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { SAMPLE_ROOMS } from "@/lib/hotelContent";
import { isBase44Configured } from "@/lib/app-params";
import { requireUser } from "@/lib/auth-middleware";

const dateStr = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  });

const searchInput = z
  .object({
    checkIn: dateStr.optional(),
    checkOut: dateStr.optional(),
    guests: z.preprocess(
      (value) => (value === undefined || value === null || value === "" ? 1 : Number(value)),
      z.number().int().min(1).max(10),
    ),
  })
  .superRefine((data, context) => {
    if (Boolean(data.checkIn) !== Boolean(data.checkOut)) {
      context.addIssue({ code: "custom", message: "Both dates are required." });
      return;
    }
    if (data.checkIn && data.checkOut && nights(data.checkIn, data.checkOut) < 1) {
      context.addIssue({ code: "custom", message: "Check-out must be after check-in." });
    }
    if (data.checkIn && data.checkIn < todayInUlaanbaatar()) {
      context.addIssue({ code: "custom", message: "Check-in must be today or later." });
    }
  });

const ALPHABET = "ACDEFGHJKLMNPQRSTUVWXYZ23456789";
const bookingCodeSchema = z
  .string()
  .trim()
  .toUpperCase()
  .regex(new RegExp(`^[${ALPHABET}]{12}$`));

function nights(checkIn, checkOut) {
  const a = Date.parse(`${checkIn}T00:00:00Z`);
  const b = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b) || b <= a) return 0;
  return Math.round((b - a) / 86400000);
}

function todayInUlaanbaatar() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ulaanbaatar",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${date.year}-${date.month}-${date.day}`;
}

async function activeRooms(base44) {
  const page = await base44.entities.Room.filter(
    { is_active: true },
    { sort: "sort_order", limit: 100 }
  );
  return page.items;
}

async function bookedCounts(base44, checkIn, checkOut) {
  if (!checkIn || !checkOut) return {};
  const eventsByRoom = new Map();
  let cursor;
  let pages = 0;
  do {
    const page = await base44.entities.Booking.filter(
      {
        status: { $in: ["pending", "confirmed"] },
        check_in: { $lt: checkOut },
        check_out: { $gt: checkIn },
      },
      { fields: ["room_id", "check_in", "check_out"], limit: 1000, cursor }
    );
    pages += 1;
    if (pages > 50) throw new Error("Too many bookings to calculate availability.");

    for (const booking of page.items) {
      const start = booking.check_in > checkIn ? booking.check_in : checkIn;
      const end = booking.check_out < checkOut ? booking.check_out : checkOut;
      if (start >= end) continue;

      let events = eventsByRoom.get(booking.room_id);
      if (!events) {
        events = new Map();
        eventsByRoom.set(booking.room_id, events);
      }
      events.set(start, (events.get(start) || 0) + 1);
      events.set(end, (events.get(end) || 0) - 1);
    }

    cursor = page.next_cursor;
  } while (cursor);

  const counts = {};
  for (const [roomId, events] of eventsByRoom) {
    let booked = 0;
    let maximum = 0;
    for (const [, change] of [...events].sort(([a], [b]) => a.localeCompare(b))) {
      booked += change;
      maximum = Math.max(maximum, booked);
    }
    counts[roomId] = maximum;
  }
  return counts;
}

function uniqueCode() {
  let code = "";
  const limit = 256 - (256 % ALPHABET.length);
  while (code.length < 12) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    for (const byte of bytes) {
      if (byte < limit) code += ALPHABET[byte % ALPHABET.length];
      if (code.length === 12) break;
    }
  }
  return code;
}

function assertBookingAccess(context) {
  if (!["user", "admin"].includes(context.user?.role)) {
    throw Object.assign(new Error("Your account is not allowed to manage bookings."), {
      status: 403,
      code: "FORBIDDEN",
    });
  }
}

export const listRooms = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  if (!isBase44Configured) return SAMPLE_ROOMS;
  const base44 = context.getBase44();
  return await activeRooms(base44);
});

export const getRoomBySlug = createServerFn({ method: "GET" })
  .validator((input) => z.object({ slug: z.string().min(1).max(80) }).parse(input))
  .handler(async ({ data, context }) => {
    if (!isBase44Configured) {
      return SAMPLE_ROOMS.find((room) => room.slug === data.slug) || null;
    }
    const base44 = context.getBase44();
    const page = await base44.entities.Room.filter({ slug: data.slug, is_active: true }, { limit: 1 });
    return page.items[0] || null;
  });

export const searchRooms = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator((input) => searchInput.parse(input))
  .handler(async ({ data, context }) => {
    assertBookingAccess(context);
    const base44 = context.getBase44();
    const rooms = await activeRooms(base44);
    const guests = data.guests ?? 1;
    const counts = await bookedCounts(base44.asServiceRole, data.checkIn, data.checkOut);

    return rooms.map((room) => {
      const booked = counts[room.id] || 0;
      const remaining = Math.max(0, (room.total_rooms || 1) - booked);
      const fits = !room.capacity || room.capacity >= guests;
      return { ...room, remaining, available: remaining > 0 && fits };
    });
  });

export const createBooking = createServerFn({ method: "POST" })
  .middleware([requireUser])
  .validator((input) =>
    z
      .object({
        room_id: z.string().min(1).max(80),
        guest_name: z.string().trim().min(2).max(120),
        guest_email: z.string().trim().toLowerCase().email().max(160),
        guest_phone: z.string().trim().min(4).max(40),
        check_in: dateStr,
        check_out: dateStr,
        guests: z.number().int().min(1).max(10),
        note: z.string().trim().max(500).optional(),
      })
      .superRefine((data, validationContext) => {
        if (nights(data.check_in, data.check_out) < 1) {
          validationContext.addIssue({ code: "custom", message: "Check-out must be after check-in." });
        }
        if (data.check_in < todayInUlaanbaatar()) {
          validationContext.addIssue({ code: "custom", message: "Check-in must be today or later." });
        }
      })
      .parse(input)
  )
  .handler(async ({ data, context }) => {
    assertBookingAccess(context);
    const base44 = context.getBase44();
    const room = await base44.entities.Room.get(data.room_id);
    if (!room || room.is_active === false) throw new Error("Өрөө олдсонгүй.");

    const stay = nights(data.check_in, data.check_out);
    if (stay < 1) throw new Error("Огноо буруу байна.");

    if (room.capacity && data.guests > room.capacity) {
      throw new Error("Зочдын тоо энэ өрөөний багтаамжаас хэтэрсэн байна.");
    }

    const counts = await bookedCounts(base44.asServiceRole, data.check_in, data.check_out);
    if ((counts[room.id] || 0) >= (room.total_rooms || 1)) {
      throw new Error("Сонгосон өдрүүдэд энэ өрөө боломжгүй байна.");
    }

    const booking_code = uniqueCode();
    const price = Number(room.price_per_night);
    if (!Number.isFinite(price) || price < 0) {
      throw new Error("Өрөөний үнэ тохируулагдаагүй байна.");
    }
    const total_price = stay * price;

    return await base44.entities.Booking.create({
      room_id: room.id,
      room_name: room.name,
      guest_name: data.guest_name,
      guest_email: data.guest_email,
      guest_phone: data.guest_phone,
      check_in: data.check_in,
      check_out: data.check_out,
      guests: data.guests,
      note: data.note || "",
      nights: stay,
      total_price,
      status: "pending",
      booking_code,
    });
  });

export const getBookingByCode = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .validator((input) => z.object({ code: bookingCodeSchema }).parse(input))
  .handler(async ({ data, context }) => {
    assertBookingAccess(context);
    const base44 = context.getBase44();
    const page = await base44.entities.Booking.filter({ booking_code: data.code }, { limit: 1 });
    const booking = page.items[0];
    if (!booking) return null;

    return {
      booking_code: booking.booking_code,
      room_name: booking.room_name,
      guest_name: booking.guest_name,
      check_in: booking.check_in,
      check_out: booking.check_out,
      guests: booking.guests,
      nights: booking.nights,
      total_price: booking.total_price,
      status: booking.status,
      created_date: booking.created_date,
    };
  });