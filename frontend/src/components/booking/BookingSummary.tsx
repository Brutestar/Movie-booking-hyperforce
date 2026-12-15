import type { ReactNode } from "react";
import { rupees } from "../../services/bookingService";

export default function BookingSummary({ movie, theatre, showtime, date, seats, price, children }: {
  movie: string; theatre: string; showtime: string; date: string; seats: string[]; price: number; children?: ReactNode;
}) {
  return <aside className="panel summary">
    <h2>Booking summary</h2><h3>{movie}</h3><p>{theatre}<br />{date} · {showtime}</p>
    <dl><div><dt>Seats</dt><dd>{seats.join(", ") || "Choose your seats"}</dd></div>
      <div><dt>Total</dt><dd>{rupees(seats.length * price)}</dd></div></dl>
    {children}
  </aside>;
}
