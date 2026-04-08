import React, { useState } from 'react';
import '../styles/AddProduct.css';

const API_URL = 'https://dummyjson.com';

export default function AddProduct({ onProductAdded }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    brand: '',
    stock: '',
    rating: '',
    discountPercentage: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Demo uchun yangi mahsulotni yaratamiz
      const newProduct = {
        id: Date.now(), // Vaqtinchalik ID
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        category: formData.category,
        brand: formData.brand,
        stock: parseInt(formData.stock),
        rating: parseFloat(formData.rating) || 0,
        discountPercentage: parseFloat(formData.discountPercentage) || 0,
        thumbnail: 'https://via.placeholder.com/300x300?text=Yangi+Mahsulot'
      };

      // Bu yerda aslida API ga POST qilish kerak bo'ladi
      // const response = await fetch(`${API_URL}/products/add`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newProduct)
      // });

      // Demo uchun mahsulot qo'shilganligini bildirish
      setMessage('✅ Yangi mahsulot muvaffaqiyatli qo\'shildi!');

      // Formani tozalash
      setFormData({
        title: '',
        description: '',
        price: '',
        category: '',
        brand: '',
        stock: '',
        rating: '',
        discountPercentage: ''
      });

      // Agar callback berilgan bo'lsa, uni chaqirish
      if (onProductAdded) {
        onProductAdded(newProduct);
      }

    } catch (error) {
      setMessage('❌ Xatolik yuz berdi. Qaytadan urinib ko\'ring.');
      console.error('Mahsulot qo\'shishda xatolik:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <div className="add-product-header">
        <h2>➕ Yangi Mahsulot Qo'shish</h2>
        <p>Mahsulot haqida barcha ma'lumotlarni to'ldiring</p>
      </div>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="title">Mahsulot nomi *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              placeholder="Masalan: iPhone 15 Pro"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Kategoriya *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Kategoriyani tanlang</option>
              <option value="smartphones">Smartfonlar</option>
              <option value="laptops">Noutbuklar</option>
              <option value="tablets">Planshetlar</option>
              <option value="headphones">Quloqchinlar</option>
              <option value="cameras">Kamerlar</option>
              <option value="gaming">O'yinlar</option>
              <option value="home-decoration">Uy bezagi</option>
              <option value="furniture">Mebel</option>
              <option value="tops">Ko'ylaklar</option>
              <option value="womens-dresses">Ayollar kiyimi</option>
              <option value="mens-shirts">Erkaklar kiyimi</option>
              <option value="mens-shoes">Erkaklar poyabzali</option>
              <option value="womens-shoes">Ayollar poyabzali</option>
              <option value="mens-watches">Erkaklar soati</option>
              <option value="womens-watches">Ayollar soati</option>
              <option value="womens-bags">Ayollar sumkasi</option>
              <option value="womens-jewellery">Ayollar zargarlik</option>
              <option value="sunglasses">Quyosh ko'zoynagi</option>
              <option value="automotive">Avtomobil</option>
              <option value="motorcycle">Mototsikl</option>
              <option value="lighting">Yoritish</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="brand">Brend</label>
            <input
              type="text"
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleInputChange}
              placeholder="Masalan: Apple"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Narx ($) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
              min="0"
              step="0.01"
              placeholder="999.99"
            />
          </div>

          <div className="form-group">
            <label htmlFor="stock">Omborda (dona) *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              required
              min="0"
              placeholder="50"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rating">Reyting (0-5)</label>
            <input
              type="number"
              id="rating"
              name="rating"
              value={formData.rating}
              onChange={handleInputChange}
              min="0"
              max="5"
              step="0.1"
              placeholder="4.5"
            />
          </div>

          <div className="form-group">
            <label htmlFor="discountPercentage">Chegirma (%)</label>
            <input
              type="number"
              id="discountPercentage"
              name="discountPercentage"
              value={formData.discountPercentage}
              onChange={handleInputChange}
              min="0"
              max="100"
              step="0.1"
              placeholder="10"
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Tavsif *</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            required
            rows="4"
            placeholder="Mahsulot haqida batafsil ma'lumot..."
          />
        </div>

        {message && (
          <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn-submit"
            disabled={loading}
          >
            {loading ? '⏳ Qo\'shilmoqda...' : '✅ Mahsulotni Qo\'shish'}
          </button>
        </div>
      </form>
    </div>
  );
}