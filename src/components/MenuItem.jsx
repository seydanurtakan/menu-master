function MenuItem({ item, onEdit, onDelete }) {
  return (
    <div className="col-md-6">
      <div className="card h-100 shadow-sm border-0 menu-card">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <span className="badge text-bg-warning">{item.category}</span>
            <strong className="text-primary">{item.price} TL</strong>
          </div>

          <h5 className="card-title">{item.name}</h5>

          <p className="card-text text-muted flex-grow-1">
            {item.description}
          </p>

          <div className="d-flex gap-2 mt-3">
            <button
              type="button"
              className="btn btn-sm btn-outline-primary w-50"
              onClick={() => onEdit(item)}
            >
              Düzenle
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger w-50"
              onClick={() => onDelete(item.id)}
            >
              Sil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuItem;