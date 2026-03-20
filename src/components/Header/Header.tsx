import React from 'react';
import styles from './Header.module.css';
import { User, Scale, ShoppingCart, Globe, Search } from 'lucide-react'; // Импорт иконок

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.innerContainer}>
        
        {/* Верхний ряд: Лого, Меню и Иконки */}
        <div className={styles.topRow}>
          
          {/* Левая часть: Логотип и Навигация */}
          <div className={styles.leftGroup}>
            {/* Пока текстом, потом заменить на тег <img> с SVG */}
            <div className={styles.logo}>LOGO</div>
            <span className={styles.divider}>|</span>
            <nav className={styles.nav}>
              <a href="#">Oil</a>
              <a href="#">Cosmetics</a>
              <a href="#">Dishes</a>
              <a href="#">Competition</a>
              <a href="#">News</a>
            </nav>
          </div>

          {/* Правая часть: Пользовательские иконки */}
          <div className={styles.rightGroup}>
            <User size={24} />
            <Scale size={24} /> {/* Иконка весов для сравнения */}
            <ShoppingCart size={24} />
            <div className={styles.localization}>
              <Globe size={24} />
              <span>EN</span>
            </div>
          </div>
          
        </div>

        {/* Нижний ряд: Строка поиска */}
        <div className={styles.searchRow}>
          <div className={styles.searchWrapper}>
            <Search size={20} className={styles.searchIcon} />
            <input 
              type="text" 
              placeholder="Search" 
              className={styles.searchInput} 
            />
          </div>
        </div>

      </div>
    </header>
  );
};