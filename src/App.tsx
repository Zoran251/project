import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Exhibitions from './components/Exhibitions';
import Shop from './components/Shop';
import Auctions from './components/Auctions';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { TranslationProvider } from './context/TranslationContext';

function App() {
  return (
    <TranslationProvider>
      <div className="min-h-screen bg-white">
        <Header />
        <Hero />
        <About />
        <Exhibitions />
        <Shop />
        <Auctions />
        <Blog />
        <Contact />
        <Footer />
      </div>
    </TranslationProvider>
  );
}

export default App;