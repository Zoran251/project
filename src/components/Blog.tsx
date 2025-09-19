import React from 'react';
import { Calendar, User, ArrowRight, MessageCircle, Tag } from 'lucide-react';

const Blog: React.FC = () => {
  const blogPosts = [
    {
      id: 1,
      title: 'Savremena umetnost u digitalnom dobu',
      excerpt: 'Kako se menja percepcija umetnosti kroz nove tehnologije i digitalne platforme.',
      author: 'Marija Petrović',
      date: '15. Januar 2025',
      readTime: '8 min čitanja',
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Tehnologija',
      comments: 12,
      tags: ['Digitalna umetnost', 'Savremeno', 'NFT'],
      featured: true
    },
    {
      id: 2,
      title: 'Intervju sa mladim umetnikom Stefanom Jovanovićem',
      excerpt: 'Razgovor o inspiraciji, kreativnom procesu i budućim projektima.',
      author: 'Ana Nikolić',
      date: '12. Januar 2025',
      readTime: '6 min čitanja',
      image: 'https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Intervju',
      comments: 8,
      tags: ['Portret', 'Umetnik', 'Kreativnost'],
      featured: false
    },
    {
      id: 3,
      title: 'Istorija galerije "Krug 3" kroz 12 godina rada',
      excerpt: 'Od skromnih početaka do prepoznatljivog mesta za ljubitelje umetnosti.',
      author: 'Stefan Jovanović',
      date: '10. Januar 2025',
      readTime: '10 min čitanja',
      image: 'https://images.pexels.com/photos/1183441/pexels-photo-1183441.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Istorija',
      comments: 15,
      tags: ['Galerija', 'Istorija', 'Tradicija'],
      featured: false
    },
    {
      id: 4,
      title: 'Kako početi sa kolekcioniranjem umetnosti',
      excerpt: 'Praktični saveti za početnike koji žele da izgrade svoju prvu umetničku kolekciju.',
      author: 'Milica Đorđević',
      date: '8. Januar 2025',
      readTime: '7 min čitanja',
      image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Vodič',
      comments: 6,
      tags: ['Kolekcija', 'Saveti', 'Početnik'],
      featured: false
    },
    {
      id: 5,
      title: 'Najznačajnije izložbe 2024. godine',
      excerpt: 'Pregled najuspešnijih izložbi organizovanih u galeriji tokom prošle godine.',
      author: 'Petar Marković',
      date: '5. Januar 2025',
      readTime: '12 min čitanja',
      image: 'https://images.pexels.com/photos/1789968/pexels-photo-1789968.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Pregled',
      comments: 20,
      tags: ['Izložbe', '2024', 'Retrospektiva'],
      featured: false
    },
    {
      id: 6,
      title: 'Umetnost kao investicija u neizvesna vremena',
      excerpt: 'Zašto umetnička dela predstavljaju stabilnu investiciju i kako proceniti njihovu vrednost.',
      author: 'Ana Nikolić',
      date: '3. Januar 2025',
      readTime: '9 min čitanja',
      image: 'https://images.pexels.com/photos/1070534/pexels-photo-1070534.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Ekonomija',
      comments: 11,
      tags: ['Investicije', 'Vrednost', 'Ekonomija'],
      featured: false
    }
  ];

  const categories = [
    { name: 'Svi članci', count: 24, active: true },
    { name: 'Tehnologija', count: 6, active: false },
    { name: 'Intervju', count: 8, active: false },
    { name: 'Vodič', count: 5, active: false },
    { name: 'Istorija', count: 3, active: false },
    { name: 'Pregled', count: 2, active: false }
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Naš <span className="text-red-600">Blog</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Istražite svet umetnosti kroz naše članke, intervjue sa umetnicima i analize savremenih trendova.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content */}
          <div className="lg:flex-1">
            {/* Featured Post */}
            {featuredPost && (
              <article className="bg-white rounded-2xl overflow-hidden shadow-xl mb-12 hover:shadow-2xl transition-shadow duration-300">
                <div className="lg:flex">
                  <div className="lg:w-1/2">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-64 lg:h-full object-cover"
                    />
                  </div>
                  <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full font-medium">
                        Izdvojeno
                      </span>
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
                        {featuredPost.category}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 hover:text-red-600 transition-colors cursor-pointer">
                      {featuredPost.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User size={14} />
                          <span>{featuredPost.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{featuredPost.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle size={14} />
                        <span>{featuredPost.comments} komentara</span>
                      </div>
                    </div>

                    <button className="inline-flex items-center text-red-600 hover:text-red-700 font-semibold transition-colors group">
                      <span>Pročitaj ceo članak</span>
                      <ArrowRight size={18} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Regular Posts Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {regularPosts.map(post => (
                <article key={post.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-red-600 transition-colors cursor-pointer line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-1">
                          <User size={12} />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={12} />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <span>{post.readTime}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-gray-500 text-xs">
                        <MessageCircle size={12} />
                        <span>{post.comments}</span>
                      </div>
                      
                      <button className="inline-flex items-center text-red-600 hover:text-red-700 text-sm font-medium transition-colors group">
                        <span>Čitaj više</span>
                        <ArrowRight size={14} className="ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-medium transition-colors">
                Učitaj više članaka
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-80">
            {/* Categories */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Tag size={20} className="mr-2" />
                Kategorije
              </h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.name}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex justify-between items-center ${
                      category.active
                        ? 'bg-red-600 text-white'
                        : 'text-gray-700 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <span>{category.name}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      category.active 
                        ? 'bg-white/20' 
                        : 'bg-gray-200'
                    }`}>
                      {category.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-red-600 text-white rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold mb-3">Pretplati se na newsletter</h3>
              <p className="text-red-100 text-sm mb-4">
                Budi prvi koji će saznati za nove članke i najave izložbi.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Tvoj email"
                  className="w-full px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white focus:outline-none"
                />
                <button className="w-full bg-white text-red-600 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Pretplati se
                </button>
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Najpopularnije</h3>
              <div className="space-y-4">
                {blogPosts.slice(0, 3).map((post, index) => (
                  <div key={post.id} className="flex space-x-3 group cursor-pointer">
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">
                        {post.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                    </div>
                    <div className="flex-shrink-0 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                      {index + 1}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Blog;