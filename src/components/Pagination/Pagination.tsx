import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import styles from './Pagination.module.css';

export const Pagination = () => {
  // Массив страниц
  const pages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, '...', 25];
  
  // Текущая активная страница
  const currentPage = 1;

  return (
    <div className={styles.container}>
      
      {/* --- Левая часть (Кнопки страниц) --- */}
      <div className={styles.pagesGroup}>
        
        {/* Кнопка Back (отключена, так как мы на 1 странице) */}
        <button className={`${styles.navBtn} ${styles.disabled}`}>
          <ChevronLeft size={16} />
          <span>Back</span>
        </button>

        {/* Номера страниц */}
        {pages.map((page, index) => (
          <button 
            key={index} 
            className={`${styles.pageBtn} ${page === currentPage ? styles.activePage : ''}`}
            // Отключаем клик по троеточию
            disabled={page === '...'} 
          >
            {page}
          </button>
        ))}

        {/* Кнопка Next */}
        <button className={styles.navBtn}>
          <span>Next</span>
          <ChevronRight size={16} />
        </button>

      </div>

      {/* --- Правая часть (Результатов на странице) --- */}
      <div className={styles.resultGroup}>
        <span className={styles.resultText}>Result per page</span>
        
        {/* Кастомный селект */}
        <div className={styles.selectBox}>
          <span>50</span>
          <ChevronDown size={16} />
        </div>
      </div>

    </div>
  );
};