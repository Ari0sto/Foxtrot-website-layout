import React from 'react';
import './Sidebar.css';

export const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      
      {/* 1. ФИЛЬТР: ЦЕНА */}
      <div className="filter-group opened">
        <div className="filter-group__title">
          <span>Цена, ₴</span>
          <i className="filter-group__arrow">▲</i>
        </div>
        <div className="filter-group__content">
          <div className="price-inputs">
            <div className="form-group">
              <label>От</label>
              <input type="number" defaultValue="131695" />
            </div>
            <div className="form-group">
              <label>До</label>
              <input type="number" defaultValue="242999" />
            </div>
          </div>
          {/* Двойной ползунок (только визуал) */}
          <div className="slider-container">
            <div className="price-slider-track">
              <div className="price-slider-range" style={{ left: '0%', right: '0%' }}></div>
              <div className="slider-thumb left-thumb"></div>
              <div className="slider-thumb right-thumb"></div>
            </div>
          </div>
          <button className="apply-btn">ПРИМЕНИТЬ</button>
        </div>
      </div>

      {/* 2. ПОПУЛЯРНЫЕ ФИЛЬТРЫ */}
      <div className="filter-group opened">
        <div className="filter-group__title">
          <span>Популярные фильтры</span>
          <i className="filter-group__arrow">▲</i>
        </div>
        <div className="filter-group__content">
          <ul className="filter-list">
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <img src="https://files.foxtrot.com.ua/PhotoNew/img_0_45601_1_0_8_8iCg7d.svg" alt="credit" className="filter-icon" />
                <span className="filter-label">Кредит 0,01%</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <img src="https://files.foxtrot.com.ua/PhotoNew/img_0_45601_2_0_8_hqVcKG.svg" alt="parts" className="filter-icon" />
                <span className="filter-label">Оплата частями</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <img src="https://files.foxtrot.com.ua/PhotoNew/img_0_45601_3_0_8_NRJVMF.svg" alt="sale" className="filter-icon" />
                <span className="filter-label">Акции</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <img src="https://files.foxtrot.com.ua/PhotoNew/img_0_45601_11_0_8_4RV0rT.svg" alt="online" className="filter-icon" />
                <span className="filter-label">Скидка онлайн</span>
              </label>
            </li>
          </ul>
        </div>
      </div>

      {/* 3. ТОРГОВАЯ МАРКА */}
      <div className="filter-group opened">
        <div className="filter-group__title">
          <span>Торговая марка</span>
          <i className="filter-group__arrow">▲</i>
        </div>
        <div className="filter-group__content">
          <input type="text" className="filter-search-input" placeholder="Искать" />
          <div className="alphabet-link">Алфавитный указатель</div>
          <ul className="filter-list">
            <li>
              <label className="checkbox-container">
                <input type="checkbox" defaultChecked />
                <span className="checkmark"></span>
                <span className="filter-label">DURABOOK</span>
                <span className="filter-count">6</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="filter-label">LENOVO</span>
                <span className="filter-count">184</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="filter-label">ASUS</span>
                <span className="filter-count">124</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="filter-label">ACER</span>
                <span className="filter-count">126</span>
              </label>
            </li>
            <li>
              <label className="checkbox-container">
                <input type="checkbox" />
                <span className="checkmark"></span>
                <span className="filter-label">APPLE</span>
                <span className="filter-count">69</span>
              </label>
            </li>
          </ul>
          <div className="show-more-link">Показать еще</div>
        </div>
      </div>

      {/* ФУТЕР ФИЛЬТРОВ */}
      <div className="filter-footer">
        <div className="filter-footer-text">
          <span>Не хватает фильтров?</span>
          <a href="#" className="suggest-link">Предложи!</a>
        </div>
      </div>

    </aside>
  );
};