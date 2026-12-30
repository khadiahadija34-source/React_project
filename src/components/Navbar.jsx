import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🕌 StayMaroc
        </Link>
        <div className="navbar-nav ms-auto gap-3">
          <Link className="nav-link" to="/">Accueil</Link>
          <Link className="nav-link" to="/catalogue">Catalogue</Link>
          <Link className="nav-link btn btn-outline-warning text-white px-3" to="/reservations">
            Mes Réservations
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;