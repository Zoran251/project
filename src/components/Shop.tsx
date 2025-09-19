import React, { useState } from 'react';
import { ShoppingCart, Heart, Filter, Search, Star } from 'lucide-react';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const categories = [
    { id: 'all', name: 'Sve', count: 45 },
    { id: 'paintings', name: 'Slike', count: 18 },
    { id: 'sculptures', name: 'Skulpture', count: 12 },
    { id: 'graphics', name: 'Grafike', count: 8 },
    { id: 'photography', name: 'Fotografije', count: 7 }
  ];

  const products = [
    {
      id: 1,
      title: 'Apstraktni San',
      artist: 'Milica Đorđević',
      price: 45000,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'paintings',
      dimensions: '80x60cm',
      medium: 'Akril na platnu',
      rating: 4.8,
      reviews: 12,
      isFavorite: false,
      isNew: true,
      inStock: true
    },
    {
      id: 2,
      title: 'Urbana Meditacija',
      artist: 'Petar Marković',
      price: 28000,
      originalPrice: 35000,
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'photography',
      dimensions: '60x40cm',
      medium: 'Digitalna fotografija',
      rating: 4.9,
      reviews: 8,
      isFavorite: true,
      isNew: false,
      inStock: true
    },
    {
      id: 3,
      title: 'Fragmenti Svetla',
      artist: 'Ana Nikolić',
      price: 125000,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1183441/pexels-photo-1183441.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'sculptures',
      dimensions: '40x30x25cm',
      medium: 'Bronza',
      rating: 5.0,
      reviews: 15,
      isFavorite: false,
      isNew: true,
      inStock: false
    },
    {
      id: 4,
      title: 'Ritam Grada',
      artist: 'Stefan Jovanović',
      price: 32000,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'graphics',
      dimensions: '50x35cm',
      medium: 'Serigracija',
      rating: 4.7,
      reviews: 6,
      isFavorite: false,
      isNew: false,
      inStock: true
    },
    {
      id: 5,
      title: 'Emocionalni Spektar',
      artist: 'Jovana Stojanović',
      price: 75000,
      originalPrice: null,
      image: 'https://images.pexels.com/photos/1789968/pexels-photo-1789968.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'paintings',
      dimensions: '100x70cm',
      medium: 'Ulje na platnu',
      rating: 4.9,
      reviews: 20,
      isFavorite: true,
      isNew: false,
      inStock: true
    },
    {
      id: 6,
      title: 'Moderna Geometrija',
      artist: 'Marko Petrović',
      price: 22000,
      originalPrice: 28000,
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'graphics',
      dimensions: '40x40cm',
      medium: 'Digitalna umetnost',
      rating: 4.6,
      reviews: 9,
      isFavorite: false,
      isNew: false,
      inStock: true
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="shop" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Online <span className="text-red-600">Prodavnica</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Proširite svoju kolekciju originalnim umetničkim delima od renomiranih umetnika.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Categories */}
          <div className="lg:w-64">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Filter size={20} className="mr-2" />
              Kategorije
            </h3>
            <div className="space-y-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex justify-between items-center ${
                    selectedCategory === category.id
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{category.name}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    selectedCategory === category.id
                      ? 'bg-white/20'
                      : 'bg-gray-300'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Pretraži dela..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent min-w-44"
              >
                <option value="newest">Najnovije</option>
                <option value="price-low">Cena: nizak - visok</option>
                <option value="price-high">Cena: visok - nizak</option>
                <option value="popular">Najpopularnije</option>
              </select>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <div key={product.id} className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col space-y-2">
                      {product.isNew && (
                        <span className="bg-red-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                          Novo
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="bg-green-600 text-white px-2 py-1 rounded-md text-xs font-medium">
                          -20%
                        </span>
                      )}
                    </div>

                    {/* Favorite Button */}
                    <button className="absolute top-3 right-3 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <Heart size={18} className={`${product.isFavorite ? 'text-red-600 fill-current' : 'text-gray-600'}`} />
                    </button>

                    {/* Stock Status */}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-gray-800 text-white px-4 py-2 rounded-lg font-medium">
                          Rasprodato
                        </span>
                      </div>
                    )}

                    {/* Hover Actions */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button 
                        disabled={!product.inStock}
                        className={`px-6 py-3 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                          product.inStock
                            ? 'bg-red-600 hover:bg-red-700 text-white'
                            : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingCart size={18} />
                        <span>{product.inStock ? 'Dodaj u korpu' : 'Rasprodato'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            className={`${
                              i < Math.floor(product.rating) 
                                ? 'text-yellow-400 fill-current' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">
                        ({product.reviews} recenzija)
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-red-600 transition-colors">
                      {product.title}
                    </h3>
                    
                    <p className="text-red-600 font-medium mb-3">{product.artist}</p>
                    
                    <div className="text-sm text-gray-600 space-y-1 mb-4">
                      <p><span className="font-medium">Dimenzije:</span> {product.dimensions}</p>
                      <p><span className="font-medium">Tehnika:</span> {product.medium}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900">
                          {product.price.toLocaleString()} RSD
                        </span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            {product.originalPrice.toLocaleString()} RSD
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-medium transition-colors">
                Učitaj više dela
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;