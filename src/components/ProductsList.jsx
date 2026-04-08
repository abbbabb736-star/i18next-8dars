import React, { useState, useEffect } from 'react';
import '../styles/ProductsList.css';

const API_URL = 'https://dummyjson.com';

export default function ProductsList({ onSelectProduct, additionalProducts = [] }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/products?limit=15`);
      if (!response.ok) throw new Error('Ma\'lumot olishda xato');
      const data = await response.json();
      setProducts(data.products || []);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.log('API xatosi:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectProduct = (id) => {
    if (typeof onSelectProduct === 'function') onSelectProduct(id);
  };

  const filteredProducts = [...products, ...additionalProducts].filter(product =>
    product.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="products-container"><p>Yuklanmoqda...</p></div>;

  return (
    <div className="products-container">
      <div className="products-header">
        <h2>Mahsulotlar Ro'yxati ({filteredProducts.length})</h2>
        <button className="refresh-btn" onClick={fetchProducts}>🔄 Yangilash</button>
      </div>

      <input
        type="text"
        placeholder="Mahsulot qidirish..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {error && <div className="error-message">API xatosi: {error}</div>}

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => handleSelectProduct(product.id)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => { if (e.key === 'Enter') handleSelectProduct(product.id); }}
            >
              <div className="product-image">
                {product.thumbnail ? (
                  <img src={product.thumbnail} alt={product.title} />
                ) : (
                  <div className="placeholder">{product.category?.[0]?.toUpperCase() || '📦'}</div>
                )}
              </div>
              <h3>{product.title}</h3>
              <p className="product-price">${product.price}</p>
              <p className="product-category">{product.category}</p>
              <p className="product-stock">Omborda: {product.stock} dona</p>
              <p className="product-rating">⭐ {product.rating}/5</p>
              <button
                className="view-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectProduct(product.id);
                }}
              >
                Batafsil ko'rish
              </button>
            </div>
          ))
        ) : (
          <p className="no-products">Mahsulot topilmadi</p>
        )}
      </div>
    </div>
  );
}
