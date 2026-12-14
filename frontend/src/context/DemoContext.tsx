import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Booking, Show } from "../types/Booking";
import type { Movie } from "../types/Movie";
import { listMovies, sampleMovies, sampleShows } from "../services/movieService";
import { hasCatalogApi } from "../services/api";

type Profile = { name: string; email: string; role: "customer" | "admin" };
type DemoState = {
  movies: Movie[];
  shows: Show[];
  theatres: string[];
  setTheatres: (theatres: string[]) => void;
  bookings: Booking[];
  profile: Profile | null;
  loading: boolean;
  error: string;
  setMovies: (movies: Movie[]) => void;
  setShows: (shows: Show[]) => void;
  setProfile: (profile: Profile | null) => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const DemoContext = createContext<DemoState | null>(null);

function useStoredState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) as T : fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The demo can still run for this session if browser storage is unavailable.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [localMovies, setMovies] = useStoredState("hf.movies.v1", sampleMovies);
  const [localShows, setShows] = useStoredState("hf.shows.v1", sampleShows);
  const [theatres, setTheatres] = useStoredState("hf.theatres.v1", [...new Set(sampleShows.map((show) => show.theatre))]);
  const [profile, setProfile] = useStoredState<Profile | null>("hf.profile.v1", null);
  const [bookings, setBookings] = useStoredState<Booking[]>("hf.bookings.v1", []);
  const [apiMovies, setApiMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(hasCatalogApi);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hasCatalogApi) return;
    let active = true;
    listMovies().then(
      (movies) => { if (active) setApiMovies(movies); },
      (reason: Error) => { if (active) setError(reason.message); },
    ).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const movies = hasCatalogApi ? apiMovies : localMovies;
  const shows = hasCatalogApi ? movies.flatMap((movie, index) => {
    const templates = sampleShows.filter((show) => show.movieId === sampleMovies[index % sampleMovies.length].id);
    return templates.map((show) => ({
    ...show, movieId: movie.id, id: `${movie.id}-${show.id}`,
    }));
  }) : localShows;

  return <DemoContext.Provider value={{
    movies, shows, theatres, setTheatres, bookings, profile, loading, error, setMovies, setShows, setProfile,
    addBooking: (booking) => setBookings((current) => [booking, ...current]),
    cancelBooking: (id) => setBookings((current) => current.map((booking) =>
      booking.id === id && booking.email === profile?.email
        ? { ...booking, status: "Cancelled" } : booking
    )),
  }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoProvider is required.");
  return context;
}
