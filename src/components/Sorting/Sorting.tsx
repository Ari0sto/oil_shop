import React from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Sorting.module.css';

export const Sorting = () => {
  // Функция для обработки клика (открытие оверлея)
  const handleSortClick = () => {
    console.log('Open overlay: Sorting');
  };

  return (
    <div className={styles.container} onClick={handleSortClick}>
      <span className={styles.label}>sorting:</span>
      
      <div className={styles.pill}>
        <span className={styles.value}>New</span>
        <ChevronDown size={14} color="#141412" strokeWidth={2} />
      </div>
    </div>
  );
};