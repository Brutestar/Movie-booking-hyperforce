import { NavLink, Navigate, Outlet } from "react-router-dom";
import { useDemo } from "../../context/DemoContext";
import { hasCatalogApi } from "../../services/api";
import { rupees } from "../../services/bookingService";

export default function AdminDashboard() {
  const { movies, shows, bookings, profile } = useDemo();
  if (profile?.role !== "admin") return <Navigate to="/login" replace />;
  const confirmed = bookings.filter((booking) => booking.status === "Confirmed");
  return <main className="shell page">
    <h1>Admin demo</h1><p className="muted">Manage the sample programme for this browser.</p>
    <div className="stats">
      <div className="panel"><strong>{movies.length}</strong><span>Movies</span></div>
      <div className="panel"><strong>{shows.length}</strong><span>Showtimes</span></div>
      <div className="panel"><strong>{confirmed.length}</strong><span>Confirmed bookings</span></div>
      <div className="panel"><strong>{rupees(confirmed.reduce((sum, item) => sum + item.total, 0))}</strong><span>Demo revenue</span></div>
    </div>
    {hasCatalogApi ? <p className="notice">Demo editing is available when the external catalogue URL is cleared.</p> : <>
      <nav className="choices admin-nav" aria-label="Admin navigation">
        <NavLink className="button ghost" end to="/admin">Movies</NavLink>
        <NavLink className="button ghost" to="/admin/theatres">Theatres</NavLink>
        <NavLink className="button ghost" to="/admin/shows">Showtimes</NavLink>
      </nav>
      <Outlet />
    </>}
  </main>;
}
