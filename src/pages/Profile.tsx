import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();

  const menuItems = [
    { icon: 'bi-bag-check', label: 'My Orders', badge: '2' },
    { icon: 'bi-heart', label: 'Wishlist', badge: '5' },
    { icon: 'bi-geo-alt', label: 'Saved Addresses', badge: '' },
    { icon: 'bi-credit-card', label: 'Payment Methods', badge: '' },
    { icon: 'bi-bell', label: 'Notifications', badge: '3' },
    { icon: 'bi-gear', label: 'Settings', badge: '' },
    { icon: 'bi-question-circle', label: 'Help & Support', badge: '' },
    { icon: 'bi-box-arrow-right', label: 'Logout', badge: '' },
  ];

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Profile Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center p-4 rounded-4">
            <div
              className="rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center text-white fs-1 fw-bold"
              style={{ width: '100px', height: '100px', backgroundColor: '#9b2c8d' }}
            >
              R
            </div>
            <h5 className="fw-bold">Rajan Kumar</h5>
            <p className="text-muted">+91 98765 43210</p>
            <p className="text-muted">rajan@example.com</p>
            <button
              className="btn btn-outline-primary btn-sm mt-2"
              style={{ borderColor: '#9b2c8d', color: '#9b2c8d' }}
            >
              <i className="bi bi-pencil me-1"></i>Edit Profile
            </button>
          </div>

          {/* Stats */}
          <div className="card border-0 shadow-sm mt-3 rounded-4">
            <div className="card-body">
              <div className="row text-center g-0">
                <div className="col-4 border-end">
                  <h5 className="fw-bold mb-0" style={{ color: '#9b2c8d' }}>12</h5>
                  <small className="text-muted">Orders</small>
                </div>
                <div className="col-4 border-end">
                  <h5 className="fw-bold mb-0" style={{ color: '#9b2c8d' }}>{getTotalItems()}</h5>
                  <small className="text-muted">Cart</small>
                </div>
                <div className="col-4">
                  <h5 className="fw-bold mb-0" style={{ color: '#9b2c8d' }}>5</h5>
                  <small className="text-muted">Wishlist</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="list-group list-group-flush rounded-4">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  className="list-group-item list-group-item-action d-flex align-items-center justify-content-between py-3 border-0"
                  onClick={() => item.label === 'Logout' && navigate('/')}
                >
                  <div className="d-flex align-items-center gap-3">
                    <i className={`bi ${item.icon} fs-5`} style={{ color: '#9b2c8d' }}></i>
                    <span>{item.label}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    {item.badge && (
                      <span className="badge rounded-pill" style={{ backgroundColor: '#9b2c8d' }}>
                        {item.badge}
                      </span>
                    )}
                    <i className="bi bi-chevron-right text-muted"></i>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;