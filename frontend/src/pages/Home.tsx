import { useState } from "react";
import { ArrowRight, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { useDemo } from "../context/DemoContext";
import MovieFilter from "../components/movie/MovieFilter";
import MovieList from "../components/movie/MovieList";

export default function Home() {
  const { movies, loading, error } = useDemo();
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const feature = movies[0];
  const selectedLanguage = movies.some((movie) => movie.language === language) ? language : "";
  const matching = movies.filter((movie) => movie.title.toLowerCase().includes(search.trim().toLowerCase())
    && (!selectedLanguage || movie.language === selectedLanguage));

  return <main className="shell home">
    {feature && <section className={`hero art-${feature.art}`}>
      <div className="hero-content">
        <span className="eyebrow"><span className="live-dot" /> Featured film</span>
        <h1>{feature.title}</h1>
        <p className="metadata">{feature.genre} <span>·</span> {feature.language} <span>·</span> {feature.duration} min</p>
        <p className="hero-description">{feature.description}</p>
        <Link className="button primary" to={`/movies/${feature.id}/shows`}><Ticket size={19} /> Find showtimes <ArrowRight size={18} /></Link>
      </div>
    </section>}
    <section className="catalog">
      <div className="section-heading">
        <div><h2>Now Showing</h2><p>Explore films and showtimes in Hyderabad.</p></div>
        <MovieFilter search={search} onSearchChange={setSearch} language={selectedLanguage}
          languages={[...new Set(movies.map((movie) => movie.language))]} onLanguageChange={setLanguage} />
      </div>
      {loading && <p role="status">Loading movies…</p>}
      {error && <p role="alert" className="notice">{error}</p>}
      {!loading && !error && (matching.length
        ? <MovieList movies={matching} />
        : <div className="panel"><p>No movies found.</p>{(search || selectedLanguage) &&
            <button className="button ghost" onClick={() => { setSearch(""); setLanguage(""); }}>Clear filters</button>}</div>)}
    </section>
  </main>;
}
