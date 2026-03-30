import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('quickcart-cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('quickcart-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, q) => {
    if (q <= 0) return removeFromCart(id);
    setCart(cart.map(i => i.id === id ? { ...i, quantity: q } : i));
  };

  const removeFromCart = (id) => setCart(cart.filter(i => i.id !== id));
  const toggleCart = () => setIsCartOpen(!isCartOpen);
  const getTotalItems = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const getTotalPrice = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const value = { cart, isCartOpen, addToCart, updateQuantity, removeFromCart, toggleCart, getTotalItems, getTotalPrice };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}