import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img 
                src="/src/assets/viber_slika_2025-07-28_15-34-36-002.webp" 
                alt="Krug 3 Logo" 
                className="h-8 w-auto"
              />
            </div>
            
            <p className="text-gray-400 leading-relaxed mb-6">
              Oaza kreativnosti u srcu Beograda. Povezujemo umetnike sa ljubiteljima 
              umetnosti kroz inspirativne izložbe i nezaboravna iskustva.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Brzi linkovi</h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  O nama
                </a>
              </li>
              <li>
                <a href="#exhibitions" className="text-gray-400 hover:text-white transition-colors">
                  Trenutne izložbe
                </a>
              </li>
              <li>
                <a href="#shop" className="text-gray-400 hover:text-white transition-colors">
                  Online prodavnica
                </a>
              </li>
              <li>
                <a href="#auctions" className="text-gray-400 hover:text-white transition-colors">
                  Aukcije
                </a>
              </li>
              <li>
                <a href="#blog" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6">Naše usluge</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Organizacija izložbi
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Kuratorski rad
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Procena umetničkih dela
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Konzerviranje
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Edukativni programi
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privatne ture
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Kontakt informacije</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-red-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">Knez Mihailova 25</p>
                  <p className="text-gray-300">11000 Beograd, Srbija</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-red-600 flex-shrink-0" />
                <p className="text-gray-300">+381 11 234 5678</p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-red-600 flex-shrink-0" />
                <p className="text-gray-300">info@krug3.rs</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Vaš email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-red-600 text-white placeholder-gray-400"
                />
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-r-lg transition-colors">
                  <Mail size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Donations Banner */}
        <div className="border-t border-gray-800 py-8">
          <div className="bg-gradient-to-r from-red-600/10 to-red-800/10 border border-red-600/20 rounded-xl p-6 text-center">
            <h3 className="text-xl font-bold mb-3 flex items-center justify-center">
              <Heart className="w-6 h-6 text-red-600 mr-2" />
              Podržite naš filmski projekat
            </h3>
            <p className="text-gray-300 mb-4 max-w-2xl mx-auto">
              Vaše donacije pomažu realizaciji dokumentarnog filma o istoriji galerije 
              i omogućavaju nam da nastavimo sa promocijom savremene umetnosti.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Doniraj sada
              </button>
              <button className="text-gray-300 hover:text-white underline transition-colors">
                Saznaj više o projektu
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>&copy; {currentYear} Galerija Krug 3. Sva prava zadržana.</p>
            </div>
            
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Pravila privatnosti
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Uslovi korišćenja
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Politika kolačića
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Pravila povraćaja
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;