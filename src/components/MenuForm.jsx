import { categoryOptions } from "../interfaces/menuItem";

function MenuForm({
  formData,
  setFormData,
  onSubmit,
  isEditing,
  onCancelEdit,
}) {
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">
        <h4 className="card-title mb-3">
          {isEditing ? "Menü Ürününü Güncelle" : "Yeni Menü Ürünü Ekle"}
        </h4>

        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Ürün Adı</label>
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Örn: Tavuk Burger"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Kategori</label>
              <select
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Fiyat</label>
              <input
                type="number"
                name="price"
                className="form-control"
                placeholder="Örn: 250"
                value={formData.price}
                onChange={handleChange}
                min="1"
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Açıklama</label>
              <input
                type="text"
                name="description"
                className="form-control"
                placeholder="Kısa ürün açıklaması"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary">
              {isEditing ? "Güncelle" : "Ekle"}
            </button>

            {isEditing && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelEdit}
              >
                Vazgeç
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default MenuForm;