import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import { Missing } from "./components/common/Missing";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import TheatreSelection from "./pages/TheatreSelection";
import SeatSelection from "./pages/SeatSelection";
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
      <Route path="*" element={<Missing message="Page unavailable." />} />
    </Routes>
    <footer><div className="shell footer-content"><span>HyperForce Cinema</span><span>Hyderabad · Demo booking</span></div></footer>
  </div>;
}
