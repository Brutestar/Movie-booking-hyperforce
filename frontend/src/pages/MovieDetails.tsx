import { ArrowLeft, Ticket } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import { Missing } from "../components/common/Missing";

export default function MovieDetails() {
  const { movieId } = useParams();
  const { movies, loading, error } = useDemo();
  const movie = movies.find((item) => String(item.id) === movieId);
  if (loading) return <main className="shell page" role="status">Loading movie…</main>;
  if (error || !movie) return <Missing message={error || "Movie unavailable."} />;
  return <main className="shell page">
    <Link className="back-link" to="/"><ArrowLeft size={17} /> Movies</Link>
    <section className={`hero art-${movie.art}`}><div className="hero-content">
      <h1>{movie.title}</h1>
      <p className="metadata">{movie.genre} · {movie.language} · {movie.duration} min</p>
      <p className="hero-description">{movie.description}</p>
      <Link className="button primary" to={`/movies/${movie.id}/shows`}><Ticket size={19} /> Find showtimes</Link>
    </div></section>
  </main>;
}
