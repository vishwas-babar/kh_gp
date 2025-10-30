'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Image, Play, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export default function GallerySection() {
  const [currentCategory, setCurrentCategory] = useState('all');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    { id: 'all', name: 'All', count: 24 },
    { id: 'development', name: 'Development', count: 8 },
    { id: 'events', name: 'Events', count: 6 },
    { id: 'infrastructure', name: 'Infrastructure', count: 5 },
    { id: 'community', name: 'Community', count: 5 }
  ];

  const galleryItems = [
    {
      id: 1,
      title: 'New School Building Inauguration',
      category: 'development',
      type: 'image',
      date: '2024-01-10',
      description: 'Grand opening of the new primary school building with modern facilities'
    },
    {
      id: 2,
      title: 'Water Supply Project Completion',
      category: 'infrastructure',
      type: 'image',
      date: '2024-01-05',
      description: 'Successful completion of the village-wide water supply infrastructure'
    },
    {
      id: 3,
      title: 'Republic Day Celebration 2024',
      category: 'events',
      type: 'video',
      date: '2024-01-26',
      description: 'Annual Republic Day celebration with cultural programs'
    },
    {
      id: 4,
      title: 'Solar Street Light Installation',
      category: 'infrastructure',
      type: 'image',
      date: '2023-12-20',
      description: 'Installation of energy-efficient LED street lights across all wards'
    },
    {
      id: 5,
      title: 'Women Self-Help Group Meeting',
      category: 'community',
      type: 'image',
      date: '2024-01-15',
      description: 'Monthly meeting of local women self-help groups discussing micro-finance'
    },
    {
      id: 6,
      title: 'Village Clean-up Drive',
      category: 'community',
      type: 'image',
      date: '2024-01-08',
      description: 'Community participation in the Swachh Bharat cleanliness campaign'
    },
    {
      id: 7,
      title: 'Digital Literacy Training',
      category: 'development',
      type: 'video',
      date: '2024-01-12',
      description: 'Training session for villagers on using digital government services'
    },
    {
      id: 8,
      title: 'Farmers Meeting - Kharif Season',
      category: 'community',
      type: 'image',
      date: '2023-12-28',
      description: 'Discussion on crop planning and government assistance programs'
    },
    {
      id: 9,
      title: 'Road Construction Progress',
      category: 'infrastructure',
      type: 'image',
      date: '2024-01-03',
      description: 'Ongoing construction of concrete roads in Ward 2'
    }
  ];

  const filteredItems = currentCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === currentCategory);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredItems.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Village Gallery
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Explore the progress, events, and community spirit of Khanepuri through
            our visual documentation of development initiatives and celebrations.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setCurrentCategory(category.id);
                setCurrentImageIndex(0);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentCategory === category.id
                  ? 'bg-green-600 text-white card-shadow'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </motion.div>

        {/* Featured Image/Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative mb-12"
        >
          <div className="relative h-96 md:h-[500px] bg-linear-to-br from-green-200 to-green-300 rounded-3xl overflow-hidden card-shadow">
            <div className="absolute inset-0 bg-linear-to-br from-green-800/20 to-green-600/20 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="w-24 h-24 bg-white/90 rounded-full flex items-center justify-center mx-auto">
                  {filteredItems[currentImageIndex]?.type === 'video' ? (
                    <Play size={40} className="text-green-800" />
                  ) : (
                    <Image size={40} className="text-green-800" />
                  )}
                </div>
                <div className="bg-white/90 rounded-2xl p-6 max-w-md mx-4">
                  <h3 className="text-xl font-bold text-green-900 mb-2">
                    {filteredItems[currentImageIndex]?.title}
                  </h3>
                  <p className="text-gray-700 mb-3">
                    {filteredItems[currentImageIndex]?.description}
                  </p>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{new Date(filteredItems[currentImageIndex]?.date || '').toLocaleDateString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200 card-shadow"
            >
              <ChevronLeft size={24} className="text-green-800" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200 card-shadow"
            >
              <ChevronRight size={24} className="text-green-800" />
            </button>
          </div>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative bg-linear-to-br from-gray-100 to-gray-200 rounded-2xl overflow-hidden card-shadow hover:transform hover:scale-105 transition-all duration-300 cursor-pointer ${
                index === currentImageIndex ? 'ring-4 ring-green-500' : ''
              }`}
              onClick={() => setCurrentImageIndex(index)}
            >
              <div className="aspect-video flex items-center justify-center">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center">
                  {item.type === 'video' ? (
                    <Play size={24} className="text-green-800" />
                  ) : (
                    <Image size={24} className="text-green-800" />
                  )}
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4">
                <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                <div className="flex items-center space-x-2 text-white/80 text-sm">
                  <Calendar size={14} />
                  <span>{new Date(item.date).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
              
              {item.type === 'video' && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  VIDEO
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-linear-to-r from-green-800 to-green-600 rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">150+</div>
              <div className="text-green-100">Photos Captured</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">25+</div>
              <div className="text-green-100">Video Documentaries</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-green-100">Events Covered</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">3 Years</div>
              <div className="text-green-100">Digital Documentation</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
