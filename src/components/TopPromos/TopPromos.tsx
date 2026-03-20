import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PromoCard } from '../PromoCard/PromoCard'; 
import { Sorting } from '../Sorting/Sorting';
import styles from './TopPromos.module.css';

export const TopPromos = () => {
  return (
    <div className={styles.wrapper}>
      
      {/* Шапка блока */}
      <div className={styles.header}>
        {/* Пустой div слева, чтобы правая группа оттолкнулась вправо */}
        <div></div> 
        
        {/* Правая группа: Сортировка + Навигация */}
        <div className={styles.rightControls}>
          <Sorting />
          
          <div className={styles.navigation}>
            <button className={styles.arrowBtn}>
              <ChevronLeft size={16} strokeWidth={2} />
            </button>
            <button className={styles.arrowBtn}>
              <ChevronRight size={16} strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      {/* Контейнер для двух промо-карточек */}
      <div className={styles.cardsContainer}>
        <PromoCard />
        <PromoCard />
      </div>

    </div>
  );
};