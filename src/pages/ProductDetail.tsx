import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [toast, setToast] = useState<boolean>(false);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="container text-center py-5">
        <i className="bi bi-exclamation-circle display-1 text-muted"></i>
        <h4 className="mt-3">Product not found</h4>
        <button className="btn btn-primary mt-3" onClick={() => navigate('/products')}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = (): void => {
    addToCart(product);
    setToast(true);
    setTimeout(() => setToast(false), 2000);
  };

  const handleBuyNow = (): void => {
    addToCart(product);
    navigate('/cart');
  };

  const sizes: string[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="container py-4">
      {toast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 9999 }}>
          <div className="toast show bg-success text-white border-0">
            <div className="toast-body">
              <i className="bi bi-check-circle me-2"></i>Added to cart!
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb */}
      <nav className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <span style={{ cursor: 'pointer', color: '#9b2c8d' }} onClick={() => navigate('/')}>Home</span>
          </li>
          <li className="breadcrumb-item">
            <span style={{ cursor: 'pointer', color: '#9b2c8d' }} onClick={() => navigate('/products')}>Products</span>
          </li>
          <li className="breadcrumb-item active">{product.name}</li>
        </ol>
      </nav>

      <div className="row g-4">
        {/* Image */}
        <div className="col-md-5">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded-3 shadow"
            style={{ maxHeight: '500px', width: '100%', objectFit: 'cover' }}
          />
        </div>

        {/* Details */}
        <div className="col-md-7">
          <h3 className="fw-bold">{product.name}</h3>
          <p className="text-muted mb-2">By {product.seller}</p>

          <div className="d-flex align-items-center gap-2 mb-3">
            <span className="badge bg-success fs-6">
              <i className="bi bi-star-fill me-1"></i>{product.rating}
            </span>
            <span className="text-muted">({product.reviews.toLocaleString()} reviews)</span>
          </div>

          <div className="d-flex align-items-center gap-3 mb-3">
            <h3 className="fw-bold mb-0">₹{product.price}</h3>
            <span className="text-muted text-decoration-line-through fs-5">₹{product.originalPrice}</span>
            <span className="badge text-white" style={{ backgroundColor: '#9b2c8d' }}>
              {product.discount}% OFF
            </span>
          </div>

          {product.freeDelivery && (
            <div className="alert alert-success py-2 d-inline-flex align-items-center gap-2 mb-3">
              <i className="bi bi-truck"></i>
              <span>Free Delivery Available</span>
            </div>
          )}

          {/* Size Selector */}
          <div className="mb-4">
            <p className="fw-semibold mb-2">Select Size:</p>
            <div className="d-flex gap-2 flex-wrap">
              {sizes.map(size => (
                <button
                  key={size}
                  className={`btn btn-sm ${selectedSize === size ? 'text-white' : 'btn-outline-secondary'}`}
                  style={selectedSize === size ? { backgroundColor: '#9b2c8d', borderColor: '#9b2c8d' } : {}}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <p className="text-muted mb-4">{product.description}</p>

          <div className="d-flex gap-3">
            <button
              className="btn btn-lg flex-grow-1 fw-semibold"
              style={{ border: '2px solid #9b2c8d', color: '#9b2c8d' }}
              onClick={handleAddToCart}
            >
              <i className="bi bi-cart-plus me-2"></i>Add to Cart
            </button>
            <button
              className="btn btn-lg flex-grow-1 fw-semibold text-white"
              style={{ backgroundColor: '#9b2c8d' }}
              onClick={handleBuyNow}
            >
              <i className="bi bi-lightning-fill me-2"></i>Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;