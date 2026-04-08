# 📊 Admin Panel - Mahsulotlar Boshqarish Tizimi

**Uzbek tilida:** Bu loyiha **backend API** dan ma'lumot olib, **admin panelida** mahsulotlarni, ularning batafsil ma'lumotlarini va biznes tahlillarini ko'rsatadigan to'liq veb ilovasiga ega.

## ✨ Xususiyatlar

### 1. **Mahsulotlar Ro'yxati** 📦
- Backend API dan barcha mahsulotlarni olish
- Mahsulot qidirish/filtrlash
- Har bir mahsulot uchun asosiy ma'lumot ko'rsatish (nom, narx, kategoriya, ombordagi miqdor)
- Mahsulot tanlash va batafsil ma'lumotini ko'rish

### 2. **Mahsulot Batafsillari** 🔍
- Tanlangan mahsulot haqida to'liq ma'lumot ko'rsatish
- SKU, og'irlik, o'lchamlar, etuvchi, reyting
- Tahrirlash, o'chirish, saqlash tugmalari
- Backend API dan `/products/:id` orqali ma'lumot olish

### 3. **Tahlillar Dashboard** 📈
- **KPI kartalar**: Jami mahsulotlar, daromad, sotishlar, o'rtacha buyurtma
- **Oylik savdo trendelari**: Grafik orqali ko'rsatish
- **Kategoriya bo'yicha taqsimot**: Foizli ko'rsatish
- **So'nggi buyurtmalar jadvali**: Buyurtma holati bilan

### 4. **Admin Panel Interfeysi** 🎨
- Sidebar navigatsiya
- Gradiyent dizayni
- Responziv dizayn (mobil, planshet, desktopda)
- Emoji ikonkalar

## 🚀 Boshlash

### O'rnatish
```bash
npm install
```

### Ishga tushurish
```bash
npm run dev
```

Loyiha `http://localhost:5175` da ochiladi (yoki boshqa port)

### Tayyorlanish
```bash
npm run build
```

## 📁 Loyiha Strukturasi

```
src/
├── pages/
│   └── AdminDashboard.jsx       # Admin panel asosiy sahifasi
├── components/
│   ├── ProductsList.jsx         # Mahsulotlar ro'yxati
│   ├── ProductDetails.jsx       # Mahsulot batafsillari
│   └── Analytics.jsx            # Dashboard tahlillar
├── styles/
│   ├── AdminDashboard.css
│   ├── ProductsList.css
│   ├── ProductDetails.css
│   └── Analytics.css
├── App.jsx
└── App.css
```

## 🔗 API Integration

Loyiha quyidagi API endpoints bilan ishlaydi:

- `GET /products` - Barcha mahsulotlar
- `GET /products/:id` - Ma'lum bir mahsulot batafsillari

**API URL**: `https://dummyjson.com` (DummyJSON)

> **Xususiyat**: Loyiha DummyJSON API dan real ma'lumotlarni oladi

## 🎯 Asosiy Funksiyalar

| Sahifa | Sharh |
|--------|-------|
| **Mahsulotlar** | Mahsulotlar ro'yxati va qidirish |
| **Mahsulot Tafsiloti** | Tanlangan mahsulotning to'liq ma'lumoti |
| **Tahlillar** | Biznes ko'rsatkich va grafiklari |

## 🎨 Dizayn

- **Ranglari**: Shandali va qora (Purple gradient)
- **Shriftlar**: System fonts (optimal o'qishi)
- **Animatsiyalar**: Smooth transitions va hover effektlari
- **Responsive**: Hamma ekranda optimal ko'rinish

## 📱 Responzivlik

- Desktopga optimallashtirilgan
- Plansheta mos
- Mobil qurilmalarda ishlaydi

## 🛠️ Texnologiyalar

- **React** - Frontend kutubxonasi
- **Vite** - Build tool
- **CSS3** - Styling
- **Fetch API** - Backend bilan aloqa

## 📝 Litsenziya

Ushbu loyiha shaxsiy foydalanish uchun mo'ljallangan.
