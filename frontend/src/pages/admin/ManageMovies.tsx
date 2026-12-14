import { useState } from "react";
import { useDemo } from "../../context/DemoContext";
import type { Movie } from "../../types/Movie";

export default function ManageMovies() {
  const { movies, shows, setMovies, setShows } = useDemo();
  const [editing, setEditing] = useState<Movie | null>(null);
  return <div className="admin-grid">
    <form className="panel form-stack" key={editing?.id ?? "new"} onSubmit={(event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const fields = new FormData(form);
      const text = (key: string) => String(fields.get(key) || "").trim();
      if (!["title", "language", "genre", "description"].every((key) => text(key))) return;
      const movie: Movie = {
        id: editing?.id ?? Date.now(), title: text("title"), genre: text("genre"),
        language: text("language"), duration: Number(fields.get("duration")),
        description: text("description"), art: (fields.get("art") as Movie["art"]),
      };
      setMovies(editing ? movies.map((entry) => entry.id === movie.id ? movie : entry) : [...movies, movie]);
      form.reset();
      setEditing(null);
    }}>
      <h2>{editing ? "Edit movie" : "Add a movie"}</h2>
      <label>Title <input name="title" defaultValue={editing?.title} required /></label>
      <label>Genre <input name="genre" defaultValue={editing?.genre} required /></label>
      <label>Language <input name="language" defaultValue={editing?.language} required /></label>
      <label>Duration in minutes <input name="duration" type="number" min="1" max="600" defaultValue={editing?.duration ?? 120} required /></label>
      <label>Description <textarea name="description" defaultValue={editing?.description} required /></label>
      <label>Artwork <select name="art" defaultValue={editing?.art ?? "palace"}><option value="palace">Palace</option><option value="eclipse">Eclipse</option><option value="river">River</option></select></label>
      <div className="choices"><button className="button primary">{editing ? "Save movie" : "Add movie"}</button>
        {editing && <button type="button" className="button ghost" onClick={() => setEditing(null)}>Cancel</button>}</div>
    </form>
    <div>{movies.map((movie) => <div key={movie.id} className="panel admin-row"><div><h3>{movie.title}</h3><p>{movie.genre} · {movie.language}</p></div>
      <div className="choices"><button className="button ghost small" onClick={() => setEditing(movie)}>Edit</button>
        <button className="button ghost small" onClick={() => {
          if (!window.confirm(`Remove ${movie.title} and its showtimes from the demo?`)) return;
          setShows(shows.filter((show) => show.movieId !== movie.id));
          setMovies(movies.filter((item) => item.id !== movie.id));
          if (editing?.id === movie.id) setEditing(null);
        }}>Remove</button></div>
    </div>)}</div>
  </div>;
}
