import type { Movie } from "../types/Movie";
import type { Show } from "../types/Booking";
import { getJson, hasCatalogApi } from "./api";

export const sampleMovies: Movie[] = [
  { id: 1, title: "Rajasab 2", genre: "Horror Comedy", language: "Telugu", duration: 148, art: "palace", description: "A visit to an old palace takes an unexpected turn when its unwelcome guests decide to stay. An evening of ghosts, family secrets and laughs." },
  { id: 2, title: "Dooms Day", genre: "Action", language: "English", duration: 132, art: "eclipse", description: "As an eclipse plunges the city into chaos, a small crew races against the clock to find a way out." },
  { id: 3, title: "Varanasi", genre: "Adventure", language: "Telugu", duration: 155, art: "river", description: "An unexpected discovery along the ghats sends a young traveller on a journey through a city full of stories." },
];

export const sampleShows: Show[] = sampleMovies.flatMap((movie, index) => [
  { id: `${movie.id}-1`, movieId: movie.id, theatre: "HyperForce Arena, Kukatpally", time: ["10:30 AM", "1:45 PM", "4:45 PM"][index], price: 180 },
  { id: `${movie.id}-2`, movieId: movie.id, theatre: "HyperForce Arena, Kukatpally", time: ["6:30 PM", "8:45 PM", "11:00 PM"][index], price: 240 },
  { id: `${movie.id}-3`, movieId: movie.id, theatre: "Skyline Cinemas, Gachibowli", time: ["2:15 PM", "11:15 AM", "5:15 PM"][index], price: 200 },
  { id: `${movie.id}-4`, movieId: movie.id, theatre: "Skyline Cinemas, Gachibowli", time: ["9:45 PM", "7:15 PM", "10:45 PM"][index], price: 260 },
]);

export async function listMovies(): Promise<Movie[]> {
  if (!hasCatalogApi) return sampleMovies;
  const data = await getJson<unknown>("/api/movies");
  if (!Array.isArray(data) || !data.every((movie) =>
    movie && Number.isSafeInteger(movie.id) && typeof movie.title === "string"
    && typeof movie.language === "string" && typeof movie.genre === "string"
    && typeof movie.description === "string" && Number.isFinite(movie.durationMinutes)
  )) throw new Error("The movie API response does not match the catalogue fields.");
  const artStyles = ["palace", "eclipse", "river"] as const;
  return data.map((movie, index) => ({ ...movie, duration: movie.durationMinutes, art: artStyles[index % artStyles.length] }));
}
