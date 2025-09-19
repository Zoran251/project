import React, { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useTranslation } from '../context/TranslationContext';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Art Gallery Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Animated geometric shapes */}
        <div className="absolute inset-0">
          <div className={`absolute top-20 left-20 w-20 h-20 bg-red-600 rounded-full opacity-20 transition-all duration-1000 ${isLoaded ? 'animate-pulse' : ''}`}></div>
          <div className={`absolute bottom-32 right-32 w-16 h-32 bg-gray-400 opacity-30 transition-all duration-1500 ${isLoaded ? 'transform rotate-12' : ''}`}></div>
          <div className={`absolute top-1/2 right-20 w-12 h-24 bg-gray-600 opacity-25 transition-all duration-2000 ${isLoaded ? 'transform -rotate-6' : ''}`}></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            {t('hero.title')}
            <span className="text-red-500"> KRUG 3</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <button className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 shadow-xl">
              <span>Pogledaj Izložbe</span>
              <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 transform hover:scale-105">
              <Play size={20} />
              <span>Virtuelna Tura</span>
            </button>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className={`text-center transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-3xl md:text-4xl font-bold text-red-500 mb-2">150+</div>
              <div className="text-gray-300 text-lg">Umetničkih Dela</div>
            </div>
            <div className={`text-center transition-all duration-1000 delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-3xl md:text-4xl font-bold text-red-500 mb-2">25+</div>
              <div className="text-gray-300 text-lg">Umetnika</div>
            </div>
            <div className={`text-center transition-all duration-1000 delay-700 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="text-3xl md:text-4xl font-bold text-red-500 mb-2">12</div>
              <div className="text-gray-300 text-lg">Godina Tradicije</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;