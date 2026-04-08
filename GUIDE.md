# 📖 Foydalanish Ko'rsatmasi - Admin Panel

## 🎯 Asosiy Sahifalar

### 1️⃣ Mahsulotlar Sahifasi

**Joylashvi**: Sidebarda "📦 Mahsulotlar" tugmasi

#### Nima qilish mumkin:
- ✅ Barcha mahsulotlar ro'yxatini ko'rish
- 🔍 Mahsulot nomi bo'yicha qidirish
- 📋 Har bir mahsulotning asosiy ma'lumotlarini ko'rish:
  - Mahsulot nomi
  - Narxi (so'mda)
  - Kategoriyasi
  - Ombordagi miqdori
- 🔗 "Batafsil ko'rish" tugmasini bosganda tanlangan mahsulotning to'liq ma'lumotini ko'rish

#### Masallar va Yechimlar:
- **Masala**: Mahsulotlar ko'rinmayapti?
  - **Yechim**: "🔄 Yangilash" tugmasini bosing
- **Masala**: Qidirish ishlayatmagani?
  - **Yechim**: Mahsulot nomini to'liq yozing

---

### 2️⃣ Mahsulot Batafsillari Sahifasi

**Joylashvi**: Mahsulotlar ro'yxatidan mahsulotni tanlagandan keyin

#### Ma'lumotlar:
- 📦 Mahsulot nomi va kategoriyasi
- 💵 Narx (so'mda)
- 📊 Ombordagi miqdor
- ⭐ Reyting va sharhlar soni
- 🏷️ SKU (Stok kodı)
- ⚖️ Og'irligi
- 📐 O'lchamlari
- 🏢 Etuvchi nomi
- 📅 Yangilangan sana
- 📝 Mahsulot ta'rifi

#### Tugmalar:
- ✏️ **Tahrirlash** - Mahsulot ma'lumotlarini o'zgartirish
- 🗑️ **O'chirish** - Mahsulotni bazadan o'chirish
- 💾 **Saqlash** - O'zgartirilgan ma'lumotlarni saqlash
- ← **Orqaga** - Mahsulotlar ro'yxatiga qaytish

---

### 3️⃣ Tahlillar Dashboard

**Joylashvi**: Sidebarda "📊 Tahlillar" tugmasi

#### KPI Kartalar (Asosiy Ko'rsatkich):
1. **📦 Jami Mahsulotlar** - Barcha mavjud mahsulotlar soni
2. **💵 Jami Daromad** - Umumiy sotish daromadi (millionlarda)
3. **🛍️ Jami Sotishlar** - Jami sotish soni
4. **💰 O'rtacha Buyurtma** - Bir buyurtmadagi o'rtacha summa

#### Grafiklari:
- **📈 Oylik Savdo Trendelari** - Bar diagramma
  - Oylar bo'yicha sotish miqdori
  - Eng yuqori bar eng ko'p sotuv
- **📂 Kategoriya Bo'yicha Taqsimot** - Progress barlar
  - Har kategoriyadagi foiz
  - Sotiluv miqdori
- **📋 So'nggi Buyurtmalar Jadvali**
  - Buyurtma ID
  - Sana
  - Summa
  - Holati (Yangi, Jarayonda, Tayyorlandi, Yetkazildi, Bekor qilindi)

---

## 🎮 Navigatsiya

### Sidebarda Harakat Qilish:
```
┌─────────────────────┐
│   Admin Panel 🎁    │
├─────────────────────┤
│ 📦 Mahsulotlar      │ ← Tugmasini bosing
├─────────────────────┤
│ 📊 Tahlillar        │ ← Tugmasini bosing
└─────────────────────┘
```

### Mahsulotlar Sahifasida:
1. Qidiruv maydoniga mahsulot nomi yozing
2. Tavsiya etilgan mahsulot kartasini bosganbosing "Batafsil ko'rish"
3. Bu sizni Batafsil sahifasiga olib boradi

### Batafsil Sahifasida:
1. Ma'lumotlarni o'qing
2. Tahrirlash, o'chirish yoki saqlash amallarini bajaring
3. "Orqaga" tugmasini bosing Mahsulotlar sahifasiga qaytish uchun

---

## 💡 Foydalanish Masallarining Yechimlari

### Q1: Mahsulot qidiruv ishlayatmagani?
**A**: Mahsulot nomini to'liq yoki qisman yozing. Qidirish real-time ishlaydi.

### Q2: Yangi mahsulot qo'shish mumkinmi?
**A**: Shu vaqtda demo versiyada qo'shish imkoniyati yo'q, lekin "Tahrirlash" tugmasi orqali mavjud mahsulotni o'zgartirish mumkin.

### Q3: Reyting qanday hisoblayotgan?
**A**: Reyting sharhlar asosida hisoblayotgan (1-5 ball).

### Q4: Ombor miqdorini o'zgartirish mumkinmi?
**A**: Ha, Mahsulot Batafsillari sahifasida "Tahrirlash" tugmasini bosib o'zgartirish mumkin.

### Q5: Tahlillar qayni vaqtda yangilayotgan?
**A**: "🔄 Yangilash" tugmasini bosishda API dan yangi ma'lumot olinadi.

---

## 🔧 Sozlash

### API URL o'zgartirish:
Agar faqli API URL bo'lsa, `src/config/api.js` faylidagi `BASE_URL` o'zgartiring:

```javascript
export const API_CONFIG = {
  BASE_URL: 'https://sizning-api-url.com',
  // ...
};
```

### Demo Ma'lumotlardan Foydalanish:
Agar API mavjud bo'lmasa, loyiha avtomatik ravishda demo ma'lumotlar bilan ishlaydi.

---

## 📱 Mobil/Planshet Cihazda Ishlash

- Sidebar yuqorida ko'rinadi
- Navigatsiya tugmalari gorizontal joylashadi
- Mahsulotlar ro'yxati bir ustundan ko'rinadi
- Barcha funktsiyalar ishlaydi

---

## 🎨 Ranglar va Ikonkalar

- 🟣 **Qora rangi**: Asosiy rang (sidebar, tugmalar)
- ⚪ **Oq rangi**: Matni
- 💜 **Shandali**: Gradiyent (background)
- 🟢 **Yashil**: Musbat holat (Yetkazildi)
- 🟠 **Apelsin**: Jarayonda holat
- 🔴 **Qizil**: Salbiy holat (Bekor qilindi)

---

## ✅ Eng Yoqtirgan Funksiyalar

1. **🔍 Qidirush** - Tezda mahsulot topish
2. **📊 Tahlillar Dashboard** - Biznesni monitoring qilish
3. **⭐ Reyting va Sharhlar** - Mahsulot sifatini bilish
4. **📱 Responziv Dizayn** - Hamma qurilmada ishlash

---

**Ehtiyoj bo'lsa, yuqoridagi masalalarni o'qib chiqing yoki README.md fayllida ko'proq ma'lumot olishingiz mumkin!**
