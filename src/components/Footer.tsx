import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="text-white pt-5 pb-3 mt-5" style={{ backgroundColor: '#cdb1b1' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-md-3">
            <h5 className="fw-bold mb-3">
              <i className="bi bi-bag-heart-fill me-2" style={{ color: '#9b2c8d' }}></i>
              Meesho
            </h5>
            <p className="text-muted small">
              India's #1 social commerce platform. Shop the latest fashion and lifestyle products.
            </p>
            <div className="d-flex gap-3">
              <i className="bi bi-facebook fs-5" style={{ cursor: 'pointer', color: '#9b2c8d' }}></i>
              <i className="bi bi-instagram fs-5" style={{ cursor: 'pointer', color: '#9b2c8d' }}></i>
              <i className="bi bi-twitter-x fs-5" style={{ cursor: 'pointer', color: '#9b2c8d' }}></i>
              <i className="bi bi-youtube fs-5" style={{ cursor: 'pointer', color: '#9b2c8d' }}></i>
            </div>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              {['Women', 'Men', 'Kids', 'Home & Kitchen', 'Electronics'].map(item => (
                <li key={item} className="mb-2">
                  <Link to={`/products?category=${item}`} className="text-muted text-decoration-none small">
                    <i className="bi bi-chevron-right me-1"></i>{item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Help & Support</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2"><i className="bi bi-question-circle me-2"></i>FAQs</li>
              <li className="mb-2"><i className="bi bi-headset me-2"></i>Customer Support</li>
              <li className="mb-2"><i className="bi bi-truck me-2"></i>Track Order</li>
              <li className="mb-2"><i className="bi bi-arrow-return-left me-2"></i>Returns Policy</li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold mb-3">Contact Us</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2"><i className="bi bi-envelope me-2"></i>support@meesho.com</li>
              <li className="mb-2"><i className="bi bi-telephone me-2"></i>1800-123-4567</li>
              <li className="mb-2"><i className="bi bi-geo-alt me-2"></i>Bangalore, India</li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary mt-4" />
        <div className="d-flex flex-wrap justify-content-between align-items-center">
          <small className="text-muted">© 2024 Meesho Clone. All rights reserved.</small>
          <div className="d-flex gap-3">
            <small className="text-muted" style={{ cursor: 'pointer' }}>Privacy Policy</small>
            <small className="text-muted" style={{ cursor: 'pointer' }}>Terms of Use</small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;