# MenuMaster - Restoran Menü Yönetim Sistemi

MenuMaster, ReactJS ile geliştirilmiş bir restoran menü yönetim uygulamasıdır. Kullanıcılar menü ürünlerini ekleyebilir, listeleyebilir, güncelleyebilir ve silebilir. Eklenen ürünler LocalStorage üzerinde saklanır, bu sayede sayfa yenilense bile veriler kaybolmaz.

## Projenin Amacı

Bu proje, Web Geliştirme / JavaScript eğitimi kapsamında hazırlanmıştır. Amaç; HTML, CSS, JavaScript ve ReactJS temellerini kullanarak gerçek bir frontend uygulaması geliştirmektir.

## Kullanılan Teknolojiler

- ReactJS
- Vite
- JavaScript
- HTML
- CSS
- Bootstrap 5
- LocalStorage

## Özellikler

- Menü ürünü ekleme
- Menü ürünlerini listeleme
- Menü ürünü güncelleme
- Menü ürünü silme
- LocalStorage ile veri saklama
- Bootstrap 5 ile responsive tasarım
- Component tabanlı proje yapısı
- Sayfa ve component klasörleme yapısı

## Proje Klasör Yapısı

```text
src/
├── components/
│   ├── MenuForm.jsx
│   ├── MenuItem.jsx
│   ├── MenuList.jsx
│   └── StatsCards.jsx
├── interfaces/
│   └── menuItem.js
├── pages/
│   └── HomePage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## CRUD İşlemleri

Projede aşağıdaki temel işlemler bulunmaktadır:

```text
Ekleme    → Yeni menü ürünü eklenir.
Listeleme → Menü ürünleri kart yapısında listelenir.
Güncelleme → Var olan ürün düzenlenir.
Silme     → Menü ürünü listeden silinir.
```

## Kurulum ve Çalıştırma

Projeyi bilgisayarınıza indirdikten sonra terminalde proje klasörüne girin:

```bash
cd menu-master
```

Bağımlılıkları yükleyin:

```bash
npm install
```

Projeyi çalıştırın:

```bash
npm run dev
```

Tarayıcıda açın:

```text
http://localhost:5173/
```

## Ekran Görüntüleri

### Ana Sayfa

![Ana Sayfa](screenshots/home_screen.png)

### Güncelleme Modu

![Güncelleme Modu](screenshots/edit_mode_screen.png)

## Not

Bu proje eğitim amacıyla geliştirilmiştir. Gerçek bir restoran sistemi değildir. Veriler tarayıcının LocalStorage alanında saklanmaktadır.