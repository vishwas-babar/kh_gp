'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Award } from 'lucide-react';

export default function PanchayatMembers() {
  const members = [
    {
      name: 'Shri Rajesh Kumar Patil',
      position: 'Sarpanch',
      experience: '8 years',
      phone: '+91 94XX-XXX-001',
      email: 'sarpanch@khanepurigp.gov.in',
      achievements: ['Rural Development Award 2023', 'Digital Governance Pioneer'],
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Smt. Sunita Devi Sharma',
      position: 'Up-Sarpanch',
      experience: '5 years',
      phone: '+91 94XX-XXX-002',
      email: 'upsarpanch@khanepurigp.gov.in',
      achievements: ['Women Empowerment Leader', 'Education Champion'],
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Shri Mohan Lal Verma',
      position: 'Ward Member - 1',
      experience: '6 years',
      phone: '+91 94XX-XXX-003',
      email: 'ward1@khanepurigp.gov.in',
      achievements: ['Infrastructure Development', 'Water Management Expert'],
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Smt. Kavita Ramesh Joshi',
      position: 'Ward Member - 2',
      experience: '4 years',
      phone: '+91 94XX-XXX-004',
      email: 'ward2@khanepurigp.gov.in',
      achievements: ['Health Initiative Leader', 'Sanitation Champion'],
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Shri Dinesh Kumar Singh',
      position: 'Ward Member - 3',
      experience: '3 years',
      phone: '+91 94XX-XXX-005',
      email: 'ward3@khanepurigp.gov.in',
      achievements: ['Youth Development', 'Sports Promoter'],
      image: '/api/placeholder/200/200'
    },
    {
      name: 'Smt. Priya Suresh Gupta',
      position: 'Ward Member - 4',
      experience: '2 years',
      phone: '+91 94XX-XXX-006',
      email: 'ward4@khanepurigp.gov.in',
      achievements: ['Environmental Conservation', 'Green Village Initiative'],
      image: '/api/placeholder/200/200'
    }
  ];

  return (
    <section id="members" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Panchayat Members
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Meet our dedicated team of elected representatives who work tirelessly
            for the development and welfare of our village community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {members.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 card-shadow hover:transform hover:scale-105 transition-all duration-300 border border-gray-100"
            >
              <div className="text-center mb-8">
                <div className="w-32 h-32 bg-linear-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-white">
                    {member.name.split(' ')[1]?.[0] || member.name[0]}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{member.name}</h3>
                <p className="text-green-700 font-semibold text-lg mb-2">{member.position}</p>
                <p className="text-gray-600">Experience: {member.experience}</p>
              </div>

              <div className="space-y-5 mb-8">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone size={18} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">{member.phone}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail size={18} className="text-green-600" />
                  </div>
                  <span className="text-gray-700 break-all text-sm">{member.email}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Award size={18} className="text-orange-500" />
                  <span className="font-semibold text-gray-800">Key Achievements</span>
                </div>
                {member.achievements.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
                    <span className="text-gray-600">{achievement}</span>
                  </div>
                ))}
              </div>

              <button className="w-full border-2 border-green-600 text-green-600 py-4 px-8 rounded-xl font-semibold text-lg hover:bg-green-600 hover:text-white transition-all duration-200">
                Contact Member
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-linear-to-r from-green-800 to-green-600 rounded-3xl p-12 md:p-16 text-white text-center"
        >
          <h3 className="text-4xl font-bold mb-6">Want to Connect with Us?</h3>
          <p className="text-xl opacity-90 mb-12 max-w-3xl mx-auto">
            Our office is open for public meetings every Tuesday and Friday from 10:00 AM to 4:00 PM.
            Citizens are welcome to discuss their concerns and suggestions.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center space-x-4">
              <MapPin size={28} />
              <div className="text-left">
                <p className="font-semibold text-lg">Office Address</p>
                <p className="opacity-80">Panchayat Bhavan, Khanepuri</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Phone size={28} />
              <div className="text-left">
                <p className="font-semibold text-lg">Main Office</p>
                <p className="opacity-80">+91 94XX-XXX-000</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Mail size={28} />
              <div className="text-left">
                <p className="font-semibold text-lg">General Inquiry</p>
                <p className="opacity-80">info@khanepurigp.gov.in</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
