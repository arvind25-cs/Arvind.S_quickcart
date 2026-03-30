import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Header.css';

function Header({ searchTerm, onSearchChange }) {
  const { getTotalItems, toggleCart } = useCart();
  const categories = ['Electronics', 'Accessories', 'Home', 'Sports'];

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-top">
          <Link to="/" className="header-logo">
            <h1>🛒 QuickCart</h1>
          </Link>
          <div className="header-actions">
            <Link to="/cart" className="nav-link-icon">📄 Cart Page</Link>
            <button onClick={toggleCart} className="cart-icon-btn">
              🛒 <span className="cart-badge">{getTotalItems()}</span>
            </button>
          </div>
        </div>
        <nav className="header-nav">
          <Link to="/" className="nav-link">All Products</Link>
          {categories.map(cat => (
            <Link key={cat} to={`/category/${cat}`} className="nav-link">{cat}</Link>
          ))}
        </nav>
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchTerm} 
            onChange={(e) => onSearchChange(e.target.value)} 
            className="search-input"
          />
        </div>
      </div>
    </header>
  );
}

export default Header;