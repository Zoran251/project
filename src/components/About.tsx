import React from 'react';
import { Users, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            O <span className="text-red-600">Galeriji</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Galerija "Krug 3" je oaza kreativnosti u srcu grada, posvećena promociji savremene umetnosti
            i podršci talentovanih umetnika iz regiona.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Naša Misija</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Osnovana 2012. godine, galerija "Krug 3" nastala je iz strasti prema umetnosti 
                i želje da se stvori prostor gde se mogu susresti različite umetničke vizije. 
                Naš naziv simbolizuje jedinstvo tri ključna elementa: umetnik, delo i publika.
              </p>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                Kroz godine rada, postali smo prepoznatljivo mesto za ljubitelje savremene umetnosti, 
                organizujući preko 120 izložbi i predstavljajući više od 200 umetnika iz celog regiona.
              </p>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Naša Vizija</h3>
              <p className="text-gray-600 leading-relaxed">
                Težimo ka tome da budemo most između tradicionalne i savremene umetnosti, 
                pružajući platformu mladim talentima i čuvajući kulturno nasleđe za buduće generacije.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-red-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Zajednica</h4>
                <p className="text-gray-600 text-sm">Okupljamo umetnike i ljubitelje umetnosti</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-red-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Kvalitet</h4>
                <p className="text-gray-600 text-sm">Najviši standardi kuratorskog rada</p>
              </div>

              <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-red-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">Strast</h4>
                <p className="text-gray-600 text-sm">Ljubav prema umetnosti kao pokretač</p>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.pexels.com/photos/1789968/pexels-photo-1789968.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Gallery Interior"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
              <img
                src="https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Art Exhibition"
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="https://images.pexels.com/photos/1183441/pexels-photo-1183441.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Artist at Work"
                className="w-full h-64 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
              <img
                src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Gallery Event"
                className="w-full h-48 object-cover rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Naš Tim</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                  alt="Marija Petrović"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Marija Petrović</h4>
              <p className="text-red-600 font-medium mb-2">Osnivač i Direktor</p>
              <p className="text-gray-600 text-sm">Vizionar galerije sa 15 godina iskustva u kuratorskom radu</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                  alt="Stefan Jovanović"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Stefan Jovanović</h4>
              <p className="text-red-600 font-medium mb-2">Glavni Kurator</p>
              <p className="text-gray-600 text-sm">Stručnjak za savremenu umetnost i organizaciju izložbi</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/1036627/pexels-photo-1036627.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
                  alt="Ana Nikolić"
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">Ana Nikolić</h4>
              <p className="text-red-600 font-medium mb-2">Marketing Manager</p>
              <p className="text-gray-600 text-sm">Odgovorna za komunikaciju i odnose sa javnošću</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;