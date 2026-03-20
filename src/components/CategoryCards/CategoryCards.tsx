import React from 'react';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import styles from './CategoryCards.module.css';

// данные c описанием
const cardsData = [
  { 
    id: 1, 
    pills: ['2025', 'filling tex', 'filling tex'],
    title: 'Adverticement',
    description: 'The Lorem ipum filling text is used by graphic designers, programmers and printers with the aim of occupying the spaces of a website'
  },
  { 
    id: 2, 
    pills: ['2025', 'filling tex', 'filling tex'],
    title: 'Adverticement',
    description: 'The Lorem ipum filling text is used by graphic designers, programmers and printers with the aim of occupying the spaces of a website'
  },
  { 
    id: 3, 
    pills: ['2025', 'filling tex', 'filling tex'],
    title: 'Adverticement',
    description: 'The Lorem ipum filling text is used by graphic designers, programmers and printers with the aim of occupying the spaces of a website'
  },
  { 
    id: 4, 
    pills: ['2025', 'filling tex', 'filling tex'],
    title: 'Adverticement',
    description: 'The Lorem ipum filling text is used by graphic designers, programmers and printers with the aim of occupying the spaces of a website'
  },
];

export const CategoryCards = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {cardsData.map((card) => (
          <div key={card.id} className={styles.card}>
            
            {/* Заглушка под картинку */}
            <div className={styles.imagePlaceholder}>
               <ImageIcon size={64} color="#ffffff" />
            </div>

            {/* Основной контент (пилюли, заголовок, текст) */}
            <div className={styles.content}>
              <div className={styles.pillsContainer}>
                {card.pills.map((pill, index) => (
                  <span 
                    key={index} 
                    // Если это первая пилюля (index === 0), даем ей темный стиль, иначе - светлый
                    className={`${styles.pill} ${index === 0 ? styles.pillDark : styles.pillLight}`}
                  >
                    {pill}
                  </span>
                ))}
              </div>
              
              <h2 className={styles.title}>{card.title}</h2>
              <p className={styles.description}>{card.description}</p>
            </div>

            {/* Нижняя часть с кнопкой */}
            <div className={styles.buttonContainer}>
              <button className={styles.circleBtn}>
                <ArrowUpRight className={styles.arrow} size={32} />
              </button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
};