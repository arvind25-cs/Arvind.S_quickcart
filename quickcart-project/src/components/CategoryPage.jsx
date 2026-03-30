import React from 'react';
import { useParams } from 'react-router-dom';
import ProductList from './ProductList';
import { useCart } from '../context/CartContext';

function CategoryPage({ products }) {
  const { category } = useParams();
  const { addToCart } = useCart();
  const filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());

  return (
    <div className="category-page">
      <h2 className="section-title">{category} Collection</h2>
      <ProductList products={filtered} onAddToCart={addToCart} />
    </div>
  );
}
export default CategoryPage;