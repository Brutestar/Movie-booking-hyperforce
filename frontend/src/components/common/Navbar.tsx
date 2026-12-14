import { Film, MapPin } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return <header className="site-header"><div className="shell header-content">
    <Link to="/" className="brand"><span className="brand-icon"><Film size={21} /></span>HyperForce <span>Cinema</span></Link>
    <nav aria-label="Main navigation">
      <NavLink to="/" end>Movies</NavLink>
    </nav>
    <div className="header-actions">
      <span className="city"><MapPin size={16} /> Hyderabad</span>
    </div>
  </div></header>;
}
