import { Link } from "react-router-dom";
import { riads } from "../data/data";
import ItemCard from "../components/ItemCard";

function Home() {
  // Kan-akhdo ghir 3 dyal les offres l-welin l-accueil
  const topRiads = riads.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-dark text-white text-center py-5 mb-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Découvrez les meilleurs Riads & Villas au Maroc</h1>
          <p className="lead mb-4">Réservez votre séjour idéal à El Jadida, Marrakech, Casablanca et ailleurs.</p>
          <Link to="/catalogue" className="btn btn-warning btn-lg fw-bold">
            Explorer le Catalogue
          </Link>
        </div>
      </div>

      {/* Section Coups de coeur */}
      <div className="container">
        <h2 className="mb-4 fw-bold text-center">Nos meilleures offres</h2>
        <div className="row">
          {topRiads.map((riad) => (
            <ItemCard key={riad.id} item={riad} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;