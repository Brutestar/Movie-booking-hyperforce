import type { Booking, Show } from "../types/Booking";

const rows = ["A", "B", "C", "D", "E", "F"];
const aisleWidth = 10;
export const seatRows = rows.map((row) =>
  Array.from({ length: aisleWidth }, (_, index) => `${row}${index + 1}`)
);
export const demoTakenSeats = ["A3", "A4", "C5", "C6", "D7", "E2", "E3", "F8"];
export const rupees = (value: number) => new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR", maximumFractionDigits: 0,
}).format(value);

export function takenSeats(bookings: Booking[], show: Show, date: string) {
  return new Set([...demoTakenSeats, ...bookings
    .filter((booking) => booking.status === "Confirmed" && booking.date === date
      && booking.showId === show.id)
    .flatMap((booking) => booking.seats)]);
}

export function showDates() {
  return Array.from({ length: 5 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return {
      id: `${year}-${month}-${day}`,
      label: date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }),
    };
  });
}
