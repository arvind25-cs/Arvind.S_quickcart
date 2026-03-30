import React from 'react';
import { useCart } from '../context/CartContext'; // 1. Import the hook
import '../styles/CartSidebar.css';

function CartSidebar() { // 2. Remove all the props from here
  // 3. Grab everything from Context instead
  const { isCartOpen, toggleCart, cart, updateQuantity, removeFromCart, getTotalPrice } = useCart();

  return (
    <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
      <div className="cart-header">
        <h2>Your Cart</h2>
        <button onClick={toggleCart} className="close-btn">✕</button>
      </div>
      
      <div className="cart-items">
        {/* Now cart.length will work because 'cart' is defined above! */}
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          cart.map(item => (
            <div key={item.id} className="cart-item">
              {/* ... your item display code ... */}
            </div>
          ))
        )}
      </div>
      {/* ... rest of your sidebar code ... */}
    </div>
  );
}

export default CartSidebar;