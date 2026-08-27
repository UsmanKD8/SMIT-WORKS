import React from 'react';
import './FilterSidebar.css';

const FilterSidebar = ({
  categories,
  selectedCategory,
  onSelectCategory,
  maxPrice,
  priceLimit,
  onChangePrice,
  sortBy,
  onChangeSort,
  onResetFilters
}) => {
  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <h3><span className="app-icon icon-sliders" aria-hidden="true"></span> Filters</h3>
        <button className="reset-btn" onClick={onResetFilters}>Reset All</button>
      </div>

      {/* Category Filter */}
      <div className="filter-section">
        <h4>Categories</h4>
        <div className="category-list">
          <label className="radio-label">
            <input
              type="radio"
              name="category"
              value="all"
              checked={selectedCategory === 'all'}
              onChange={() => onSelectCategory('all')}
            />
            <span>All Categories</span>
          </label>
          {categories.map((cat) => (
            <label key={cat} className="radio-label">
              <input
                type="radio"
                name="category"
                value={cat}
                checked={selectedCategory === cat}
                onChange={() => onSelectCategory(cat)}
              />
              <span className="cat-name">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="filter-section">
        <div className="price-header">
          <h4>Max Price</h4>
          <span className="price-tag">${priceLimit}</span>
        </div>
        <input
          type="range"
          min="0"
          max={maxPrice || 1000}
          value={priceLimit}
          onChange={(e) => onChangePrice(Number(e.target.value))}
          className="price-slider"
        />
        <div className="range-bounds">
          <span>$0</span>
          <span>${maxPrice}</span>
        </div>
      </div>

      {/* Sort By Filter */}
      <div className="filter-section">
        <h4>Sort By</h4>
        <select value={sortBy} onChange={(e) => onChangeSort(e.target.value)} className="sort-select">
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
    </aside>
  );
};

export default FilterSidebar;