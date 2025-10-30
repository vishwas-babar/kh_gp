'use client';

import { motion } from 'framer-motion';
import { Users, MapPin, Award, Phone } from 'lucide-react';

export default function PanchayatHighlights() {
  const highlights = [
    {
      icon: Users,
      title: 'Population',
      value: '3,247',
      subtitle: 'Proud Citizens',
      color: 'bg-blue-100 text-blue-800'
    },
    {
      icon: MapPin,
      title: 'Area',
      value: '847',
      subtitle: 'Hectares',
      color: 'bg-green-100 text-green-800'
    },
    {
      icon: Award,
      title: 'Initiatives',
      value: '12+',
      subtitle: 'Active Projects',
      color: 'bg-orange-100 text-orange-800'
    },
    {
      icon: Phone,
      title: 'Response Time',
      value: '24hrs',
      subtitle: 'Average Query Resolution',
      color: 'bg-purple-100 text-purple-800'
    }
  ];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Panchayat at a Glance
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover the key statistics and achievements that define our village community
            and showcase our commitment to progress and development.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {highlights.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-10 card-shadow hover:transform hover:scale-105 transition-all duration-300 border border-gray-100"
              >
                <div className={`w-20 h-20 rounded-3xl ${item.color} flex items-center justify-center mb-8`}>
                  <IconComponent size={36} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-4xl font-bold text-gray-900">{item.value}</h3>
                  <p className="text-xl font-semibold text-gray-800">{item.title}</p>
                  <p className="text-lg text-gray-600">{item.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-linear-to-r from-green-800 to-green-600 rounded-3xl p-12 md:p-16 text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-4xl font-bold mb-6">Our Vision</h3>
              <p className="text-xl leading-relaxed opacity-90">
                To transform Khanepuri into a model village that showcases the perfect blend
                of traditional values and modern governance, ensuring prosperity, sustainability,
                and quality of life for all our citizens.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold mb-3">100%</div>
                <div className="text-lg opacity-80">Digital Services</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-3">24/7</div>
                <div className="text-lg opacity-80">Citizen Support</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-3">15+</div>
                <div className="text-lg opacity-80">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-3">95%</div>
                <div className="text-lg opacity-80">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
