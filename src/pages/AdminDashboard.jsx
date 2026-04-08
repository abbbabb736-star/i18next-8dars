import React, { useState } from 'react';
import '../styles/AdminDashboard.css';
import ProductsList from '../components/ProductsList';
import ProductDetails from '../components/ProductDetails';
import AddProduct from '../components/AddProduct';
import Analytics from '../components/Analytics';

export default function AdminDashboard() {
  const [currentPage, setCurrentPage] = useState('products');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [products, setProducts] = useState([]);

  return (
    <div className="admin-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Admin Panel</h1>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`nav-btn ${currentPage === 'products' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('products');
              setSelectedProductId(null);
            }}
          >
            📦 Mahsulotlar
          </button>
          <button
            className={`nav-btn ${currentPage === 'add-product' ? 'active' : ''}`}
            onClick={() => {
              setCurrentPage('add-product');
              setSelectedProductId(null);
            }}
          >
            ➕ Yangi Mahsulot
          </button>
          <button
            className={`nav-btn ${currentPage === 'analytics' ? 'active' : ''}`}
            onClick={() => setCurrentPage('analytics')}
          >
            📊 Tahlillar
          </button>
        </nav>
      </aside>

      <main className="admin-content">
        {currentPage === 'products' && !selectedProductId ? (
          <ProductsList
            onSelectProduct={setSelectedProductId}
            additionalProducts={products}
          />
        ) : currentPage === 'products' && selectedProductId ? (
          <ProductDetails
            productId={selectedProductId}
            onBack={() => setSelectedProductId(null)}
          />
        ) : currentPage === 'add-product' ? (
          <AddProduct onProductAdded={(newProduct) => {
            setProducts(prev => [...prev, newProduct]);
            setCurrentPage('products');
          }} />
        ) : currentPage === 'analytics' ? (
          <Analytics />
        ) : null}
      </main>
    </div>
  );
}
