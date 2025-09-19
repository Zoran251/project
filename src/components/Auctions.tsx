import React, { useState, useEffect } from 'react';
import { Clock, Gavel, TrendingUp, Eye } from 'lucide-react';

interface Auction {
  id: number;
  title: string;
  artist: string;
  currentBid: number;
  minBid: number;
  image: string;
  endTime: Date;
  bidCount: number;
  startingBid: number;
  category: string;
  dimensions: string;
  year: number;
  description: string;
  isActive: boolean;
}

const Auctions: React.FC = () => {
  const [auctions, setAuctions] = useState<Auction[]>([
    {
      id: 1,
      title: 'Noćni Pejzaž',
      artist: 'Milica Đorđević',
      currentBid: 85000,
      minBid: 88000,
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=800',
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      bidCount: 23,
      startingBid: 45000,
      category: 'Slika',
      dimensions: '90x70cm',
      year: 2023,
      description: 'Impresionistička slika noćnog pejzaža sa jedinstvenom upotrebom svetla.',
      isActive: true
    },
    {
      id: 2,
      title: 'Moderna Skulptura',
      artist: 'Petar Marković',
      currentBid: 125000,
      minBid: 130000,
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
      endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      bidCount: 18,
      startingBid: 75000,
      category: 'Skulptura',
      dimensions: '45x30x30cm',
      year: 2024,
      description: 'Savremena skulptura od corten čelika sa jedinstvenim patinama.',
      isActive: true
    },
    {
      id: 3,
      title: 'Urbana Grafika',
      artist: 'Ana Nikolić',
      currentBid: 32000,
      minBid: 35000,
      image: 'https://images.pexels.com/photos/1183441/pexels-photo-1183441.jpeg?auto=compress&cs=tinysrgb&w=800',
      endTime: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
      bidCount: 15,
      startingBid: 20000,
      category: 'Grafika',
      dimensions: '50x40cm',
      year: 2023,
      description: 'Ograničena serija od 50 primeraka urbane grafike.',
      isActive: true
    }
  ]);

  const [selectedAuction, setSelectedAuction] = useState<Auction | null>(null);

  const calculateTimeLeft = (endTime: Date) => {
    const difference = endTime.getTime() - new Date().getTime();
    
    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      return { days, hours, minutes, seconds, isActive: true };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isActive: false };
  };

  const [timeLeft, setTimeLeft] = useState<{[key: number]: any}>({});

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: {[key: number]: any} = {};
      auctions.forEach(auction => {
        newTimeLeft[auction.id] = calculateTimeLeft(auction.endTime);
      });
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [auctions]);

  const handleBid = (auctionId: number, bidAmount: number) => {
    setAuctions(prev => 
      prev.map(auction => 
        auction.id === auctionId 
          ? { 
              ...auction, 
              currentBid: bidAmount,
              minBid: bidAmount + 3000,
              bidCount: auction.bidCount + 1
            }
          : auction
      )
    );
  };

  const formatTime = (time: any) => {
    if (!time?.isActive) return 'Završeno';
    
    return `${time.days}d ${time.hours}h ${time.minutes}m ${time.seconds}s`;
  };

  return (
    <section id="auctions" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Trenutne <span className="text-red-600">Aukcije</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Učestvujte u licitaciji za ekskluzivna umetnička dela. Sve aukcije traju 7 dana.
          </p>
        </div>

        {/* Active Auctions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {auctions.map(auction => (
            <div key={auction.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative">
                <img
                  src={auction.image}
                  alt={auction.title}
                  className="w-full h-64 object-cover"
                />
                
                {/* Time Left Badge */}
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium flex items-center space-x-1">
                  <Clock size={16} />
                  <span>{formatTime(timeLeft[auction.id])}</span>
                </div>

                {/* Current Bid Badge */}
                <div className="absolute top-4 right-4 bg-black/80 text-white px-3 py-2 rounded-lg text-sm font-medium">
                  {auction.currentBid.toLocaleString()} RSD
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                    {auction.category}
                  </span>
                  <div className="flex items-center text-gray-500 text-sm">
                    <Eye size={14} className="mr-1" />
                    <span>{auction.bidCount} ponuda</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-red-600 transition-colors cursor-pointer">
                  {auction.title}
                </h3>
                
                <p className="text-red-600 font-medium mb-2">{auction.artist}, {auction.year}</p>
                <p className="text-gray-600 text-sm mb-4">{auction.dimensions}</p>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 text-sm">Trenutna ponuda</span>
                    <span className="text-2xl font-bold text-gray-900">
                      {auction.currentBid.toLocaleString()} RSD
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-600 text-sm">Sledeća min. ponuda</span>
                    <span className="text-lg font-semibold text-red-600">
                      {auction.minBid.toLocaleString()} RSD
                    </span>
                  </div>
                  
                  {/* Bid Progress */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-red-600 h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${Math.min(((auction.currentBid - auction.startingBid) / auction.startingBid) * 100, 100)}%` 
                      }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Početna: {auction.startingBid.toLocaleString()} RSD</span>
                    <span className="flex items-center">
                      <TrendingUp size={12} className="mr-1" />
                      +{Math.round(((auction.currentBid - auction.startingBid) / auction.startingBid) * 100)}%
                    </span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => setSelectedAuction(auction)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-medium transition-colors"
                  >
                    Detalji
                  </button>
                  <button 
                    onClick={() => handleBid(auction.id, auction.minBid)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                  >
                    <Gavel size={18} />
                    <span>Licitiraj</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How Auctions Work */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Kako funkcionišu aukcije?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">1</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Registruj se</h4>
              <p className="text-gray-600 text-sm">
                Kreiraj nalog i potvrdi identitet za učešće u aukcijama
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">2</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Licitiraj</h4>
              <p className="text-gray-600 text-sm">
                Daj svoju ponudu za umetnička dela koja te zanimaju
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Pobedi</h4>
              <p className="text-gray-600 text-sm">
                Ako imaš najveću ponudu, umetnička dela su tvoja!
              </p>
            </div>
          </div>
        </div>

        {/* Auction Modal */}
        {selectedAuction && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{selectedAuction.title}</h3>
                  <button 
                    onClick={() => setSelectedAuction(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <img
                    src={selectedAuction.image}
                    alt={selectedAuction.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  
                  <div>
                    <p className="text-red-600 font-medium mb-2">
                      {selectedAuction.artist}, {selectedAuction.year}
                    </p>
                    <p className="text-gray-600 mb-4">{selectedAuction.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600 mb-6">
                      <p><span className="font-medium">Dimenzije:</span> {selectedAuction.dimensions}</p>
                      <p><span className="font-medium">Kategorija:</span> {selectedAuction.category}</p>
                      <p><span className="font-medium">Broj ponuda:</span> {selectedAuction.bidCount}</p>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-gray-900 mb-1">
                          {selectedAuction.currentBid.toLocaleString()} RSD
                        </div>
                        <div className="text-sm text-gray-600 mb-4">Trenutna ponuda</div>
                        
                        <button 
                          onClick={() => {
                            handleBid(selectedAuction.id, selectedAuction.minBid);
                            setSelectedAuction(null);
                          }}
                          className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-medium transition-colors"
                        >
                          Licitiraj {selectedAuction.minBid.toLocaleString()} RSD
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Auctions;