export interface Show {
  id: string;
  movieId: number;
  theatre: string;
  time: string;
  date?: string;
  price: number;
}

export interface Booking {
  id: string;
  email: string;
  movie: string;
  showId: string;
  theatre: string;
  time: string;
  date: string;
  seats: string[];
  total: number;
  status: "Confirmed" | "Cancelled" | "Pending payment";
}
