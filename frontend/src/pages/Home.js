import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await productAPI.getFeatured();
        setFeaturedProducts(response.data);
      } catch (error) {
        console.error('Error fetching featured products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Section - Improved */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Welcome to ShopHub
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
            Discover amazing products at great prices. Shop the latest trends today.
          </p>
          <Link
            to="/products"
            className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg 
                       font-semibold hover:bg-gray-100 transition-all duration-200 
                       shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Start Shopping →
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="section-title text-center">Featured Products</h2>
        <p className="section-subtitle text-center mb-12">
          Handpicked items just for you
        </p>
        
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-secondary-200 h-64 rounded-xl"></div>
                <div className="h-4 bg-secondary-200 mt-4 rounded w-3/4"></div>
                <div className="h-4 bg-secondary-200 mt-2 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;