export function formatPrice(value) {
  const n = Number(value) || 0;
  return new Intl.NumberFormat("en-US").format(n) + "₮";
}

export function formatDateMn(iso) {
  if (!iso) return "";
  const parts = String(iso).slice(0, 10).split("-");
  if (parts.length !== 3) return iso;
  return `${Number(parts[1])} сарын ${Number(parts[2])}`;
}

export function nightsBetween(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const a = new Date(`${checkIn}T00:00:00Z`).getTime();
  const b = new Date(`${checkOut}T00:00:00Z`).getTime();
  if (!a || !b || b <= a) return 0;
  return Math.round((b - a) / 86400000);
}

export function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}