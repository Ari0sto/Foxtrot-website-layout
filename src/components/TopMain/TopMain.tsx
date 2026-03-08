import React from 'react';
import './TopMain.css';

export const TopMain: React.FC = () => {
  return (
    <div className="top-main">
      <div className="container">
        
        {/* (Breadcrumbs) */}
        <ul className="breadcrumbs">
          <li>
            <a href="/ru">Интернет магазин</a>
          </li>
          <li>
            <a href="/ru/shop/noutbuki.html">Ноутбуки</a>
          </li>
          <li>
            <span className="current-page">Ноутбуки DURABOOK</span>
          </li>
        </ul>

        {/* Заголовок категории */}
        <div className="category-header">
          <h1 className="category-title">Ноутбуки DURABOOK</h1>
          <span className="category-count">5 товаров</span>
        </div>

        {/* Баннер со стрелками */}
        <div className="category-banner">
          
          {/* Левая стрелка слайдера */}
          <button className="slider-arrow slider-arrow-left" aria-label="Previous">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 13L1 7L7 1" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <picture>
            <source type="image/webp" srcSet="https://files.foxtrot.com.ua/Images/banner_20251001_20251231_all_outlet_49483_638949106656913316_ru-Ru_desktop.webp" />
            <img 
              src="https://files.foxtrot.com.ua/Images/banner_20251001_20251231_all_outlet_49483_638949106656913316_ru-Ru_desktop.jpg" 
              loading="lazy" 
              alt="20251001_20251231_all_outlet" 
              className="banner-image"
            />
          </picture>

          {/* Правая стрелка слайдера */}
          <button className="slider-arrow slider-arrow-right" aria-label="Next">
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 13L7 7L1 1" stroke="#333" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          
        </div>

      </div>
    </div>
  );
};