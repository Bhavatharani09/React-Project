import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { NavbarProps } from '../types';

const Navbar: React.FC<NavbarProps> = ({ cartCount, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent): void => {
    e.preventDefault();
    onSearch(searchQuery);
    navigate(`/products?search=${searchQuery}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchQuery(e.target.value);
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top" style={{ backgroundColor: '#9b2c8d' }}>
      <div className="container-fluid px-3">
        {/* Logo */}
        <Link className="navbar-brand text-white fw-bold fs-3" to="/">
          <i className="bi bi-bag-heart-fill me-2"></i>
          Meesho
        </Link>

        {/* Search Bar */}
        <form className="d-flex flex-grow-1 mx-3" onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Try Saree, Kurti, Shoes..."
              value={searchQuery}
              onChange={handleSearchChange}
            />
            <button className="btn btn-light" type="submit">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </form>

        {/* Nav Icons */}
        <div className="d-flex align-items-center gap-3">
          <Link to="/profile" className="text-white text-decoration-none text-center d-none d-md-block">
            <i className="bi bi-person-circle fs-5 d-block"></i>
            <small>Profile</small>
          </Link>

          <Link to="/cart" className="text-white text-decoration-none text-center position-relative">
            <i className="bi bi-cart3 fs-5 d-block"></i>
            <small>Cart</small>
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cartCount}
              </span>
            )}
          </Link>

          <Link to="/login" className="text-white text-decoration-none text-center d-none d-md-block">
            <i className="bi bi-box-arrow-in-right fs-5 d-block"></i>
            <small>Login</small>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;