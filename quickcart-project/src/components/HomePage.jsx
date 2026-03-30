import React from 'react';
import ProductList from './ProductList';
import { useCart } from '../context/CartContext';

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart();
  
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      <h2 className="section-title">
        {searchTerm ? `Search Results for "${searchTerm}"` : "Featured Products"}
      </h2>
      {filtered.length > 0 ? (
        <ProductList products={filtered} onAddToCart={addToCart} />
      ) : (
        <div className="no-results">No products found matching your search.</div>
      )}
    </div>
  );
}

export default HomePage;