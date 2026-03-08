import React from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { Sidebar} from '../Sidebar/Sidebar';
import { mockProducts } from '../../Data/products';
import './MainLayout.css';

export const MainLayout: React.FC = () => {
  return (
    <div className="main-layout container">
      
      {/* ЛЕВАЯ КОЛОНКА: ФИЛЬТРЫ */}
      <Sidebar />

      {/* ПРАВАЯ КОЛОНКА: КОНТЕНТ */}
      <main className="content-area">
        
        {/* Тулбар над товарами */}
        <div className="toolbar">
          <div className="active-filters">
            <span className="filter-tag">Торговая марка: DURABOOK <button>×</button></span>
          </div>
          <div className="sort-dropdown">
            <select>
              <option>популярные</option>
              <option>от дешевых к дорогим</option>
              <option>от дорогих к дешевым</option>
            </select>
          </div>
        </div>

        {/* Сетка товаров */}
        <div className="product-grid">
          {mockProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
      </main>
    </div>
  );
};