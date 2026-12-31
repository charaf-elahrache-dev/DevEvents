
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>DevEvents</h2>

      <div className="nav-links">
        <Link to="/">Accueil</Link>
        <Link to="/events">Événements</Link>
        <Link to="/favorites">Favoris</Link>
        <Link to="/admin">Administration</Link>
      </div>
    </nav>
  );
}

export default Navbar;
