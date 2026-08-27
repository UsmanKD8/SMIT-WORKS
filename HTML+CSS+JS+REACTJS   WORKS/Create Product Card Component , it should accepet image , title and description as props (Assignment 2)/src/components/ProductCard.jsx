import React from 'react';
import './ProductCard.css';

const ProductCard = ({ image, title, description, price, badge }) => {
  return (
    <article className="product-card">
      <div className="product-image-container">
        {badge && <span className="product-badge">{badge}</span>}
        <img src={image} alt={title} className="product-image" loading="lazy" />
      </div>

      <div className="product-content">
        <h3 className="product-title" title={title}>{title}</h3>
        <p className="product-description">{description}</p>
        
        {price && (
          <div className="product-footer">
            <span className="product-price">{price}</span>
            <button className="buy-btn">View Details</button>
          </div>
        )}
      </div>
    </article>
  );
};

export default ProductCard;