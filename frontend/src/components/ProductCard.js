import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  // Safely format price
  const formatPrice = (price) => {
    const numPrice = typeof price === 'number' ? price : parseFloat(price);
    return isNaN(numPrice) ? '0.00' : numPrice.toFixed(2);
  };

  return (
    <div className="card card-hover">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </Link>
      <div className="p-4">
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-semibold text-secondary-900 hover:text-primary-600 transition">
            {product.name}
          </h3>
        </Link>
        <p className="text-secondary-500 text-sm">{product.category}</p>
        <div className="flex justify-between items-center mt-3">
          <span className="text-2xl font-bold text-primary-600">
            ${formatPrice(product.price)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg 
                       hover:bg-primary-700 transition-all duration-200 
                       text-sm font-semibold"
          >
            Add to Cart
          </button>
        </div>
        {product.featured && (
          <span className="absolute top-3 right-3 badge badge-primary">
            Featured
          </span>
        )}
      </div>
    </div>
  );
};

export default ProductCard;