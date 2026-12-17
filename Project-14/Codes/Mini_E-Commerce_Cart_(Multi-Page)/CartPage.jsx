import React from 'react';
export default function CartPage({ cart, removeFromCart }) {
  let totalPrice = 0;
  for (let item of cart) {
    totalPrice = totalPrice + item.price;
  }

  return (
    <div className="page-section">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className="empty-msg">Your cart is empty. Go add some products!</p>
      ) : (
        <div>
          <ul className="cart-list">
            {cart.map((item, index) => (
              <li key={index} className="cart-item">
                <span>{item.name}</span>
                <div>
                  <strong>₹{item.price}</strong>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="total-banner">
            Total Amount: <span>₹{totalPrice}</span>
          </div>
        </div>
      )}
    </div>
  );
}
