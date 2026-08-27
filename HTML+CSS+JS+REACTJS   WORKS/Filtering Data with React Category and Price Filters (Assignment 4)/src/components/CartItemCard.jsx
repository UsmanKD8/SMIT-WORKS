import React from 'react';
import './CartItemCard.css';

const CartItemCard = ({ item, onIncrease, onDecrease, onRemove }) => {
  const totalPrice = Math.round(item.price * item.quantity);

  return (
    <div className="cart-item-card">
      <div className="cart-card-header">
        <div className="cart-item-thumb">
          <img src={item.image} alt={item.title} />
        </div>
        <div className="cart-header-text">
          <h4 className="cart-item-title">{item.title}</h4>
          <span className="cart-item-category">Category: {item.category}</span>
        </div>
      </div>

      <p className="cart-item-desc">{item.description}</p>

      <div className="cart-card-footer">
        <div className="qty-controls">
          <button 
            type="button" 
            className="qty-btn" 
            onClick={() => onDecrease(item.id)}
            aria-label="Decrease quantity"
          >
            &#8722;
          </button>
          
          <span className="qty-badge">{item.quantity}</span>
          
          <button 
            type="button" 
            className="qty-btn" 
            onClick={() => onIncrease(item.id)}
            aria-label="Increase quantity"
          >
            &#43;
          </button>
        </div>

        <div className="price-tag">$ {totalPrice} /-</div>

        <button 
          type="button" 
          className="delete-trash-btn" 
          onClick={() => onRemove(item.id)}
          title="Remove Item"
        >
          <i className="fa-regular fa-trash-can"></i>
        </button>
      </div>
    </div>
  );
};

export default CartItemCard;