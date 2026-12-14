import { useState } from "react";
import { ArrowLeft, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import { Missing } from "../components/common/Missing";
import { rupees, showDates } from "../services/bookingService";

export default function TheatreSelection() {
  const { movieId } = useParams();
  const { movies, shows, loading, error } = useDemo();
  const dates = showDates();
  const [selected, choose] = useState("");
  const [date, setDate] = useState(dates[0].id);
  const movie = movies.find((item) => String(item.id) === movieId);
  if (loading) return <main className="shell page" role="status">Loading shows…</main>;
  if (error || !movie) return <Missing message={error || "Movie unavailable."} />;
  const movieShows = shows.filter((show) => show.movieId === movie.id);
  return <main className="shell page">
    <Link className="back-link" to={`/movies/${movie.id}`}><ArrowLeft size={17} /> Movie details</Link>
    <h1>{movie.title}</h1><p className="muted">Choose a date and showtime in Hyderabad.</p>
    <div className="choices">{dates.map((day) =>
      <button type="button" key={day.id} className="button ghost" aria-pressed={date === day.id} onClick={() => setDate(day.id)}>{day.label}</button>
    )}</div>
    {[...new Set(movieShows.map((show) => show.theatre))].map((theatre) => <section className="panel theatre" key={theatre}>
      <h2><MapPin size={20} /> {theatre}</h2>
      <div className="choices">{movieShows.filter((show) => show.theatre === theatre).map((show) =>
        <button className="button ghost time" key={show.id} aria-pressed={selected === show.id} onClick={() => choose(show.id)}>
          {show.time}<span>{rupees(show.price)}</span>
        </button>
      )}</div>
    </section>)}
    {!movieShows.length && <div className="panel">No showtimes available.</div>}
  </main>;
}
