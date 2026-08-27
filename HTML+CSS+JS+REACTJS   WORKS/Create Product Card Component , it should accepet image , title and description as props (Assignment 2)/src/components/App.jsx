import React from 'react';
import ProductCard from './ProductCard';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      title: 'Wireless Active Noise-Canceling Headphones',
      description: 'Engineered with 40mm dynamic drivers and smart active noise cancellation for rich, immersive studio sound.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
      price: '$199.00',
      badge: 'Bestseller'
    },
    {
      id: 2,
      title: 'Minimalist Titanium Smart Watch',
      description: 'Track daily workouts, heart-rate metrics, sleep health, and incoming notifications with 7-day battery endurance.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      price: '$149.50',
      badge: 'New'
    },
    {
      id: 3,
      title: 'Mechanical Ergonomic RGB Keyboard',
      description: 'Custom hot-swappable linear mechanical switches, sound-dampening foam, and a lightweight anodized aluminum frame.',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
      price: '$89.00',
      badge: 'Popular'
    }
  ];

  return (
    <main className="store-container">
      <header className="store-header">
        <span className="category-tag">Featured Drops</span>
        <h1>Trending Tech Accessories</h1>
        <p>Demonstrating reusable React ProductCard components accepting dynamic props.</p>
      </header>

      <section className="product-grid">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            description={item.description}
            image={item.image}
            price={item.price}
            badge={item.badge}
          />
        ))}
      </section>
    </main>
  );
}

export default App;