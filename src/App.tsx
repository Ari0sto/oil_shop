import React from 'react';
import { Header } from './components/Header/Header';
import { CategoryCards } from './components/CategoryCards/CategoryCards';
import { CatalogLayout } from './components/CatalogLayout/CatalogLayout';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <CategoryCards />
      <CatalogLayout />
      <Footer />
    </>
  );
}

export default App;