import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Booking, Show } from "../types/Booking";
import type { Movie } from "../types/Movie";
import { listMovies, sampleMovies, sampleShows } from "../services/movieService";
import { hasCatalogApi, getJson, listShows, asBooking, type Reservation } from "../services/api";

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
  const [profile, saveProfile] = useState<Profile | null>(() =>
    JSON.parse(sessionStorage.getItem("hf.profile") || "null"));
  function setProfile(value: Profile | null) {
    if (!value) sessionStorage.removeItem("hf.token");
    sessionStorage.setItem("hf.profile", JSON.stringify(value));
    saveProfile(value);
    if (hasCatalogApi) setRemote([]);
  }
  const [remote, setRemote] = useState<Booking[]>([]);
  const [apiShows, setApiShows] = useState<Show[]>([]);
  useEffect(() => {
    if (!hasCatalogApi || !profile) return;
    let active = true;
    getJson<Reservation[]>("/api/bookings/my").then(items => {
      if (active) setRemote(items.map(item => asBooking(item, profile.email)));
    }).catch(() => { if (active) setProfile(null); });
    return () => { active = false; };
  }, [profile]);
  const [bookings, setBookings] = useStoredState<Booking[]>("hf.bookings.v1", []);
  const [apiMovies, setApiMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(hasCatalogApi);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!hasCatalogApi) return;
    let active = true;
    listMovies().then(async movies => {
      const results = await Promise.all(movies.map(movie => listShows(movie.id)));
      if (active) { setApiMovies(movies); setApiShows(results.flat()); }
    }).catch(
      (reason: Error) => { if (active) setError(reason.message); },
    ).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const movies = hasCatalogApi ? apiMovies : localMovies;
  const shows = hasCatalogApi ? apiShows : localShows;

  return <DemoContext.Provider value={{
    movies, shows, theatres, setTheatres, bookings: hasCatalogApi ? remote : bookings, profile, loading, error, setMovies, setShows, setProfile,
    addBooking: (booking) => (hasCatalogApi ? setRemote : setBookings)((current) => [booking, ...current]),
    cancelBooking: async (id) => {
      if (hasCatalogApi) {
        try { await getJson("/api/bookings/" + id + "/cancel", {}); }
        catch (err) { window.alert(String(err)); return; }
      }
      (hasCatalogApi ? setRemote : setBookings)((current) => current.map((booking) =>
      booking.id === id && booking.email === profile?.email
        ? { ...booking, status: "Cancelled" } : booking
    )); },
  }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("DemoProvider is required.");
  return context;
}
