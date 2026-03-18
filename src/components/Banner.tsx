import React from 'react';
import type { BannerProps } from '../types';
import { useNavigate } from 'react-router-dom';

const Banner: React.FC<BannerProps> = ({ title, subtitle, buttonText, bgColor }) => {
  const navigate = useNavigate();

  const handleClick = (): void => {
    navigate('/products');
  };

  return (
    <div
      className="rounded-3 p-4 p-md-5 text-white mb-4"
      style={{ background: bgColor, minHeight: '200px' }}
    >
      <div className="row align-items-center">
        <div className="col-md-8">
          <h2 className="fw-bold display-6">{title}</h2>
          <p className="lead">{subtitle}</p>
          <button
            className="btn btn-light fw-bold px-4 py-2"
            onClick={handleClick}
          >
            {buttonText} <i className="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
        <div className="col-md-4 text-center d-none d-md-block">
          <i className="bi bi-bag-heart display-1 opacity-50"></i>
        </div>
      </div>
    </div>
  );
};

export default Banner;