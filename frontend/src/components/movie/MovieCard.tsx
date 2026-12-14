import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Movie } from "../../types/Movie";

export default function MovieCard({ movie }: { movie: Movie }) {
  return <article className="movie-card">
    <Link className={`poster art-${movie.art}`} to={`/movies/${movie.id}`} aria-label={`View ${movie.title}`}>
      <span className="poster-language">{movie.language}</span>
      <span className="poster-title">{movie.title}</span>
    </Link>
    <div className="card-info">
      <div><h3>{movie.title}</h3><p>{movie.genre} <span>·</span> <Clock3 size={14} /> {movie.duration} min</p></div>
      <Link className="icon-button" to={`/movies/${movie.id}`} aria-label={`View showtimes for ${movie.title}`}><ArrowUpRight size={20} /></Link>
    </div>
  </article>;
}
