import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <article className="product-item">
      <div className="image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="item-info">
        <span className="item-cat">{product.category}</span>
        <h4 className="item-title" title={product.title}>{product.title}</h4>
        
        <div className="rating-row">
          <span className="star-icon">★</span>
          <span className="rate-num">{product.rating?.rate || '4.5'}</span>
          <span className="rate-count">({product.rating?.count || '50+'})</span>
        </div>

        <div className="bottom-row">
          <span className="price">${Number(product.price || 0).toFixed(2)}</span>
          <button className="add-btn" onClick={onAddToCart} type="button">Add to Cart</button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;