import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import Banner from '../components/Banner';
import { products, categories } from '../data/mockData';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [toast, setToast] = useState<boolean>(false);

  const handleAddToCart = (product: Product): void => {
    addToCart(product);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const handleCategoryClick = (categoryName: string): void => {
    navigate(`/products?category=${categoryName}`);
  };

  return (
    <div>
      {/* Toast */}
      {toast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className="toast show bg-success text-white border-0">
            <div className="toast-body">
              <i className="bi bi-check-circle me-2"></i>Added to cart!
            </div>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="container-fluid px-3 px-md-5 py-4">
        <Banner
          title="Up to 70% OFF"
          subtitle="Shop the latest trends in Fashion & Lifestyle"
          buttonText="Shop Now"
          bgColor="linear-gradient(135deg, #9b2c8d, #e91e63)"
        />

        {/* Categories */}
        <div className="mb-4">
          <h5 className="fw-bold mb-3">Shop by Category</h5>
          <div className="d-flex gap-4 overflow-auto pb-2">
            {categories.map(cat => (
              <div key={cat.id} style={{ minWidth: '90px' }}>
                <CategoryCard category={cat} onClick={handleCategoryClick} />
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">🔥 Trending Products</h5>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => navigate('/products')}
            >
              View All <i className="bi bi-arrow-right ms-1"></i>
            </button>
          </div>
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
            {products.slice(0, 8).map(product => (
              <div key={product.id} className="col">
                <ProductCard product={product} onAddToCart={handleAddToCart} />
              </div>
            ))}
          </div>
        </div>

        {/* Second Banner */}
        <Banner
          title="Free Delivery on First Order"
          subtitle="Download the app and get exclusive deals"
          buttonText="Explore Deals"
          bgColor="linear-gradient(135deg, #4a90d9, #1565c0)"
        />
      </div>
    </div>
  );
};

export default Home;