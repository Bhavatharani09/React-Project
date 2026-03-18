import React from 'react';
import type { CategoryCardProps } from '../types';

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const handleClick = (): void => {
    onClick(category.name);
  };

  return (
    <div
      className="text-center cursor-pointer"
      onClick={handleClick}
      style={{ cursor: 'pointer' }}
    >
      <div
        className="rounded-circle overflow-hidden mx-auto mb-2 border border-3"
        style={{ width: '80px', height: '80px', borderColor: '#9b2c8d' }}
      >
        <img
          src={category.image}
          alt={category.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <small className="fw-semibold text-dark">{category.name}</small>
    </div>
  );
};

export default CategoryCard;