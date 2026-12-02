function ProductCard({ item }) {
  return (
    <div className="card h-100 border-0 shadow-sm overflow-hidden">
      {item.image ? (
        <img
          src={item.image}
          alt={item.name}
          className="food-card-img"
        />
      ) : (
        <div className="food-card-img bg-maroon-soft d-flex flex-column align-items-center justify-content-center border-bottom text-center px-3">
          <span className="badge bg-maroon text-white mb-1">{item.category}</span>
          <small className="text-maroon fw-semibold">Add Food Photo ({item.name})</small>
        </div>
      )}

      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <span className="badge bg-light text-maroon border border-maroon">
            {item.category}
          </span>
          {item.isBestseller && (
            <span className="badge bg-maroon text-white">Bestseller</span>
          )}
        </div>

        <h5 className="card-title fw-bold mb-1">{item.name}</h5>
        <small className="text-muted mb-3">{item.servingSize}</small>

        <p className="card-text text-secondary small flex-grow-1">
          {item.description}
        </p>

        <div className="pt-3 mt-3 border-top d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5 text-maroon">
            ₱{item.price.toLocaleString()}
          </span>
          <small className="text-muted">Freshly prepared</small>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;