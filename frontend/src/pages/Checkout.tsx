import { Link, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import { Missing } from "../components/common/Missing";
import BookingSummary from "../components/booking/BookingSummary";
import { seatRows, showDates, takenSeats } from "../services/bookingService";

const validSeats = new Set(seatRows.flat());

export default function Checkout() {
  const { showId } = useParams();
  const [params] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { movies, shows, bookings, addBooking, profile, loading } = useDemo();
  const show = shows.find((item) => item.id === showId);
  const movie = movies.find((item) => item.id === show?.movieId);
  const date = showDates().find((day) => day.id === params.get("date"));
  const seats = [...new Set((params.get("seats") || "").split(",").filter(Boolean))].sort();

  if (loading) return <main className="shell page" role="status">Loading checkout…</main>;
  if (!show || !movie || !date) return <Missing message="Show unavailable." />;
  const taken = takenSeats(bookings, show, date.id);
  const available = seats.length > 0 && seats.length <= 6 && seats.every((seat) => validSeats.has(seat) && !taken.has(seat));
  const returnTo = location.pathname + location.search;

  return <main className="shell page">
    <Link className="back-link" to={`/shows/${encodeURIComponent(show.id)}/seats?date=${date.id}`}>← Choose seats</Link>
    <h1>Checkout</h1>
    <div className="booking-layout">
      <section className="panel"><h2>Demo payment</h2><p>This simulates a successful payment. No money will be charged.</p>
        {!available && <p role="alert" className="notice">Your seat selection is unavailable. Choose seats again.</p>}
        {profile && <p>Booking for {profile.name} · {profile.email}</p>}
      </section>
      <BookingSummary movie={movie.title} theatre={show.theatre} showtime={show.time} date={date.label} seats={seats} price={show.price}>
        {!profile && available && <Link className="button primary" to="/login" state={{ returnTo }}>Sign in to continue</Link>}
        {profile && <button className="button primary" disabled={!available} onClick={() => {
          const id = crypto.randomUUID();
          addBooking({ id, email: profile.email, movie: movie.title, showId: show.id, theatre: show.theatre,
            time: show.time, date: date.id, seats, total: seats.length * show.price, status: "Confirmed" });
          navigate(`/bookings/${id}`, { replace: true });
        }}>Confirm demo booking</button>}
      </BookingSummary>
    </div>
  </main>;
}
