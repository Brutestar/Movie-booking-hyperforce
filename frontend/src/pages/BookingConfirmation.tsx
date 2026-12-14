import { CheckCircle2, Ticket } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import { Missing } from "../components/common/Missing";
import { rupees } from "../services/bookingService";

export default function BookingConfirmation() {
  const { bookingId } = useParams();
  const { bookings, profile } = useDemo();
  const booking = bookings.find((item) => item.id === bookingId && item.email === profile?.email);
  if (!booking) return <Missing message="Booking unavailable." />;
  return <main className="shell page"><section className="panel ticket">
    {booking.status === "Confirmed" && <CheckCircle2 size={42} className="accent" />}
    <h1>Booking {booking.status.toLowerCase()}</h1>
    <h2><Ticket size={21} /> {booking.movie}</h2>
    <p>{booking.theatre} · {booking.date} · {booking.time}</p>
    <dl><div><dt>Seats</dt><dd>{booking.seats.join(", ")}</dd></div>
      <div><dt>Total</dt><dd>{rupees(booking.total)}</dd></div>
      <div><dt>Reference</dt><dd>{booking.id.slice(0, 8).toUpperCase()}</dd></div></dl>
    <Link to="/bookings" className="button primary">My bookings</Link>
  </section></main>;
}
