import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

const ProductList: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [sortBy, setSortBy] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { addToCart } = useCart();

  const categoryParam = searchParams.get('category');
  const searchParam = searchParams.get('search');

  useEffect(() => {
    let result = [...products];

    if (categoryParam) {
      result = result.filter(p =>
        p.category.toLowerCase() === categoryParam.toLowerCase()
      );
      setSelectedCategory(categoryParam);
    }

    if (searchParam) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(searchParam.toLowerCase())
      );
    }

    setFilteredProducts(result);
  }, [categoryParam, searchParam]);

  const handleSort = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    const value = e.target.value;
    setSortBy(value);
    const sorted = [...filteredProducts];

    if (value === 'price-low') sorted.sort((a, b) => a.price - b.price);
    else if (value === 'price-high') sorted.sort((a, b) => b.price - a.price);
    else if (value === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    else if (value === 'discount') sorted.sort((a, b) => b.discount - a.discount);

    setFilteredProducts(sorted);
  };

  const handleCategoryFilter = (category: string): void => {
    setSelectedCategory(category);
    if (category === 'All') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter(p => p.category === category));
    }
  };

  const uniqueCategories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  return (
    <div className="container py-4">
      {/* Filters Row */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <h5 className="mb-0 fw-bold">
          {selectedCategory === 'All' ? 'All Products' : selectedCategory} 
          <span className="text-muted fs-6 ms-2">({filteredProducts.length} items)</span>
        </h5>

        <div className="d-flex gap-2 flex-wrap">
          {uniqueCategories.map(cat => (
            <button
              key={cat}
              className={`btn btn-sm ${selectedCategory === cat ? 'text-white' : 'btn-outline-secondary'}`}
              style={selectedCategory === cat ? { backgroundColor: '#9b2c8d', borderColor: '#9b2c8d' } : {}}
              onClick={() => handleCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select className="form-select form-select-sm" style={{ width: 'auto' }} value={sortBy} onChange={handleSort}>
          <option value="">Sort By</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="discount">Best Discount</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-search display-1 text-muted"></i>
          <p className="text-muted mt-3">No products found</p>
        </div>
      ) : (
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
          {filteredProducts.map(product => (
            <div key={product.id} className="col">
              <ProductCard product={product} onAddToCart={addToCart} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;