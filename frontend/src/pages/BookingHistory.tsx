import { hasCatalogApi } from "../services/api";
import { Link } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import { rupees } from "../services/bookingService";

export default function BookingHistory() {
  const { profile, bookings, cancelBooking } = useDemo();
  if (!profile) return <main className="shell page"><div className="panel"><h1>My bookings</h1>
    <p>Sign in to view bookings for your profile.</p>
    <Link className="button primary" to="/login" state={{ returnTo: "/bookings" }}>Sign in</Link></div></main>;
  const mine = bookings.filter((booking) => booking.email === profile.email);
  return <main className="shell page"><h1>My bookings</h1>
    {!mine.length && <div className="panel"><p>You haven’t made a booking yet.</p><Link className="button primary" to="/">Browse movies</Link></div>}
    {mine.map((booking) => <article className="panel history-row" key={booking.id}>
      <div><h2>{booking.movie}</h2><p>{booking.theatre} · {booking.date} · {booking.time}</p>
        <p>{booking.seats.join(", ")} · {rupees(booking.total)} · {booking.status}</p></div>
      <div className="choices"><Link className="button ghost" to={`/bookings/${booking.id}`}>View booking</Link>
        {booking.status === (hasCatalogApi ? "Pending payment" : "Confirmed") && <button className="button ghost" onClick={() => {
          if (window.confirm(`Cancel your booking for ${booking.movie}?`)) cancelBooking(booking.id);
        }}>Cancel booking</button>}</div>
    </article>)}
  </main>;
}
