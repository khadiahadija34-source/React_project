import { useState, useEffect } from "react";

function Reservations() {
  const [reservations, setReservations] = useState([]);

  // useEffect kat-chargi les réservations men localStorage melli kat-hell l-page
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reservations")) || [];
    setReservations(saved);
  }, []);

  const handleDelete = (idRes) => {
    const updated = reservations.filter((item) => item.idRes !== idRes);
    setReservations(updated);
    localStorage.setItem("reservations", JSON.stringify(updated));
  };

  const totalGlobal = reservations.reduce((acc, item) => acc + item.total, 0);

  return (
    <div className="container mt-5">
      <h2 className="fw-bold mb-4">Mes Réservations</h2>

      {reservations.length === 0 ? (
        <div className="alert alert-secondary">Aucune réservation enregistrée pour le moment.</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table table-bordered align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Logement</th>
                  <th>Client</th>
                  <th>Date</th>
                  <th>Nuits</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((res) => (
                  <tr key={res.idRes}>
                    <td>
                      <strong>{res.riadNom}</strong> <br />
                      <small className="text-muted">{res.ville}</small>
                    </td>
                    <td>{res.nomClient} ({res.telephone})</td>
                    <td>{res.dateArrivee}</td>
                    <td>{res.nuits}</td>
                    <td className="fw-bold">{res.total} DH</td>
                    <td>
                      <button
                        onClick={() => handleDelete(res.idRes)}
                        className="btn btn-danger btn-sm"
                      >
                        Annuler
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h4 className="text-end mt-3 fw-bold">Total général : {totalGlobal} DH</h4>
        </>
      )}
    </div>
  );
}

export default Reservations;