import React from 'react';
import './Footer.css';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          
          {/* КОЛОНКА 1: Приложение и подписка */}
          <div className="footer-col promo-col">
            <div className="app-promo-card">
              <div className="app-promo-title">ФОКСТРОТ В ПРИЛОЖЕНИИ</div>
              <div className="app-promo-desc">Загружай наше приложение и отслеживай статус заказа</div>
              
              <a href="https://i.foxtrot.ua/B1Y9D" target="_blank" rel="noreferrer" className="app-block-qr-code">
                <img src="https://www.foxtrot.com.ua/dist/new/img/qr.jpg" title="qr" alt="qr" loading="lazy" />
              </a>

              <div className="app-stores">
                {/* ИКОНКИ МАГАЗИНОВ (SVG) */}
                <a href="#" className="store-btn">
                  <img src="https://www.foxtrot.com.ua/dist/new/img/app_store.svg" alt="App Store" />
                </a>
                <a href="#" className="store-btn">
                  <img src="https://www.foxtrot.com.ua/dist/new/img/google_play.svg" alt="Google Play" />
                </a>
              </div>
            </div>

            <div className="newsletter-block">
              <p className="newsletter-title">Будь первым и узнавай о наших акциях и новостях</p>
              <div className="newsletter-form">
                <input type="email" placeholder="Ваш email" className="newsletter-input" />
                <button className="newsletter-btn">ПОДПИСАТЬСЯ</button>
              </div>
            </div>
          </div>

          {/* КОЛОНКА 2: Покупателям */}
          <div className="footer-col">
            <h3 className="footer-heading">Покупателям</h3>
            <ul className="footer-links">
              <li><a href="#">Адреса магазинов «Фокстрот»</a></li>
              <li><a href="#">Режим работы сети Фокстрот</a></li>
              <li><a href="#">Партнёры</a></li>
              <li><a href="#">Оплата</a></li>
              <li><a href="#">Возврат товара</a></li>
              <li><a href="#">Доставка</a></li>
              <li><a href="#">Акции</a></li>
              <li><a href="#">Сервисная сеть</a></li>
              <li><a href="#">Экстра Сервис</a></li>
              <li><a href="#">ФоксFan</a></li>
              <li><a href="#">Найс Прайс</a></li>
              <li><a href="#">Бренды</a></li>
              <li><a href="#">Правила публикации отзывов</a></li>
            </ul>
          </div>

          {/* КОЛОНКА 3: Компания */}
          <div className="footer-col">
            <h3 className="footer-heading">Компания</h3>
            <ul className="footer-links">
              <li><a href="#">О компании</a></li>
              <li><a href="#">Информация о продавце</a></li>
              <li><a href="#">Группа компаний Фокстрот</a></li>
              <li><a href="#">Отдел корпоративной продажи</a></li>
              <li><a href="#">Вакансии</a></li>
              <li><a href="#">Тендеры</a></li>
              <li><a href="#">Новости Фокстрот</a></li>
              <li><a href="#">Торговая недвижимость</a></li>
              <li><a href="#">Корпоративно-социальная ответственность</a></li>
              <li><a href="#">Помощь ЗСУ</a></li>
              <li><a href="#">Подари частичку добра</a></li>
              <li><a href="#">Контакты пресс-службы</a></li>
              <li><a href="#">Условия использования сайта</a></li>
              <li><a href="#">Политика конфиденциальности</a></li>
            </ul>
          </div>

          {/* КОЛОНКА 4: Контакты */}
          <div className="footer-col">
            <h3 className="footer-heading">Контакты</h3>
            
            <a href="#" className="info-center-btn">
              {/* ИКОНКА ИНФОЦЕНТРА (PNG) */}
              <img src="https://macaroncms.s3.eu-central-1.amazonaws.com/StaticContent/png/info.png" alt="faq" className="info-icon-img" />
              Информационный центр
            </a>
            <p className="info-desc">Узнайте ответы на популярные вопросы об оплате, доставке и возврате товаров</p>

            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <a href="mailto:info@foxtrot.com.ua" className="contact-email">info@foxtrot.com.ua</a>
              <a href="#" className="contact-write-us">💬 НАПИСАТЬ НАМ</a>
            </div>

            <div className="contact-item">
              <span className="contact-label">Наши чат боты</span>
              <div className="chat-bots">
                {/* ИКОНКИ ЧАТ-БОТОВ (SVG) */}
                <a href="#">
                  <img src="https://www.foxtrot.com.ua/dist/new/img/telegram.svg" alt="Telegram" />
                </a>
                <a href="#">
                  <img src="https://www.foxtrot.com.ua/dist/new/img/viber.svg" alt="Viber" />
                </a>
              </div>
            </div>

            <div className="contact-item">
              <span className="contact-label">Мы в соц сетях:</span>
              <div className="social-links">
                {/* Facebook SVG */}
                <a href="https://www.facebook.com/foxtrotinfo" target="_blank" rel="noreferrer" className="social-icon fb">
                  <svg width="12" height="22" viewBox="0 0 12 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.875 12.0156L11.4531 8.25H7.82812V5.80469C7.82812 4.76562 8.35938 3.75 9.96875 3.75H11.6094V0.539062C11.6094 0.539062 10.125 0.25 8.70312 0.25C5.75 0.25 3.82812 2.05469 3.82812 5.34375V8.25H0.5V12.0156H3.82812V21.125H7.82812V12.0156H10.875Z" fill="white"/>
                  </svg>
                </a>
                {/* YouTube SVG */}
                <a href="https://www.youtube.com/@foxtrot_promo" target="_blank" rel="noreferrer" className="social-icon yt">
                  <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.5156 2.375C17.3125 1.625 16.5156 1.03125 15.7656 0.859375C14.2344 0.453125 9 0.453125 9 0.453125C9 0.453125 3.75 0.453125 2.23438 0.859375C1.46875 1.04688 0.671875 1.64062 0.46875 2.39062C0.03125 3.90625 0.03125 7.10938 0.03125 7.10938C0.03125 7.10938 0.03125 10.3281 0.46875 11.8281C0.671875 12.5781 1.46875 13.1719 2.21875 13.3438C3.75 13.7656 9 13.7656 9 13.7656C9 13.7656 14.25 13.7656 15.7656 13.3438C16.5156 13.1562 17.3125 12.5625 17.5156 11.8125C17.9531 10.3125 17.9531 7.09375 17.9531 7.09375C17.9531 7.09375 17.9688 3.89062 17.5156 2.375ZM7.14062 9.9375V4.28125L12.0625 7.125L7.14062 9.9375Z" fill="white"/>
                  </svg>
                </a>
                {/* Instagram SVG */}
                <a href="https://www.instagram.com/foxtrot_com_ua/" target="_blank" rel="noreferrer" className="social-icon ig">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 0C7.28125 0 6.9375 0.015625 5.85938 0.0625C4.78125 0.109375 4.04688 0.28125 3.39062 0.53125C2.71875 0.796875 2.15625 1.14062 1.59375 1.70312C1.03125 2.26562 0.6875 2.82812 0.4375 3.51562C0.1875 4.15625 0.015625 4.89062 0.015625 5.96875C0 7.04688 0 7.39062 0 10.1094C0 12.8281 0.015625 13.1719 0.0625 14.25C0.109375 15.3281 0.28125 16.0625 0.53125 16.7188C0.796875 17.3906 1.14062 17.9531 1.70312 18.5156C2.26562 19.0781 2.82812 19.4219 3.51562 19.6719C4.15625 19.9219 4.89062 20.0938 5.96875 20.0938C7.04688 20.1406 7.39062 20.1406 10.1094 20.1406C12.8281 20.1406 13.1719 20.125 14.25 20.0781C15.3281 20.0312 16.0625 19.8594 16.7188 19.6094C17.3906 19.3438 17.9531 19 18.5156 18.4375C19.0781 17.875 19.4219 17.3125 19.6719 16.625C19.9219 15.9844 20.0938 15.25 20.0938 14.1719C20.1406 13.0938 20.1406 12.75 20.1406 10.0312C20.1406 7.3125 20.125 6.96875 20.0781 5.89062C20.0312 4.8125 19.8594 4.07812 19.6094 3.42188C19.3438 2.75 19 2.1875 18.4375 1.625C17.875 1.0625 17.3125 0.71875 16.625 0.46875C15.9844 0.21875 15.25 0.046875 14.1719 0.046875C13.0938 0 12.75 0 10 0ZM10 1.82812C12.6719 1.82812 12.9844 1.84375 14.0469 1.89062C15.0469 1.9375 15.5938 2.10938 15.9375 2.25C16.4219 2.4375 16.7656 2.65625 17.125 3.01562C17.4844 3.375 17.7031 3.71875 17.8906 4.1875C18.0312 4.54688 18.2031 5.09375 18.25 6.07812C18.2969 7.14062 18.3125 7.45312 18.3125 10.125C18.3125 12.7969 18.2969 13.1094 18.25 14.1719C18.2031 15.1719 18.0312 15.7188 17.8906 16.0625C17.7031 16.5469 17.4844 16.8906 17.125 17.25C16.7656 17.6094 16.4219 17.8281 15.9375 18.0156C15.5781 18.1562 15.0312 18.3281 14.0469 18.375C12.9844 18.4219 12.6719 18.4375 10 18.4375C7.32812 18.4375 7.01562 18.4219 5.95312 18.375C4.95312 18.3281 4.40625 18.1562 4.0625 18.0156C3.57812 17.8281 3.23438 17.6094 2.875 17.25C2.51562 16.8906 2.29688 16.5469 2.10938 16.0625C1.96875 15.7031 1.79688 15.1562 1.75 14.1719C1.70312 13.1094 1.6875 12.7969 1.6875 10.125C1.6875 7.45312 1.70312 7.14062 1.75 6.07812C1.79688 5.07812 1.96875 4.53125 2.10938 4.1875C2.29688 3.70312 2.51562 3.35938 2.875 3.01562C3.23438 2.65625 3.57812 2.4375 4.0625 2.25C4.42188 2.10938 4.96875 1.9375 5.95312 1.89062C7.01562 1.84375 7.32812 1.82812 10 1.82812ZM10 4.89062C7.17188 4.89062 4.89062 7.17188 4.89062 10C4.89062 12.8281 7.17188 15.1094 10 15.1094C12.8281 15.1094 15.1094 12.8281 15.1094 10C15.1094 7.17188 12.8281 4.89062 10 4.89062ZM10 13.2812C8.1875 13.2812 6.71875 11.8125 6.71875 10C6.71875 8.1875 8.1875 6.71875 10 6.71875C11.8125 6.71875 13.2812 8.1875 13.2812 10C13.2812 11.8125 11.8125 13.2812 10 13.2812ZM12.3906 4.34375C12.3906 4.98438 12.9219 5.53125 13.5781 5.53125C14.2344 5.53125 14.7656 5.01562 14.7656 4.34375C14.7656 3.6875 14.25 3.15625 13.5781 3.15625C12.9219 3.15625 12.3906 3.6875 12.3906 4.34375Z" fill="white"/>
                  </svg>
                </a>
              </div>
            </div>

            <a href="#" className="barrier-free-link">
              <img src="https://www.foxtrot.com.ua/dist/new/img/barer-free.png" width="41" height="38" alt="Безбарьерный Фокстрот" loading="lazy" />
              Безбарьерный Фокстрот
            </a>
          </div>

        </div>

        {/* ПАНЕЛЬ ТЕГОВ */}
        <div className="footer-bottom-tags">
          <a href="#">Распродажа</a>
          <a href="#">Trade-in</a>
          <a href="#">Мерч Фокстрот</a>
          <a href="#">Подарочные карты</a>
          <a href="#">Интерьер мечты с линейкой BESPOKE</a>
          <a href="#">Подарки и праздники</a>
          <a href="#">Черная пятница 2025</a>
        </div>

        {/* (Sub-footer) */}
        <div className="footer-sub">
          <div className="footer-logo-block">
            {/* Оранжевый логотип */}
            <img src="https://files.foxtrot.com.ua/StaticContent/logo-orange.svg" alt="Foxtrot" className="footer-logo-orange" />
            <div className="footer-copyright">
              Все права защищены "Фокстрот" Copyright © 2026
            </div>
          </div>

          <div className="footer-payments-block">
            <span className="payments-label">Мы принимаем:</span>
            <div className="payment-icons">
              {/* ИКОНКИ ОПЛАТЫ (SVG) */}
              <img src="https://www.foxtrot.com.ua/dist/new/img/master.svg" alt="Mastercard" />
              <img src="https://www.foxtrot.com.ua/dist/new/img/visa.svg" alt="Visa" />
              <img src="https://www.foxtrot.com.ua/dist/new/img/prostir.svg" alt="Prostir" />
            </div>
          </div>

          <div className="footer-euronics-block">
             {/* Логотип Euronics (PNG) */}
             <a href="https://www.euronics.com/" target="_blank" rel="nofollow">
                <img src="https://www.foxtrot.com.ua/dist/new/img/logo_euronics.png" alt="Euronics" className="euronics-logo" />
             </a>
          </div>
        </div>
        
      </div>
    </footer>
  );
};