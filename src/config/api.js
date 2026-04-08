// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://dummyjson.com',
  ENDPOINTS: {
    PRODUCTS: '/products',
    PRODUCT_DETAILS: (id) => `/products/${id}`,
    ANALYTICS: '/products', // Tahlillar uchun barcha products
  },
  TIMEOUT: 5000, // 5 seconds
};

// Default Demo Data (used when API is unavailable)
export const DEMO_PRODUCTS = [
  {
    id: 1,
    name: 'Mahsulot 1',
    price: 50000,
    category: 'Elektronika',
    stock: 15,
    description: 'Berkamayotgan mahsulot',
  },
  {
    id: 2,
    name: 'Mahsulot 2',
    price: 75000,
    category: 'Kitob',
    stock: 8,
    description: 'Ko\'k sotilgan mahsulot',
  },
  {
    id: 3,
    name: 'Mahsulot 3',
    price: 120000,
    category: 'Moda',
    stock: 25,
    description: 'Eng yangi kolleksiya',
  },
];
