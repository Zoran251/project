import React, { useState } from 'react';
import { Search, User, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const { currentLanguage, setLanguage, t } = useTranslation();

  const navItems = [
    { key: 'nav.home', href: '#home' },
    { key: 'nav.about', href: '#about' },
    { key: 'nav.exhibitions', href: '#exhibitions' },
    { key: 'nav.shop', href: '#shop' },
    { key: 'nav.blog', href: '#blog' },
    { key: 'nav.auctions', href: '#auctions' },
    { key: 'nav.contact', href: '#contact' }
  ];

  const languages = [
    { code: 'sr', name: 'SRB', flag: '🇷🇸' },
    { code: 'en', name: 'ENG', flag: '🇺🇸' },
    { code: 'de', name: 'DEU', flag: '🇩🇪' },
    { code: 'ru', name: 'RUS', flag: '🇷🇺' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-md text-white z-50 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="/src/assets/viber_slika_2025-07-28_15-34-36-002.webp" 
              alt="Krug 3 Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium hover:text-red-500 transition-colors duration-200 relative group"
              >
                {t(item.key)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-1 text-sm font-medium hover:text-red-500 transition-colors"
              >
                <span>{languages.find(l => l.code === currentLanguage)?.flag} {languages.find(l => l.code === currentLanguage)?.name}</span>
                <ChevronDown size={16} className={`transition-transform ${isLanguageOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isLanguageOpen && (
                <div className="absolute top-full right-0 mt-2 bg-black border border-gray-700 rounded-lg py-2 w-24 shadow-xl">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLanguageOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-sm hover:bg-red-600/20 hover:text-red-400 transition-colors flex items-center space-x-2"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search */}
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <Search size={18} />
            </button>

            {/* User Account */}
            <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <User size={18} />
            </button>

            {/* Shopping Cart */}
            <button className="relative p-2 hover:bg-white/10 rounded-full transition-colors">
              <ShoppingCart size={18} />
              <span className="absolute -top-1 -right-1 bg-red-600 text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-700 py-4">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium hover:text-red-500 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;