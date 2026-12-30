import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { riads } from "../data/data";

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();
  const riad = riads.find((item) => item.id === parseInt(id));

  // States dyal formulaire
  const [nomClient, setNomClient] = useState("");
  const [telephone, setTelephone] = useState("");
  const [nuits, setNuits] = useState(1);
  const [dateArrivee, setDateArrivee] = useState("");

  if (!riad) {
    return <div className="container mt-5 alert alert-danger">Hébergement introuvable !</div>;
  }

  const total = riad.prix * nuits;

  const handleReservation = (e) => {
    e.preventDefault();

    const nouvelleReservation = {
      idRes: Date.now(),
      riadNom: riad.nom,
      ville: riad.ville,
      image: riad.image,
      nomClient,
      telephone,
      dateArrivee,
      nuits,
      total,
    };

    // Jib les réservations l-qdam men localStorage w zid jdida
    const anciennes = JSON.parse(localStorage.getItem("reservations")) || [];
    localStorage.setItem("reservations", JSON.stringify([...anciennes, nouvelleReservation]));

    alert("Réservation confirmée avec succès !");
    navigate("/reservations");
  };

  return (
    <div className="container mt-5">
      <div className="row g-4">
        {/* Détails dyal Riad */}
        <div className="col-md-6">
          <img src={riad.image} alt={riad.nom} className="img-fluid rounded shadow" />
          <h2 className="mt-3 fw-bold">{riad.nom}</h2>
          <p className="text-muted">📍 {riad.ville} | Catégorie : {riad.categorie}</p>
          <p>{riad.description}</p>
          <h4 className="text-primary fw-bold">{riad.prix} DH / nuit</h4>
        </div>

        {/* Formulaire de réservation */}
        <div className="col-md-6">
          <div className="card p-4 shadow-sm">
            <h4 className="mb-3 fw-bold">Réserver ce logement</h4>
            <form onSubmit={handleReservation}>
              <div className="mb-3">
                <label className="form-label">Nom complet</label>
                <input
                  type="text"
                  className="form-control"
                  required
                  value={nomClient}
                  onChange={(e) => setNomClient(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Téléphone</label>
                <input
                  type="tel"
                  className="form-control"
                  required
                  value={telephone}
                  onChange={(e) => setTelephone(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Date d'arrivée</label>
                <input
                  type="date"
                  className="form-control"
                  required
                  value={dateArrivee}
                  onChange={(e) => setDateArrivee(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Nombre de nuits</label>
                <input
                  type="number"
                  min="1"
                  className="form-control"
                  required
                  value={nuits}
                  onChange={(e) => setNuits(Number(e.target.value))}
                />
              </div>

              <div className="alert alert-info fw-bold">
                Total à payer : {total} DH
              </div>

              <button type="submit" className="btn btn-dark w-100">
                Confirmer la réservation
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;