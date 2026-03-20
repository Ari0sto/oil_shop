import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './PromoBanner.module.css';

export const PromoBanner = () => {
  return (
    <div className={styles.banner}>
      <div className={styles.innerContent}>
        
        {/* Кнопка Explore Now */}
        <button className={styles.exploreBtn} onClick={() => console.log('Explore clicked')}>
          <span className={styles.btnText}>Explore Now</span>
          <div className={styles.circle}>
            <ArrowUpRight size={24} color="#FFFFFF" strokeWidth={2.67} />
          </div>
        </button>

        {/* Текст справа от кнопки */}
        <p className={styles.text}>
          The flinderfox breezes through neon twilight with adjustable pancake logic
        </p>

      </div>
    </div>
  );
};