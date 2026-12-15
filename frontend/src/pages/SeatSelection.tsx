import { useSeats } from "../hooks/useSeats";
import { hasCatalogApi } from "../services/api";
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useDemo } from "../context/DemoContext";
import { Missing } from "../components/common/Missing";
import SeatLayout from "../components/booking/SeatLayout";
import BookingSummary from "../components/booking/BookingSummary";
import { showDates, takenSeats } from "../services/bookingService";

export default function SeatSelection() {
  const { showId } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { movies, shows, bookings, loading } = useDemo();
  const [selection, setSelection] = useState<{ key: string; seats: string[] }>({ key: "", seats: [] });
  const date = showDates().find((day) => day.id === params.get("date"));
  const show = shows.find((item) => item.id === showId);
  const movie = movies.find((item) => item.id === show?.movieId);
  const inventory = useSeats(show?.id);
  if (inventory?.error) return <Missing message={inventory.error} />;
  if (loading || (hasCatalogApi && show && !inventory)) return <main className="shell page" role="status">Loading seats…</main>;
  if (!date || (show?.date && show.date !== date.id) || !show || !movie) return <Missing message="Show unavailable." />;
  const key = `${show.id}/${date.id}`;
  const taken = inventory ? new Set(inventory.seats.filter(s => s.status !== "AVAILABLE").map(s => s.seatLabel))
    : takenSeats(bookings, show, date.id);
  const seats = selection.key === key ? selection.seats.filter((seat) => !taken.has(seat)) : [];

  return <main className="shell page">
    <Link className="back-link" to={`/movies/${movie.id}/shows`}><ArrowLeft size={17} /> Showtimes</Link>
    <h1>Choose your seats</h1><p className="muted">Select up to six seats.</p>
    <div className="booking-layout">
      <SeatLayout labels={inventory?.seats.map(s => s.seatLabel)} selected={seats} taken={taken} toggle={(seat) => {
        if (!seats.includes(seat) && seats.length >= 6) return;
        setSelection({ key, seats: seats.includes(seat) ? seats.filter((item) => item !== seat) : [...seats, seat] });
      }} />
      <BookingSummary movie={movie.title} theatre={show.theatre} showtime={show.time} date={date.label} seats={seats} price={show.price}>
        <button className="button primary" type="button" disabled={!seats.length} onClick={() =>
          navigate(`/shows/${encodeURIComponent(show.id)}/checkout?${new URLSearchParams({ date: date.id, seats: seats.join(",") })}`)
        }>Continue to checkout</button>
      </BookingSummary>
    </div>
  </main>;
}
