import React from 'react';
import { type Product } from '../../Data/products';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="product-card">
      
     {/* Бейджи (Акции, Кешбэк) */}
      <div className="card-badges">
        {product.badges.map((badge, index) => (
          badge.startsWith('http') ? (
            <img key={index} src={badge} alt="Акция" className="badge-image" loading="lazy" />
          ) : (
            <span key={index} className="badge badge-text">{badge}</span>
          )
        ))}
      </div>

      {/* Верхний блок: Картинка, действия и цена по карте */}
      <div className="card-image-wrap">
        
        {/* Иконки действий */}
        <div className="card-actions">
          {/* Избранное */}
          <button className="action-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M21.6659 3.37984C20.5734 2.44512 19.1716 1.96214 17.7556 2.00232C15.9979 2.00232 14.2238 2.68974 12.9265 3.96548L12.0028 4.87029L11.0792 3.96548C9.78049 2.68974 8.00824 2.00232 6.25005 2.00232C4.83412 2.00232 3.43366 2.44557 2.29952 3.37984C-0.613922 5.7809 -0.759734 10.0621 1.86677 12.6466L10.925 21.5608C11.2246 21.8527 11.609 22 11.9982 22C12.3888 22 12.7807 21.8542 13.077 21.5624L22.1305 12.6482C24.765 10.0594 24.6196 5.77867 21.6659 3.37984ZM20.5172 11.1575L12.0028 19.5405L3.48571 11.1575C1.97413 9.67107 1.61593 6.73838 3.77264 4.99974C5.64336 3.45795 8.2075 4.21858 9.46449 5.4537L12.0043 7.94984L14.5435 5.4537C15.7823 4.23643 18.3534 3.44992 20.2354 4.99974C22.3691 6.76069 22.0597 9.63983 20.5172 11.1575Z" fill="#999"></path>
            </svg>
          </button>
          {/* Сравнение (Весы) */}
          <button className="action-btn">
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path fillRule="evenodd" clipRule="evenodd" d="M9.47615 4.78689C9.50478 5.31855 9.6741 5.79761 9.98466 6.21956L9.98821 6.22421C10.3276 6.65237 10.748 6.95371 11.2469 7.1253V20.4426H4.0121C3.88765 20.4426 3.76488 20.4752 3.67476 20.5688C3.58531 20.6617 3.55481 20.7871 3.55481 20.9139V21.5287C3.55481 21.6555 3.58531 21.7809 3.67476 21.8738C3.76488 21.9674 3.88765 22 4.0121 22H19.9879C20.1124 22 20.2351 21.9674 20.3252 21.8738C20.4147 21.7809 20.4452 21.6555 20.4452 21.5287V20.9139C20.4452 20.7871 20.4147 20.6617 20.3252 20.5688C20.2351 20.4752 20.1124 20.4426 19.9879 20.4426H12.7531V7.12341C12.974 7.04334 13.1848 6.93362 13.3853 6.79475C13.6194 6.63258 13.8168 6.44219 13.9757 6.22328C14.1593 6.00394 14.2917 5.75674 14.3718 5.48284C14.457 5.25955 14.5073 5.02736 14.5229 4.78689H19.9879C20.1124 4.78689 20.2351 4.75432 20.3252 4.66069C20.4147 4.56776 20.4452 4.44237 20.4452 4.31557V3.70082C20.4452 3.57402 20.4147 3.44863 20.3252 3.3557C20.2351 3.26207 20.1124 3.22951 19.9879 3.22951H14.1238C13.9272 2.91646 13.6955 2.65738 13.4277 2.45501L13.4242 2.45249C13.0019 2.15085 12.5255 2 12 2C11.4745 2 10.9981 2.1508 10.5758 2.45244L10.5723 2.45506C10.3045 2.65742 10.0728 2.91646 9.87615 3.22951H4.0121C3.88765 3.22951 3.76488 3.26207 3.67476 3.3557C3.58531 3.44863 3.55481 3.57402 3.55481 3.70082V4.31557C3.55481 4.44237 3.58531 4.56776 3.67476 4.66069C3.76488 4.75432 3.88765 4.78689 4.0121 4.78689H9.47615ZM12.6924 3.88594L12.698 3.89242L12.7042 3.89826C12.9184 4.09853 13.022 4.33692 13.022 4.62295C13.022 4.90967 12.9176 5.164 12.6981 5.39207C12.5069 5.59071 12.2775 5.68852 12 5.68852C11.7247 5.68852 11.4817 5.592 11.2651 5.39189C11.0722 5.16647 10.978 4.91224 10.978 4.62295C10.978 4.33122 11.0735 4.09105 11.2649 3.89225C11.4844 3.66416 11.7275 3.55738 12 3.55738C12.2716 3.55738 12.4995 3.66323 12.6924 3.88594Z" fill="#999"></path>
              <path fillRule="evenodd" clipRule="evenodd" d="M23.7479 12.795C23.9352 13.0745 24.0232 13.3666 23.9947 13.6666C23.8926 14.9622 23.369 16.0625 22.4283 16.9606C21.4867 17.8596 20.3749 18.3115 19.1004 18.3115C17.8259 18.3115 16.714 17.8596 15.7724 16.9606C14.8317 16.0625 14.3081 14.9621 14.206 13.6666C14.1775 13.3665 14.2655 13.0745 14.4528 12.795L18.4801 6.03881C18.6107 5.80357 18.8279 5.68852 19.1004 5.68852C19.3728 5.68852 19.59 5.80357 19.7206 6.03881L23.7479 12.795ZM22.1937 14.623C21.9496 15.2104 21.5655 15.7003 21.0386 16.0944L21.036 16.0964C20.4733 16.5349 19.83 16.7541 19.1004 16.7541C18.3706 16.7541 17.7138 16.5348 17.1252 16.0944C16.5982 15.7003 16.2141 15.2104 15.9701 14.623H22.1937ZM22.1783 13.0656H16.0578L19.1011 7.93625L22.1783 13.0656Z" fill="#999"></path>
              <path fillRule="evenodd" clipRule="evenodd" d="M8.22757 16.9606C9.16831 16.0625 9.69191 14.9622 9.79402 13.6666C9.82253 13.3666 9.73447 13.0745 9.54715 12.795L5.51988 6.03884C5.38935 5.80358 5.17207 5.68852 4.89964 5.68852C4.62722 5.68852 4.40994 5.80358 4.27941 6.03883L0.252126 12.795C0.0648228 13.0745 -0.0232369 13.3666 0.00525625 13.6666C0.107364 14.9621 0.630961 16.0625 1.57171 16.9606C2.51333 17.8596 3.62514 18.3115 4.89964 18.3115C6.17415 18.3115 7.28595 17.8596 8.22757 16.9606ZM7.99294 14.623C7.74892 15.2104 7.36478 15.7003 6.83785 16.0944L6.83532 16.0964C6.27256 16.5349 5.62933 16.7541 4.89964 16.7541C4.16988 16.7541 3.51311 16.5348 2.92445 16.0944C2.39752 15.7003 2.01338 15.2104 1.76936 14.623H7.99294ZM7.97754 13.0656H1.85708L4.9004 7.93625L7.97754 13.0656Z" fill="#999"></path>
            </svg>
          </button>
        </div>

        <img className="product-img" src={product.imageUrl} alt={product.name} loading="lazy" />
        
        {/* Плашка "Оплата картой" */}
        {product.personalPrice && (
          <div className="personal-price">
            <span className="personal-price__text">
              <img src="https://files.foxtrot.com.ua/PhotoNew/img_0_46178_3_0_6_4hjN4v.png" alt="card" width="12" height="14" />
              Оплата картой
            </span>
            <span className="personal-price__value">{product.personalPrice.toLocaleString('ru-RU')} ₴</span>
          </div>
        )}
      </div>

      {/* Информация о товаре */}
      <div className="card-info">
        <div className="card-code">Код: {product.code}</div>
        <h3 className="card-title">{product.name}</h3>
        
        <div className="card-rating">
          <span className="star">★</span> <span className="rating-value">{product.rating}</span> 
          <span className="reviews-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1.375C12.2879 1.375 15.625 4.18548 15.625 7.5C15.625 10.8145 12.2879 13.625 8 13.625C6.88395 13.6249 5.82729 13.4323 4.875 13.0879L4.6875 13.0205L4.52637 13.1377C4.21969 13.3619 3.73527 13.6639 3.15527 13.9375L2.90137 14.0527C2.17494 14.3675 1.32576 14.625 0.500977 14.625C0.450766 14.625 0.405278 14.5956 0.384766 14.5469C0.365884 14.5016 0.374177 14.447 0.412109 14.4082L0.418945 14.4023C0.431193 14.3901 0.45075 14.3693 0.478516 14.3369C0.516537 14.2952 0.571979 14.233 0.638672 14.1504C0.776653 13.9819 0.959484 13.738 1.14355 13.4355V13.4346C1.47465 12.8849 1.7999 12.1463 1.86523 11.3037L1.87793 11.1455L1.77246 11.0273C0.887781 10.0246 0.375977 8.80703 0.375977 7.5C0.375977 4.1856 3.71233 1.3752 8 1.375Z" fill="white" stroke="#f26522" strokeWidth="0.75"></path>
            </svg>
          </span>
        </div>

        <div className="card-price-row">
          <div className="price-block">
            <div className="current-price">{product.price.toLocaleString('ru-RU')} ₴</div>
          </div>
          <button className="buy-btn">
            {/* Иконка корзины */}
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
          </button>
        </div>

        {/* Нижний блок кредита и рассрочки */}
        <div className="card-footer">
          <div className="credit-icons">
             <div className="credit-item">
               <img src="https://files.foxtrot.com.ua/StaticContent/crediticons/minicard/credit_paper.svg" alt="credit" />
               <div className="credit-time">3</div>
             </div>
             <div className="credit-item">
               <img src="https://files.foxtrot.com.ua/StaticContent/crediticons/minicard/credit_privat.svg" alt="credit" />
               <div className="credit-time">2</div>
             </div>
             <div className="credit-item">
               <img src="https://files.foxtrot.com.ua/StaticContent/crediticons/minicard/credit_pumb.svg" alt="credit" />
               <div className="credit-time">3</div>
             </div>
             <div className="more-bank">+7</div>
          </div>
          <div className="credit-value">{product.creditInfo}</div>
        </div>

      </div>
    </div>
  );
};