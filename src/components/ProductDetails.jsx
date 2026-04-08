import React, { useState, useEffect } from 'react';
import '../styles/ProductDetails.css';

const API_URL = 'https://dummyjson.com';

export default function ProductDetails({ productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/products/${productId}`);
      if (!response.ok) throw new Error('Mahsulot topilmadi');
      const data = await response.json();
      setProduct(data);
      setError(null);
      setMessage('');
      setSaved(false);
    } catch (err) {
      setError(err.message);
      console.log('API xatosi:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    setMessage('Tahrirlash rejimi ochildi. Endi mahsulot maʼlumotlarini o‘zgartirishingiz mumkin.');
  };

  const handleDelete = () => {
    const confirmDelete = window.confirm('Mahsulotni o‘chirmoqchimisiz?');
    if (confirmDelete) {
      setMessage('Mahsulot muvaffaqiyatli o‘chirildi.');
      onBack();
    }
  };

  const handleSave = () => {
    setSaved(true);
    setMessage('O‘zgartirishlar saqlandi.');
  };

  if (loading) return <div className="product-details"><p>Yuklanmoqda...</p></div>;
  if (error) return <div className="product-details"><p className="error">{error}</p></div>;
  if (!product) return <div className="product-details"><p>Mahsulot topilmadi</p></div>;

  return (
    <div className="product-details">
      <button className="back-btn" onClick={onBack}>← Orqaga</button>

      <div className="details-container">
        <div className="product-header">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.title} className="product-thumbnail" />
          ) : (
            <div className="product-icon">{product.category?.[0]?.toUpperCase() || '📦'}</div>
          )}
          <div className="product-info">
            <h1>{product.title}</h1>
            <p className="category">{product.category}</p>
            <p className="brand">Brend: {product.brand}</p>
          </div>
        </div>

        <div className="details-grid">
          <div className="detail-section">
            <h3>🏷️ Narxi</h3>
            <p className="price">${product.price}</p>
          </div>

          <div className="detail-section">
            <h3>📦 Omborda</h3>
            <p className={product.stock > 0 ? 'in-stock' : 'out-stock'}>
              {product.stock} dona
            </p>
          </div>

          <div className="detail-section">
            <h3>⭐ Reyting</h3>
            <p>{product.rating}/5</p>
          </div>

          <div className="detail-section">
            <h3>🆔 Mahsulot ID</h3>
            <p>{product.id}</p>
          </div>

          <div className="detail-section">
            <h3>🏢 Brend</h3>
            <p>{product.brand || 'N/A'}</p>
          </div>

          <div className="detail-section">
            <h3>🧾 Kategoriya</h3>
            <p>{product.category || 'N/A'}</p>
          </div>

          <div className="detail-section">
            <h3>📅 Diskont</h3>
            <p>{product.discountPercentage || 0}%</p>
          </div>
        </div>

        <div className="description-section">
          <h3>📝 Ta'rif</h3>
          <p>{product.description}</p>
        </div>

        {product.images && product.images.length > 0 && (
          <div className="images-section">
            <h3>🖼️ Rasmlar</h3>
            <div className="images-grid">
              {product.images.map((img, idx) => (
                <img key={idx} src={img} alt={`${product.title} ${idx + 1}`} />
              ))}
            </div>
          </div>
        )}

        {message && <div className={`message-box ${saved ? 'success' : 'info'}`}>{message}</div>}

        <div className="action-buttons">
          <button className="btn btn-primary" onClick={handleEdit}>✏️ Tahrirlash</button>
          <button className="btn btn-secondary" onClick={handleDelete}>🗑️ O'chirish</button>
          <button className="btn btn-success" onClick={handleSave}>💾 Saqlash</button>
        </div>
      </div>
    </div>
  );
}
