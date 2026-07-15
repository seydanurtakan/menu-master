import { useEffect, useState } from "react";

import MenuForm from "../components/MenuForm";
import MenuList from "../components/MenuList";
import StatsCards from "../components/StatsCards";
import { emptyMenuItem } from "../interfaces/menuItem";

function HomePage() {
  const [menuItems, setMenuItems] = useState([]);
  const [formData, setFormData] = useState(emptyMenuItem);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const savedItems = localStorage.getItem("menuItems");

    if (savedItems && JSON.parse(savedItems).length > 0) {
      setMenuItems(JSON.parse(savedItems));
    } else {
      const defaultItems = [
        {
          id: 1,
          name: "Tavuk Burger",
          category: "Ana Yemek",
          price: "220",
          description: "Izgara tavuk, özel sos ve taze yeşillikler.",
        },
        {
          id: 2,
          name: "Çikolatalı Sufle",
          category: "Tatlı",
          price: "140",
          description: "Sıcak çikolatalı sufle ve vanilyalı dondurma.",
        },
        {
          id: 3,
          name: "Limonata",
          category: "İçecek",
          price: "75",
          description: "Taze limon ve nane ile hazırlanan soğuk içecek.",
        },
      ];

      setMenuItems(defaultItems);
      localStorage.setItem("menuItems", JSON.stringify(defaultItems));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("menuItems", JSON.stringify(menuItems));
  }, [menuItems]);

  function handleSubmit(event) {
    event.preventDefault();

    if (editingId) {
      const updatedItems = menuItems.map((item) => {
        if (item.id === editingId) {
          return {
            ...item,
            ...formData,
          };
        }

        return item;
      });

      setMenuItems(updatedItems);
      setEditingId(null);
      setFormData(emptyMenuItem);
      return;
    }

    const newItem = {
      id: Date.now(),
      ...formData,
    };

    setMenuItems([newItem, ...menuItems]);
    setFormData(emptyMenuItem);
  }

  function handleEdit(item) {
    setEditingId(item.id);

    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Bu menü ürününü silmek istediğine emin misin?"
    );

    if (!confirmDelete) {
      return;
    }

    const filteredItems = menuItems.filter((item) => item.id !== id);
    setMenuItems(filteredItems);

    if (editingId === id) {
      setEditingId(null);
      setFormData(emptyMenuItem);
    }
  }

  function handleCancelEdit() {
    setEditingId(null);
    setFormData(emptyMenuItem);
  }

  return (
    <main className="page-wrapper">
      <section className="hero-section text-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-10">
              <span className="badge rounded-pill text-bg-light mb-3">
                Restoran Menü Yönetimi
              </span>

              <h1 className="display-5 fw-bold mb-3">MenuMaster</h1>

              <p className="lead mb-0">
                Restoran menüsündeki ürünleri kolayca ekle, listele, güncelle
                ve yönet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <StatsCards menuItems={menuItems} />

        <div className="row g-4">
          <div className="col-lg-5">
            <MenuForm
              formData={formData}
              setFormData={setFormData}
              onSubmit={handleSubmit}
              isEditing={Boolean(editingId)}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="col-lg-7">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h3 className="mb-1">Menü Listesi</h3>
                <p className="text-muted mb-0">
                  Eklenen ürünleri buradan yönetebilirsin.
                </p>
              </div>
            </div>

            <MenuList
              menuItems={menuItems}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;