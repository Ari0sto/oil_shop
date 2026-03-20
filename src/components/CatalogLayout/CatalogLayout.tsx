import React from 'react';
import { TopPromos } from '../TopPromos/TopPromos';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './CatalogLayout.module.css';
import { FilterSidebar } from '../FilterSidebar/FilterSidebar';
import { PromoBanner } from '../PromoBanner/PromoBanner';
import { BottomPromos } from '../BottomPromos/BottomPromos';
import { Pagination } from '../Pagination/Pagination';

export const CatalogLayout = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        
        {/* ЛЕВАЯ КОЛОНКА: Сайдбар */}
        {/* <aside className={styles.sidebar}>
          <h3>Filters Sidebar</h3>
        </aside> */}
        <FilterSidebar />

        {/* ПРАВАЯ КОЛОНКА: Контент */}
        <main className={styles.contentArea}>
          
          <TopPromos />

          {/* СЕТКА ТОВАРОВ. Вывод 12 карточек */}
          <div className={styles.productGrid}>
            {Array.from({ length: 12 }).map((_, i) => (
              <ProductCard 
                key={i} 
                name={`Extra Virgin Olive Oil ${i + 1}`} 
                price={699 + i * 10} 
              />
            ))}
          </div>

          <PromoBanner />

          {/* Еще один ряд товаров */}
          <div className={styles.productGrid}>
            {Array.from({ length: 3 }).map((_, i) => (
              <ProductCard key={`bottom-${i}`} />
            ))}
          </div>

          <BottomPromos />

          <Pagination />

        </main>

      </div>
    </section>
  );
};