import MenuItem from "./MenuItem";

function MenuList({ menuItems, onEdit, onDelete }) {
  if (menuItems.length === 0) {
    return (
      <div className="alert alert-info border-0 shadow-sm">
        Henüz menü ürünü eklenmedi. İlk ürünü formdan ekleyebilirsin.
      </div>
    );
  }

  return (
    <div className="row g-4">
      {menuItems.map((item) => (
        <MenuItem
          key={item.id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MenuList;