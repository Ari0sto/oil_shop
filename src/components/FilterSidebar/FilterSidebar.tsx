import React, { useState } from 'react';
import { ListFilter, Check } from 'lucide-react';
import styles from './FilterSidebar.module.css';

// ДАННЫЕ ИЗ МАКЕТА
const OIL_TYPES = ['Extra Virgin', 'Virgin', 'Organic', 'Cold-Pressed', 'Flavored'];
const OLIVE_VARIETIES = ['Arbequina', 'Koroneiki', 'Picual', 'Blend'];
const BRANDS = ['All brands', 'Aceites Unicos', 'Almazaras de la Subbética', 'Chateau Margüi (Skywalker)', 'Ciccolella', 'Cuadrat Valley', 'Cufrol', 'Franci', 'Frantoi Cutrera', 'Galantino', 'Kavalaria'];
const REGIONS = ['Ukraine', 'Italy', 'Greece', 'Spain', 'Turkey', 'Portugal', 'Tunisia', 'Croatia', 'Cyprus'];
const RAW_MATERIALS = ['Olive', 'Sunflower Seeds', 'Avocado', 'Coconut', 'Grapeseed', 'Sesame Seeds', 'Pumpkin Seeds', 'Flaxseed', 'Peanuts', 'Walnuts', 'Blends'];
const ACIDITY_LEVEL = ['Slider (0.1% – 0.8%)'];
const BEST_FOR = ['Salads', 'Frying', 'Sauces', 'Premium Tasting'];
const PACKAGING = ['Glass', 'Tin', 'Sauce Bottle', 'PET', 'Gift Box'];
const VOLUMES = ['250 ml', '500 ml', '750 ml', '1 L'];
const INTENSITY = ['Mild', 'Robust', 'Peppery', 'Nutty'];
const CERTIFICATIONS = ['Organic', 'Vegan', 'Kosher', 'Halal', 'Gluten-Free', 'Non-GMO'];
const AVAILABILITY = ['In stock', 'Out of stock'];

// Вспомогательный компонент для группы фильтров
interface FilterGroupProps {
  title: string;
  options: string[];
  selectedOptions: string[];
  onChange: (option: string) => void;
  showSaveAll?: boolean;
}

const FilterCheckboxGroup: React.FC<FilterGroupProps> = ({ 
  title, options, selectedOptions, onChange, showSaveAll 
}) => {
  return (
    <div className={styles.filterGroup}>
      <h3 className={styles.groupTitle}>{title}</h3>
      <div className={styles.optionsList}>
        {options.map((option) => {
          const isActive = selectedOptions.includes(option);
          return (
            <label key={option} className={styles.checkboxRow}>
              <span className={styles.optionText}>{option}</span>
              <input 
                type="checkbox" 
                className={styles.hiddenCheckbox}
                checked={isActive}
                onChange={() => onChange(option)}
              />
              <div className={`${styles.customCheckbox} ${isActive ? styles.activeCheckbox : ''}`}>
                {isActive && <Check size={14} strokeWidth={3} color="#FFFFFF" />}
              </div>
            </label>
          );
        })}
      </div>
      {showSaveAll && <button className={styles.saveAllBtn}>Save all</button>}
    </div>
  );
};


// --- ОСНОВНОЙ КОМПОНЕНТ САЙДБАРА ---
export const FilterSidebar = () => {
  // Состояние ползунка цены
  const [price, setPrice] = useState(990);
  
  const [selectedOilTypes, setSelectedOilTypes] = useState<string[]>(['Extra Virgin']);
  const [selectedVarieties, setSelectedVarieties] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>(['Ukraine']);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [selectedAcidity, setSelectedAcidity] = useState<string[]>(['Slider (0.1% – 0.8%)']);
  const [selectedBestFor, setSelectedBestFor] = useState<string[]>([]);
  const [selectedPackaging, setSelectedPackaging] = useState<string[]>([]);
  const [selectedVolumes, setSelectedVolumes] = useState<string[]>([]);
  const [selectedIntensity, setSelectedIntensity] = useState<string[]>([]);
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>(['In stock']);

  // Универсальная функция для переключения любого чекбокса
  const toggleOption = (option: string, selectedList: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
    if (selectedList.includes(option)) {
      setList(selectedList.filter(item => item !== option)); 
    } else {
      setList([...selectedList, option]); 
    }
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.innerContainer}>
        
        {/* 1. Шапка */}
        <div className={styles.header}>
          <h2 className={styles.title}>Filters</h2>
          <ListFilter size={18} color="#141412" strokeWidth={1.88} />
        </div>

        {/* 2. Блок цены */}
        <div className={styles.priceBlock}>
          <span className={styles.priceLabel}>Price category</span>
          <div className={styles.sliderContainer}>
            <input 
              type="range" min="0" max="990" value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className={styles.rangeInput} 
            />
          </div>
          <div className={styles.priceValues}>
            <span className={styles.priceText}>0 $</span>
            <span className={styles.priceText}>{price} $</span>
          </div>
        </div>

        <div className={styles.divider}></div>

        {/* 3. Списки чекбоксов */}
        <FilterCheckboxGroup title="Oil Type" options={OIL_TYPES} selectedOptions={selectedOilTypes} onChange={(opt) => toggleOption(opt, selectedOilTypes, setSelectedOilTypes)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Olive Variety" options={OLIVE_VARIETIES} selectedOptions={selectedVarieties} onChange={(opt) => toggleOption(opt, selectedVarieties, setSelectedVarieties)} showSaveAll={true} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Brand" options={BRANDS} selectedOptions={selectedBrands} onChange={(opt) => toggleOption(opt, selectedBrands, setSelectedBrands)} showSaveAll={true} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Region" options={REGIONS} selectedOptions={selectedRegions} onChange={(opt) => toggleOption(opt, selectedRegions, setSelectedRegions)} showSaveAll={true} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Raw Material" options={RAW_MATERIALS} selectedOptions={selectedMaterials} onChange={(opt) => toggleOption(opt, selectedMaterials, setSelectedMaterials)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Acidity Level" options={ACIDITY_LEVEL} selectedOptions={selectedAcidity} onChange={(opt) => toggleOption(opt, selectedAcidity, setSelectedAcidity)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Best For" options={BEST_FOR} selectedOptions={selectedBestFor} onChange={(opt) => toggleOption(opt, selectedBestFor, setSelectedBestFor)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Packaging" options={PACKAGING} selectedOptions={selectedPackaging} onChange={(opt) => toggleOption(opt, selectedPackaging, setSelectedPackaging)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Volume" options={VOLUMES} selectedOptions={selectedVolumes} onChange={(opt) => toggleOption(opt, selectedVolumes, setSelectedVolumes)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Intensity" options={INTENSITY} selectedOptions={selectedIntensity} onChange={(opt) => toggleOption(opt, selectedIntensity, setSelectedIntensity)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Diet & Certifications" options={CERTIFICATIONS} selectedOptions={selectedCerts} onChange={(opt) => toggleOption(opt, selectedCerts, setSelectedCerts)} />
        <div className={styles.divider}></div>

        <FilterCheckboxGroup title="Availability" options={AVAILABILITY} selectedOptions={selectedAvailability} onChange={(opt) => toggleOption(opt, selectedAvailability, setSelectedAvailability)} />

      </div>
    </aside>
  );
};