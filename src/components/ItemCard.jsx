import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={item.image}
          className="card-img-top"
          alt={item.nom}
          style={{ height: "220px", objectFit: "cover" }}
        />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="badge bg-warning text-dark">{item.categorie}</span>
            <small className="text-muted">📍 {item.ville}</small>
          </div>
          <h5 className="card-title">{item.nom}</h5>
          <p className="card-text text-muted small">{item.description}</p>
          <div className="mt-auto d-flex justify-content-between align-items-center pt-3 border-top">
            <span className="fw-bold fs-5 text-primary">{item.prix} DH <small className="fs-6 text-muted">/ nuit</small></span>
            <Link to={`/details/${item.id}`} className="btn btn-dark btn-sm">
              Réserver
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;