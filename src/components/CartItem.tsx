import React from 'react';
import type { CartItemProps } from '../types';

const CartItemComponent: React.FC<CartItemProps> = ({ item, onRemove, onQuantityChange }) => {
  const handleRemove = (): void => {
    onRemove(item.product.id);
  };

  const handleIncrease = (): void => {
    onQuantityChange(item.product.id, item.quantity + 1);
  };

  const handleDecrease = (): void => {
    onQuantityChange(item.product.id, item.quantity - 1);
  };

  return (
    <div className="card mb-3 border-0 shadow-sm">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-3 col-md-2">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="img-fluid rounded"
              style={{ height: '80px', objectFit: 'cover' }}
            />
          </div>

          <div className="col-5 col-md-6">
            <h6 className="mb-1 fw-semibold">{item.product.name}</h6>
            <small className="text-muted">{item.product.seller}</small>
            <div className="mt-1">
              <span className="fw-bold">₹{item.product.price}</span>
              <span className="text-muted text-decoration-line-through ms-2 small">
                ₹{item.product.originalPrice}
              </span>
            </div>
            {item.product.freeDelivery && (
              <small className="text-success">
                <i className="bi bi-truck me-1"></i>Free Delivery
              </small>
            )}
          </div>

          <div className="col-4 col-md-4 text-end">
            <div className="d-flex align-items-center justify-content-end gap-2 mb-2">
              <button className="btn btn-outline-secondary btn-sm" onClick={handleDecrease}>
                <i className="bi bi-dash"></i>
              </button>
              <span className="fw-bold px-2">{item.quantity}</span>
              <button className="btn btn-outline-secondary btn-sm" onClick={handleIncrease}>
                <i className="bi bi-plus"></i>
              </button>
            </div>
            <div className="fw-bold text-primary mb-2">
              ₹{item.product.price * item.quantity}
            </div>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleRemove}
            >
              <i className="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItemComponent;