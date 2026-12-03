export async function createReservation() { throw new Error("Reservations are unavailable until the bookings plugin has real resources, services and slots mapped to this restaurant. No table has been reserved. / رزرو میز هنوز فعال نشده است؛ رزروی ثبت نشد."); }
export async function listReservations() { return []; }
export function resolveLocale(value) { return value === "en" || value === "fa" ? value : "fa"; }
