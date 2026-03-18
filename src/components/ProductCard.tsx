import React from 'react';
import { Link } from 'react-router-dom';
import type { ProductCardProps } from '../types';

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const handleAddToCart = (e: React.MouseEvent): void => {
    e.preventDefault();
    onAddToCart(product);
  };

  return (
    <div className="card h-100 border-0 shadow-sm product-card">
      <Link to={`/product/${product.id}`} className="text-decoration-none">
        <div className="position-relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="card-img-top"
            style={{ height: '220px', objectFit: 'cover', transition: 'transform 0.3s' }}
          />
          <span className="position-absolute top-0 start-0 badge m-2"
            style={{ backgroundColor: '#9b2c8d' }}>
            {product.discount}% OFF
          </span>
          {product.freeDelivery && (
            <span className="position-absolute bottom-0 start-0 badge bg-success m-2">
              <i className="bi bi-truck me-1"></i>Free Delivery
            </span>
          )}
        </div>

        <div className="card-body p-2">
          <p className="card-text text-dark mb-1 fw-semibold"
            style={{ fontSize: '0.9rem', height: '40px', overflow: 'hidden' }}>
            {product.name}
          </p>

          <div className="d-flex align-items-center gap-1 mb-1">
            <span className="badge bg-success" style={{ fontSize: '0.75rem' }}>
              <i className="bi bi-star-fill me-1"></i>{product.rating}
            </span>
            <small className="text-muted">({product.reviews.toLocaleString()})</small>
          </div>

          <div className="d-flex align-items-center gap-2">
            <span className="fw-bold text-dark">₹{product.price}</span>
            <span className="text-muted text-decoration-line-through" style={{ fontSize: '0.8rem' }}>
              ₹{product.originalPrice}
            </span>
          </div>

          <small className="text-muted">{product.seller}</small>
        </div>
      </Link>

      <div className="card-footer border-0 bg-white p-2">
        <button
          className="btn btn-outline-primary w-100 btn-sm fw-semibold"
          style={{ borderColor: '#9b2c8d', color: '#9b2c8d' }}
          onClick={handleAddToCart}
        >
          <i className="bi bi-cart-plus me-2"></i>Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;