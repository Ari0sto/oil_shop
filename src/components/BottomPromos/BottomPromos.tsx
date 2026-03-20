import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LargeProductCard } from './LargeProductCard';
import styles from './BottomPromos.module.css';

export const BottomPromos = () => {
  return (
    <div className={styles.wrapper}>
      
      {/* Шапка со стрелками (выровнена по правому краю) */}
      <div className={styles.header}>
        <div className={styles.navigation}>
          <button className={styles.arrowBtn}>
            <ChevronLeft size={16} strokeWidth={2} />
          </button>
          <button className={styles.arrowBtn}>
            <ChevronRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Контейнер для двух больших карточек */}
      <div className={styles.cardsContainer}>
        <LargeProductCard />
        <LargeProductCard />
      </div>

    </div>
  );
};