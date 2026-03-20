import React from 'react';
import { ArrowUpRight, ShoppingCart, Scale, Heart } from 'lucide-react';
import styles from './LargeProductCard.module.css';

export const LargeProductCard = () => {
  return (
    <div className={styles.card}>
      
      {/* --- Левая часть с текстом (ограничена по ширине) --- */}
      <div className={styles.textContent}>
        <div className={styles.pillsRow}>
          <span className={`${styles.pill} ${styles.pillWhite}`}>2025</span>
          <span className={`${styles.pill} ${styles.pillPurple}`}>filling tex</span>
        </div>

        <h3 className={styles.title}>
          Extra Virgin <br/>
          <span className={styles.titleHighlight}>Olive <br/> Oil</span>
        </h3>

        <p className={styles.description}>
          Extra Virgin Olive Oil Planeta Val di Mazara is a versatile and high-quality product that can enhance the flavor of many dishes.
        </p>

        <div className={styles.detailsRow}>
          <button className={styles.detailsBtn}>Product/ Details</button>
          <button className={styles.arrowCircleBtn}>
            <ArrowUpRight size={20} color="#FFFFFF" strokeWidth={2.67} />
          </button>
        </div>
      </div>

      {/* --- Кнопка корзины (внизу) --- */}
      <div className={styles.cartContainer}>
        <button className={styles.addToCartBtn}>
          <ShoppingCart size={20} color="#FFFFFF" />
          <span>Add to cart</span>
        </button>
      </div>

      {/* --- Правая часть (Бутылка и иконки, абсолютное позиционирование) --- */}
      <div className={styles.actionButtons}>
        <button className={styles.actionBtn}><Scale size={16} color="#FFFFFF" /></button>
        <button className={styles.actionBtn}><Heart size={16} color="#FFFFFF" /></button>
      </div>

          {/* фото бутылки */}
          <div className={styles.bottleImage}>
              <img
                  src="/images/promo.png"
                  alt="Extra Virgin Olive Oil"
                  className={styles.productPhoto}
              />
          </div>

    </div>
  );
};