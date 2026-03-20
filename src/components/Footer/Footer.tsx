import React from 'react';
import { Facebook, Youtube, Instagram, Music2 } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      
      {/* --- ВЕРХНЯЯ СЕКЦИЯ --- */}
      <div className={styles.topSection}>
        
        {/* Левая часть: Лого и Главное меню */}
        <div className={styles.topLeft}>
          <div className={styles.logo}>VivoOlio</div>
          <nav className={styles.mainNav}>
            <a href="#" className={`${styles.navLink} ${styles.activeLink}`}>Oil</a>
            <a href="#" className={styles.navLink}>Cosmetics</a>
            <a href="#" className={styles.navLink}>Dishes</a>
            <a href="#" className={styles.navLink}>Competition</a>
            <a href="#" className={styles.navLink}>News</a>
          </nav>
        </div>

        {/* Правая часть: Вспомогательные ссылки (4 колонки) */}
        <div className={styles.topRight}>
          <div className={styles.subCol}>
            <a href="#">About us</a>
            <a href="#">Contacts</a>
          </div>
          <div className={styles.subCol}>
            <a href="#">News blog</a>
            <a href="#">Term of sale</a>
          </div>
          <div className={styles.subCol}>
            <a href="#">Privacy policy</a>
            <a href="#">Term of use</a>
          </div>
          <div className={styles.subCol}>
            <a href="#">Current policy</a>
          </div>
        </div>

      </div>

      {/* --- НИЖНЯЯ СЕКЦИЯ --- */}
      <div className={styles.bottomSection}>
        
        {/* Левая часть: Оплаты и Кнопки магазинов */}
        <div className={styles.bottomLeft}>
          
          <div className={styles.paymentsRow}>
            <img src="/images/Visa.svg" alt="Visa" className={styles.paymentIcon} />

            <img src="/images/logos_mastercard.png" alt="MasterCard" className={styles.paymentIcon} />
            <img src="/images/logos_apple-pay.png" alt="Apple Pay" className={styles.paymentIcon} />
            <img src="/images/logos_google-pay.png" alt="Google Pay" className={styles.paymentIcon} />
          </div>

          <div className={styles.appsRow}>
            {/* Кнопка Google Play */}
            <a href="#" className={styles.appBtn}>
              <img src="/images/g_play.png" alt="Play" className={styles.appIcon} />
              <div className={styles.appBtnContent}>
                <span className={styles.appBtnSubtitle}>Завантажити в</span>
                <span className={styles.appBtnTitle}>Google Play</span>
              </div>
            </a>
            
            {/* Кнопка App Store */}
            <a href="#" className={styles.appBtn}>
              <img src="/images/app_store.png" alt="Apple" className={styles.appIcon} />
              <div className={styles.appBtnContent}>
                <span className={styles.appBtnSubtitle}>Завантажити в</span>
                <span className={styles.appBtnTitle}>App Store</span>
              </div>
            </a>
          </div>
        </div>

        {/* Правая часть: Соцсети и Копирайт */}
        <div className={styles.bottomRight}>
          
          <div className={styles.socialsBlock}>
            <span className={styles.socialsLabel}>SOCIAL MEDIAS</span>
            <div className={styles.socialIcons}>
              <a href="#" className={styles.socialLink}><Facebook size={20} color="#FFFFFF" /></a>
              <a href="#" className={styles.socialLink}><Youtube size={20} color="#FFFFFF" /></a>
              <a href="#" className={styles.socialLink}><Instagram size={20} color="#FFFFFF" /></a>
              <a href="#" className={styles.socialLink}><Music2 size={20} color="#FFFFFF" /></a>
            </div>
          </div>

          <div className={styles.copyrightBlock}>
            <span>©VivoOlio 2024</span>
            <span className={styles.copyrightMuted}>Усі права захищені</span>
          </div>

        </div>

      </div>
    </footer>
  );
};