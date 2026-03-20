import React from 'react';
import { Star, MessageCircle, ShoppingCart, Scale, Heart } from 'lucide-react';
import styles from './ProductCard.module.css';
import flagImg from '../../assets/Flag.png';

// Описываем, какие данные будет принимать карточка
interface ProductCardProps {
  name?: string;
  price?: number;
  region?: string;
  reviews?: number;
  code?: string;
  productId?: string;
  isAvailable?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  name = "Extra Virgin Olive Oil Planeta Val di Mazara - 500ml",
  price = 699,
  region = "Val di Mazara",
  reviews = 97,
  code = "000086213",
  productId = "12345689",
  isAvailable = true
}) => {
  return (
    <div className={styles.card} onClick={() => console.log('Navigate to Product Page')}>
      
      {/* --- ВЕРХНЯЯ ЧАСТЬ: ИНФОРМАЦИЯ --- */}
      <div className={styles.infoSection}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{name}</h3>
        </div>

        {/* Рейтинг и отзывы */}
        <div className={styles.ratingRow}>
          <div className={styles.stars}>
            {/* Рисуем 5 звездочек */}
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={17} fill="#141412" strokeWidth={0} />
            ))}
          </div>
          <div className={styles.reviews}>
            <MessageCircle size={14} color="#14141280" />
            <span className={styles.reviewCount}>{reviews}</span>
          </div>
        </div>

        {/* Цена, регион и кнопка корзины */}
        <div className={styles.priceRow}>
          <div className={styles.priceInfo}>
            <div className={styles.region}>
              <img src={flagImg} alt="Italy" style={{ width: '16px', height: '16px' }} />
              <span className={styles.regionText}>{region}</span>
            </div>
            <div className={styles.price}>{price} UAH</div>
          </div>
          
          <button className={styles.cartBtn}>
            <ShoppingCart size={20} color="#FFFFFF" />
          </button>
        </div>

        {/* Наличие и артикул */}
        <div className={styles.metaRow}>
          {isAvailable && <span className={styles.availableBadge}>It is available</span>}
          <span className={styles.productCode}>code: {code}</span>
        </div>
      </div>

      {/* --- НИЖНЯЯ ЧАСТЬ: ФОТО И ДЕЙСТВИЯ --- */}
      <div className={styles.imageSection}>
        
        {/* Кнопки Сравнения и Избранного */}
        <div className={styles.actionButtons}>
          <button className={styles.actionBtn}>
            <Scale size={16} color="#FFFFFF" />
          </button>
          <button className={styles.actionBtn}>
            <Heart size={16} color="#FFFFFF" />
          </button>
        </div>

        {/* Само фото товара */}
        <div className={styles.imageWrapper}>
           <img src="/images/Product.png" alt="Olive Oil" />
        </div>

        {/* ID товара */}
        <div className={styles.productId}>
          id: {productId}
        </div>
      </div>

    </div>
  );
};