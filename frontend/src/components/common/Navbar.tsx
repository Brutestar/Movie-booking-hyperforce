import { Film, MapPin, Ticket, UserRound } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useDemo } from "../../context/DemoContext";

export default function Navbar() {
  const { profile, setProfile } = useDemo();
  return <header className="site-header"><div className="shell header-content">
    <Link to="/" className="brand"><span className="brand-icon"><Film size={21} /></span>HyperForce <span>Cinema</span></Link>
    <nav aria-label="Main navigation">
      <NavLink to="/" end>Movies</NavLink>
      <NavLink to="/bookings"><Ticket size={16} /> My bookings</NavLink>
      {profile?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
    </nav>
    <div className="header-actions">
      <span className="city"><MapPin size={16} /> Hyderabad</span>
      {profile
        ? <button className="button ghost small" type="button" onClick={() => setProfile(null)}>Sign out</button>
        : <Link to="/login" className="button ghost small"><UserRound size={16} /> Sign in</Link>}
    </div>
  </div></header>;
}
