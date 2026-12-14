import { useState } from "react";
import { useDemo } from "../../context/DemoContext";
import type { Show } from "../../types/Booking";
import { rupees } from "../../services/bookingService";

export default function ManageShows() {
  const { movies, shows, theatres, setShows } = useDemo();
  const [editing, setEditing] = useState<Show | null>(null);
  const [error, setError] = useState("");
  return <div className="admin-grid">
    <form className="panel form-stack" key={editing?.id ?? "new"} onSubmit={(event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const theatre = String(data.get("theatre"));
      const time = String(data.get("time")).trim().toUpperCase();
      if (!/^(1[0-2]|[1-9]):[0-5]\d (AM|PM)$/.test(time)) {
        setError("Enter a time like 6:30 PM.");
        return;
      }
      if (shows.some((show) => show.id !== editing?.id && show.theatre === theatre && show.time === time)) {
        setError("That theatre already has a show at this time.");
        return;
      }
      const show: Show = { id: editing?.id ?? crypto.randomUUID(), movieId: Number(data.get("movie")),
        theatre, time, price: Number(data.get("price")) };
      setShows(editing ? shows.map((item) => item.id === show.id ? show : item) : [...shows, show]);
      setEditing(null);
      setError("");
      form.reset();
    }}>
      <h2>{editing ? "Edit showtime" : "Add a showtime"}</h2>
      <label>Movie <select name="movie" defaultValue={editing?.movieId} required>{movies.map((movie) => <option key={movie.id} value={movie.id}>{movie.title}</option>)}</select></label>
      <label>Theatre <select name="theatre" defaultValue={editing?.theatre} required>{theatres.map((theatre) => <option key={theatre}>{theatre}</option>)}</select></label>
      <label>Showtime <input name="time" placeholder="6:30 PM" defaultValue={editing?.time} required /></label>
      <label>Ticket price (₹) <input name="price" type="number" min="1" max="100000" defaultValue={editing?.price ?? 200} required /></label>
      {error && <p role="alert" className="notice">{error}</p>}
      <div className="choices"><button className="button primary" disabled={!movies.length || !theatres.length}>Save showtime</button>
        {editing && <button type="button" className="button ghost" onClick={() => { setEditing(null); setError(""); }}>Cancel</button>}</div>
    </form>
    <div>{shows.map((show) => <div className="panel admin-row" key={show.id}>
      <div><h3>{movies.find((movie) => movie.id === show.movieId)?.title}</h3><p>{show.theatre} · {show.time} · {rupees(show.price)}</p></div>
      <div className="choices"><button className="button ghost small" onClick={() => { setEditing(show); setError(""); }}>Edit</button>
        <button className="button ghost small" onClick={() => {
          if (!window.confirm("Remove this demo showtime?")) return;
          setShows(shows.filter((item) => item.id !== show.id));
          if (editing?.id === show.id) { setEditing(null); setError(""); }
        }}>Remove</button></div>
    </div>)}</div>
  </div>;
}
