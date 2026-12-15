import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import { Missing } from "./components/common/Missing";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import TheatreSelection from "./pages/TheatreSelection";
import SeatSelection from "./pages/SeatSelection";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import BookingConfirmation from "./pages/BookingConfirmation";
import BookingHistory from "./pages/BookingHistory";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageMovies from "./pages/admin/ManageMovies";
import ManageTheatres from "./pages/admin/ManageTheatres";
import ManageShows from "./pages/admin/ManageShows";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return <div className="app">
    <Navbar />
    <Routes>
      <Route index element={<Home />} />
      <Route path="movies/:movieId" element={<MovieDetails />} />
      <Route path="movies/:movieId/shows" element={<TheatreSelection />} />
      <Route path="shows/:showId/seats" element={<SeatSelection />} />
      <Route path="shows/:showId/checkout" element={<Checkout />} />
      <Route path="login" element={<Login key="login" />} />
      <Route path="register" element={<Login key="register" register />} />
      <Route path="bookings" element={<BookingHistory />} />
      <Route path="bookings/:bookingId" element={<BookingConfirmation />} />
      <Route path="admin" element={<AdminDashboard />}>
        <Route index element={<ManageMovies />} />
        <Route path="theatres" element={<ManageTheatres />} />
        <Route path="shows" element={<ManageShows />} />
      </Route>
      <Route path="*" element={<Missing message="Page unavailable." />} />
    </Routes>
    <footer><div className="shell footer-content"><span>HyperForce Cinema</span><span>Hyderabad · Demo booking</span></div></footer>
  </div>;
}
