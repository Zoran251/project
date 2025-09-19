import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'sr' | 'en' | 'de' | 'ru';

interface TranslationContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Define translations for all texts
const translations = {
  sr: {
    // Navigation
    'nav.home': 'Početna',
    'nav.about': 'O nama',
    'nav.exhibitions': 'Izložbe',
    'nav.shop': 'Prodavnica',
    'nav.blog': 'Blog',
    'nav.auctions': 'Aukcije',
    'nav.contact': 'Kontakt',
    // Hero section
    'hero.title': 'Dobrodošli u Krug 3',
    'hero.subtitle': 'Umetnost koja inspiriše',
    // About section
    'about.title': 'O nama',
    'about.description': 'Galerija koja spaja tradicionalnu i savremenu umetnost',
    // Exhibitions
    'exhibitions.title': 'Izložbe',
    'exhibitions.upcoming': 'Predstojeće izložbe',
    // Shop
    'shop.title': 'Prodavnica',
    'shop.browse': 'Pregledaj proizvode',
    // Auctions
    'auctions.title': 'Aukcije',
    'auctions.upcoming': 'Predstojeće aukcije',
    // Blog
    'blog.title': 'Blog',
    'blog.readMore': 'Pročitaj više',
    // Contact
    'contact.title': 'Kontakt',
    'contact.form.name': 'Ime',
    'contact.form.email': 'Email',
    'contact.form.message': 'Poruka',
    'contact.form.submit': 'Pošalji',
    // Footer
    'footer.rights': 'Sva prava zadržana',
    'footer.privacy': 'Politika privatnosti',
    'footer.terms': 'Uslovi korišćenja'
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.exhibitions': 'Exhibitions',
    'nav.shop': 'Shop',
    'nav.blog': 'Blog',
    'nav.auctions': 'Auctions',
    'nav.contact': 'Contact',
    // Hero section
    'hero.title': 'Welcome to Krug 3',
    'hero.subtitle': 'Art that inspires',
    // About section
    'about.title': 'About Us',
    'about.description': 'A gallery bridging traditional and contemporary art',
    // Exhibitions
    'exhibitions.title': 'Exhibitions',
    'exhibitions.upcoming': 'Upcoming Exhibitions',
    // Shop
    'shop.title': 'Shop',
    'shop.browse': 'Browse Products',
    // Auctions
    'auctions.title': 'Auctions',
    'auctions.upcoming': 'Upcoming Auctions',
    // Blog
    'blog.title': 'Blog',
    'blog.readMore': 'Read More',
    // Contact
    'contact.title': 'Contact',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Submit',
    // Footer
    'footer.rights': 'All rights reserved',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use'
  },
  de: {
    'nav.home': 'Startseite',
    'nav.about': 'Über uns',
    'nav.exhibitions': 'Ausstellungen',
    'nav.shop': 'Shop',
    'nav.blog': 'Blog',
    'nav.auctions': 'Auktionen',
    'nav.contact': 'Kontakt',
    // Hero section
    'hero.title': 'Willkommen bei Krug 3',
    'hero.subtitle': 'Kunst, die inspiriert',
    // About section
    'about.title': 'Über uns',
    'about.description': 'Eine Galerie, die traditionelle und zeitgenössische Kunst verbindet',
    // Exhibitions
    'exhibitions.title': 'Ausstellungen',
    'exhibitions.upcoming': 'Kommende Ausstellungen',
    // Shop
    'shop.title': 'Shop',
    'shop.browse': 'Produkte durchsuchen',
    // Auctions
    'auctions.title': 'Auktionen',
    'auctions.upcoming': 'Kommende Auktionen',
    // Blog
    'blog.title': 'Blog',
    'blog.readMore': 'Weiterlesen',
    // Contact
    'contact.title': 'Kontakt',
    'contact.form.name': 'Name',
    'contact.form.email': 'E-Mail',
    'contact.form.message': 'Nachricht',
    'contact.form.submit': 'Absenden',
    // Footer
    'footer.rights': 'Alle Rechte vorbehalten',
    'footer.privacy': 'Datenschutz',
    'footer.terms': 'Nutzungsbedingungen'
  },
  ru: {
    'nav.home': 'Главная',
    'nav.about': 'О нас',
    'nav.exhibitions': 'Выставки',
    'nav.shop': 'Магазин',
    'nav.blog': 'Блог',
    'nav.auctions': 'Аукционы',
    'nav.contact': 'Контакты',
    // Hero section
    'hero.title': 'Добро пожаловать в Круг 3',
    'hero.subtitle': 'Искусство, которое вдохновляет',
    // About section
    'about.title': 'О нас',
    'about.description': 'Галерея, объединяющая традиционное и современное искусство',
    // Exhibitions
    'exhibitions.title': 'Выставки',
    'exhibitions.upcoming': 'Предстоящие выставки',
    // Shop
    'shop.title': 'Магазин',
    'shop.browse': 'Просмотр товаров',
    // Auctions
    'auctions.title': 'Аукционы',
    'auctions.upcoming': 'Предстоящие аукционы',
    // Blog
    'blog.title': 'Блог',
    'blog.readMore': 'Читать далее',
    // Contact
    'contact.title': 'Контакты',
    'contact.form.name': 'Имя',
    'contact.form.email': 'Email',
    'contact.form.message': 'Сообщение',
    'contact.form.submit': 'Отправить',
    // Footer
    'footer.rights': 'Все права защищены',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия использования'
  },
};

export const TranslationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('sr');

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
  };

  const t = (key: string): string => {
    return translations[currentLanguage][key] || key;
  };

  return (
    <TranslationContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
