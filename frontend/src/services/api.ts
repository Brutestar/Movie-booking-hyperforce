import type { Booking, Show } from "../types/Booking";

const base = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/$/, "") ?? "";
export const hasCatalogApi = base !== "demo";

export async function getJson<T>(path: string, body?: unknown): Promise<T> {
  const token = sessionStorage.getItem("hf.token");
  const response = await fetch(base + path, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      ...(token && path.startsWith("/api/bookings") ? { Authorization: "Bearer " + token } : {}),
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const detail = await response.json().catch(() => null);
    throw new Error(detail?.error || detail?.message || Object.values(detail?.errors ?? {}).join(" ") || "Request failed (HTTP " + response.status + ").");
  }
  return response.json();
}

type Screening = {
  id: number; movie: { id: number; title: string }; startsAt: string;
  screen: { theatre: { name: string }; basePrice: number };
};
function screening(s: Screening): Show {
  return { id: String(s.id), movieId: s.movie.id, theatre: s.screen.theatre.name,
    price: s.screen.basePrice, date: s.startsAt.slice(0, 10),
    time: new Date(s.startsAt).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" }) };
}
export async function listShows(id: number) {
  return (await getJson<Screening[]>("/api/shows/movie/" + id)).map(screening);
}
export type Seat = { id: number; seatLabel: string; status: string };
export type Reservation = {
  id: number; show: Screening; totalAmount: number; status: string;
  seats: { showSeat: Pick<Seat, "id" | "seatLabel"> }[];
};
export function asBooking(b: Reservation, email: string): Booking {
  const show = screening(b.show);
  return { id: String(b.id), email, showId: show.id, movie: b.show.movie.title,
    theatre: show.theatre, time: show.time, date: show.date!, total: b.totalAmount,
    seats: b.seats.map(s => s.showSeat.seatLabel),
    status: b.status === "CONFIRMED" ? "Confirmed" : b.status === "PENDING_PAYMENT" ? "Pending payment" : "Cancelled" };
}
