import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './PromoCard.module.css';

export const PromoCard = () => {
  // Функция для обработки клика (переход на страницу продукта)
  const handleCardClick = () => {
    // В будущем здесь будет логика роутинга, например: navigate('/product/oil')
    console.log('Navigate to: Oil Product page');
  };

  return (
    <div className={styles.card} onClick={handleCardClick}>
      <div className={styles.innerContainer}>
        
        {/* Верхняя часть: Пилюли и Заголовок со стрелкой */}
        <div className={styles.topSection}>
          
          <div className={styles.pillsRow}>
            <span className={`${styles.pill} ${styles.pillSolid}`}>Organic</span>
            <span className={`${styles.pill} ${styles.pillOutline}`}>Gluten-Free</span>
            <span className={`${styles.pill} ${styles.pillOutline}`}>Vegan</span>
          </div>

          <div className={styles.titleRow}>
            <h3 className={styles.title}>
              Extra Virgin <br/>
              <span className={styles.titleHighlight}>Olive Oil</span>
            </h3>
            
            <button className={styles.arrowBtn}>
              <ArrowUpRight color="#FFFFFF" size={32} strokeWidth={2.67} />
            </button>
          </div>

        </div>

        {/* Нижняя часть: Описание */}
        <div className={styles.bottomSection}>
          <p className={styles.description}>
            Extra Virgin Olive Oil Planeta Val di Mazara is a versatile and high-quality product that can enhance the flavor of many dishes. It is a premium product with a rich and complex flavor profile that will be a great addition to a variety of dishes.
          </p>
        </div>

      </div>
    </div>
  );
};