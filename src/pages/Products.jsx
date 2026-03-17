import { useState } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = ({ onToast }) => {
  const [currentFilter, setCurrentFilter] = useState('todas');

  const filteredProducts =
    currentFilter === 'todas'
      ? products
      : products.filter((p) => p.category === currentFilter);

  const filters = [
    { value: 'todas', label: 'Todas' },
    { value: 'simple', label: 'Simples' },
    { value: 'doble', label: 'Dobles' },
    { value: 'triple', label: 'Triples' },
    { value: 'papas', label: 'Papas' },
  ];

  return (
    <main className="products-page">
      <section className="products-section">
        <div className="container">
          <h1 className="section-title text-center">
            Nuestro <span className="text-accent">Menú</span>
          </h1>
          <p className="section-subtitle text-center">
            Elegí tu favorita y sumala al carrito
          </p>

          <div className="productos__filters" id="productFilters">
            {filters.map((filter) => (
              <button
                key={filter.value}
                className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
                onClick={() => setCurrentFilter(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="productos__grid" id="productGrid">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onToast={onToast}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Products;
