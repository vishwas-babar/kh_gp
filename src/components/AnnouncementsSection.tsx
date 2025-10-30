'use client';

import { motion } from 'framer-motion';
import { Calendar, Tag, ExternalLink, Clock, Users } from 'lucide-react';

export default function AnnouncementsSection() {
  const announcements = [
    {
      id: 1,
      title: 'Digital Water Meter Installation Drive',
      description: 'New smart water meters will be installed across all wards to ensure accurate billing and water conservation.',
      date: '2024-01-15',
      category: 'Infrastructure',
      priority: 'high',
      affected: '650+ households',
      deadline: '2024-02-28'
    },
    {
      id: 2,
      title: 'PM Awas Yojana - New Applications Open',
      description: 'Eligible families can now apply for housing assistance under the Pradhan Mantri Awas Yojana.',
      date: '2024-01-10',
      category: 'Government Scheme',
      priority: 'medium',
      affected: 'Eligible families',
      deadline: '2024-03-15'
    },
    {
      id: 3,
      title: 'Swachh Bharat Mission - Cleanliness Drive',
      description: 'Community-wide cleanliness campaign with special focus on waste segregation and composting.',
      date: '2024-01-08',
      category: 'Health & Sanitation',
      priority: 'medium',
      affected: 'All residents',
      deadline: '2024-02-15'
    },
    {
      id: 4,
      title: 'Road Construction Project - Phase 2',
      description: 'Construction of new concrete roads in Ward 3 and Ward 4 will commence next month.',
      date: '2024-01-05',
      category: 'Development',
      priority: 'high',
      affected: 'Ward 3 & 4',
      deadline: '2024-04-30'
    }
  ];

  const schemes = [
    {
      name: 'Pradhan Mantri Kisan Samman Nidhi',
      description: 'Financial assistance of ₹6,000 per year for farmers',
      status: 'Active',
      beneficiaries: '142 farmers'
    },
    {
      name: 'MGNREGA',
      description: 'Guaranteed employment for rural households',
      status: 'Active',
      beneficiaries: '89 families'
    },
    {
      name: 'Ayushman Bharat',
      description: 'Health insurance coverage up to ₹5 lakhs',
      status: 'Active',
      beneficiaries: '456 families'
    },
    {
      name: 'Pradhan Mantri Awas Yojana',
      description: 'Housing assistance for eligible families',
      status: 'Enrollment Open',
      beneficiaries: '23 beneficiaries'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Infrastructure': return 'bg-blue-100 text-blue-800';
      case 'Government Scheme': return 'bg-purple-100 text-purple-800';
      case 'Health & Sanitation': return 'bg-green-100 text-green-800';
      case 'Development': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="announcements" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Announcements & Schemes
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Stay informed about the latest announcements, government schemes, and development
            initiatives that benefit our village community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Recent Announcements */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Calendar className="text-green-600" size={28} />
                <span>Recent Announcements</span>
              </h3>
            </motion.div>

            <div className="space-y-6">
              {announcements.map((announcement, index) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-3xl p-8 card-shadow hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between mb-4">
                    <div className="flex flex-wrap items-center space-x-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(announcement.category)}`}>
                        {announcement.category}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(announcement.priority)}`}>
                        {announcement.priority.toUpperCase()} PRIORITY
                      </span>
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(announcement.date).toLocaleDateString('en-IN')}
                    </div>
                  </div>

                  <h4 className="text-xl font-bold text-gray-900 mb-3">{announcement.title}</h4>
                  <p className="text-gray-600 mb-4 leading-relaxed">{announcement.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Users size={16} className="text-green-600" />
                      <span className="text-sm text-gray-700">Affected: {announcement.affected}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock size={16} className="text-orange-600" />
                      <span className="text-sm text-gray-700">
                        Deadline: {new Date(announcement.deadline).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                  </div>

                  <button className="flex items-center space-x-2 text-green-600 hover:text-green-800 font-semibold">
                    <span>Read More</span>
                    <ExternalLink size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Government Schemes */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-3">
                <Tag className="text-green-600" size={28} />
                <span>Active Schemes</span>
              </h3>
            </motion.div>

            <div className="space-y-4">
              {schemes.map((scheme, index) => (
                <motion.div
                  key={scheme.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 card-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-bold text-gray-900 text-sm leading-tight">{scheme.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      scheme.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {scheme.status}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3 leading-relaxed">{scheme.description}</p>
                  <div className="flex items-center space-x-2">
                    <Users size={14} className="text-green-600" />
                    <span className="text-xs text-gray-700">{scheme.beneficiaries}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-8 bg-linear-to-r from-green-800 to-green-600 rounded-2xl p-6 text-white text-center"
            >
              <h4 className="text-lg font-bold mb-2">Need Assistance?</h4>
              <p className="text-sm opacity-90 mb-4">
                Our team is here to help you with scheme applications and queries.
              </p>
              <button className="bg-white text-green-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                Get Help
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
