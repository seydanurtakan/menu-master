function StatsCards({ menuItems }) {
  const totalItems = menuItems.length;

  const totalPrice = menuItems.reduce((total, item) => {
    return total + Number(item.price);
  }, 0);

  const averagePrice =
    totalItems === 0 ? 0 : Math.round(totalPrice / totalItems);

  const categories = new Set(menuItems.map((item) => item.category));

  return (
    <div className="row g-3 mb-4">
      <div className="col-md-4">
        <div className="card border-0 shadow-sm stat-card">
          <div className="card-body">
            <p className="text-muted mb-1">Toplam Ürün</p>
            <h3 className="mb-0">{totalItems}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow-sm stat-card">
          <div className="card-body">
            <p className="text-muted mb-1">Kategori Sayısı</p>
            <h3 className="mb-0">{categories.size}</h3>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card border-0 shadow-sm stat-card">
          <div className="card-body">
            <p className="text-muted mb-1">Ortalama Fiyat</p>
            <h3 className="mb-0">{averagePrice} TL</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;