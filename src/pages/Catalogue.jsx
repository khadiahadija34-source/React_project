import { useState } from "react";
import { riads } from "../data/data";
import ItemCard from "../components/ItemCard";

function Catalogue() {
  const [search, setSearch] = useState("");
  const [categorie, setCategorie] = useState("Tous");

  const filteredRiads = riads.filter((item) => {
    const matchNom = item.nom.toLowerCase().includes(search.toLowerCase()) || 
                     item.ville.toLowerCase().includes(search.toLowerCase());
    const matchCat = categorie === "Tous" || item.categorie === categorie;
    return matchNom && matchCat;
  });

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Catalogue des hébergements</h2>

      {/* Barre de recherche et filtre */}
      <div className="row mb-4 g-3">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Rechercher par nom ou ville (ex: El Jadida)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
          >
            <option value="Tous">Toutes les catégories</option>
            <option value="Riad">Riad</option>
            <option value="Villa">Villa</option>
            <option value="Appartement">Appartement</option>
            <option value="Maison d'hôtes">Maison d'hôtes</option>
          </select>
        </div>
      </div>

      {/* Affichage des résultats */}
      <div className="row">
        {filteredRiads.length > 0 ? (
          filteredRiads.map((riad) => <ItemCard key={riad.id} item={riad} />)
        ) : (
          <p className="text-center text-muted my-5">Aucun hébergement trouvé.</p>
        )}
      </div>
    </div>
  );
}

export default Catalogue;