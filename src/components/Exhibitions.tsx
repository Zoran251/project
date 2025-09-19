import React, { useState } from 'react';
import { Calendar, Eye, ArrowRight, Play, Users } from 'lucide-react';

const Exhibitions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('current');

  const currentExhibitions = [
    {
      id: 1,
      title: 'Fragmenti Vremena',
      artist: 'Milica Đorđević',
      date: '15. Jan - 28. Feb 2025',
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Kroz skulpture i instalacije, umetnica istražuje prolaznost vremena.',
      visitors: 2340,
      featured: true
    },
    {
      id: 2,
      title: 'Urbani Refleksi',
      artist: 'Petar Marković',
      date: '10. Jan - 15. Mar 2025',
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Fotografska interpretacija savremenog gradskog života.',
      visitors: 1890,
      featured: false
    },
    {
      id: 3,
      title: 'Apstraktni Dijalozi',
      artist: 'Jovana Stojanović',
      date: '20. Dec 2024 - 10. Feb 2025',
      image: 'https://images.pexels.com/photos/1183441/pexels-photo-1183441.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Kolekcija apstraktnih slika koje istražuju emocije kroz boju.',
      visitors: 3210,
      featured: false
    }
  ];

  const pastExhibitions = [
    {
      id: 4,
      title: 'Memory Landscapes',
      artist: 'Various Artists',
      date: '15. Sep - 30. Nov 2024',
      image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Grupna izložba koja je istraživala temu sećanja kroz različite medijume.',
      visitors: 4520,
      featured: false
    },
    {
      id: 5,
      title: 'Digital Renaissance',
      artist: 'Marko Petrović',
      date: '20. Jun - 25. Aug 2024',
      image: 'https://images.pexels.com/photos/1789968/pexels-photo-1789968.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Pioneering exhibition exploring the intersection of traditional art and technology.',
      visitors: 3840,
      featured: false
    }
  ];

  const onlineExhibitions = [
    {
      id: 6,
      title: 'Virtuelni Prostori',
      artist: 'Collective',
      date: 'Stalno dostupno',
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: '360° virtuelna tura kroz izabrana dela iz kolekcije galerije.',
      visitors: 12500,
      featured: true,
      isVirtual: true
    }
  ];

  const renderExhibitions = (exhibitions: any[]) => {
    return exhibitions.map((exhibition, index) => (
      <div
        key={exhibition.id}
        className={`group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
          exhibition.featured ? 'lg:col-span-2 lg:row-span-2' : ''
        }`}
      >
        <div className="relative overflow-hidden">
          <img
            src={exhibition.image}
            alt={exhibition.title}
            className={`w-full object-cover group-hover:scale-110 transition-transform duration-500 ${
              exhibition.featured ? 'h-80 lg:h-96' : 'h-64'
            }`}
          />
          {exhibition.isVirtual && (
            <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
              <Play size={14} />
              <span>360° Tura</span>
            </div>
          )}
          {exhibition.featured && (
            <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
              Izdvojeno
            </div>
          )}
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                <Eye size={18} />
                <span>Pogledaj Izložbu</span>
              </button>
            </div>
          </div>
        </div>

        <div className={`p-6 ${exhibition.featured ? 'lg:p-8' : ''}`}>
          <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar size={14} />
              <span>{exhibition.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users size={14} />
              <span>{exhibition.visitors.toLocaleString()} poseta</span>
            </div>
          </div>

          <h3 className={`font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors ${
            exhibition.featured ? 'text-2xl lg:text-3xl' : 'text-xl'
          }`}>
            {exhibition.title}
          </h3>
          
          <p className="text-red-600 font-medium mb-3">{exhibition.artist}</p>
          
          <p className={`text-gray-600 leading-relaxed ${
            exhibition.featured ? 'text-lg mb-6' : 'mb-4'
          }`}>
            {exhibition.description}
          </p>

          <button className="inline-flex items-center text-red-600 hover:text-red-700 font-medium transition-colors group">
            <span>Saznaj više</span>
            <ArrowRight size={16} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    ));
  };

  return (
    <section id="exhibitions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Naše <span className="text-red-600">Izložbe</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Otkrijte svet savremene umetnosti kroz pažljivo kurirana dela najtalentovanijih umetnika regiona.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-lg shadow-lg">
            <button
              onClick={() => setActiveTab('current')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'current'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              Trenutne Izložbe
            </button>
            <button
              onClick={() => setActiveTab('online')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'online'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              Online Izložbe
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'past'
                  ? 'bg-red-600 text-white'
                  : 'text-gray-600 hover:text-red-600'
              }`}
            >
              Arhiva
            </button>
          </div>
        </div>

        {/* Exhibition Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-max">
          {activeTab === 'current' && renderExhibitions(currentExhibitions)}
          {activeTab === 'online' && renderExhibitions(onlineExhibitions)}
          {activeTab === 'past' && renderExhibitions(pastExhibitions)}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Želite da izložite svoja dela?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Galerija "Krug 3" uvek traži nova talentovana umetnice. Pošaljite nam svoj portfolio 
              i pridružite se našoj kreativnoj zajednici.
            </p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Kontaktiraj nas
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Exhibitions;