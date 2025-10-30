'use client';

import { motion } from 'framer-motion';
import { 
  FileText, 
  Home, 
  Droplets, 
  MessageSquare, 
  Bell, 
  ArrowRight,
  Clock,
  Shield
} from 'lucide-react';

export default function ServicesGrid() {
  const services = [
    {
      icon: FileText,
      title: 'Birth & Death Certificates',
      description: 'Apply for and download official birth and death certificates online',
      features: ['Online Application', 'Document Verification', 'Home Delivery'],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600'
    },
    {
      icon: Home,
      title: 'Property Tax',
      description: 'Pay property taxes, view tax history, and get property assessments',
      features: ['Online Payment', 'Tax Calculator', 'Receipt Download'],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600'
    },
    {
      icon: Droplets,
      title: 'Water Supply',
      description: 'Manage water connections, report issues, and track usage',
      features: ['Connection Requests', 'Usage Tracking', 'Issue Reporting'],
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      iconColor: 'text-cyan-600'
    },
    {
      icon: MessageSquare,
      title: 'Grievance Portal',
      description: 'Submit complaints, track resolution status, and provide feedback',
      features: ['24/7 Submission', 'Status Tracking', 'Quick Resolution'],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600'
    },
    {
      icon: Bell,
      title: 'Public Notices',
      description: 'Stay updated with official announcements and important notices',
      features: ['Real-time Updates', 'Category Filters', 'Email Alerts'],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600'
    },
    {
      icon: Shield,
      title: 'Emergency Services',
      description: 'Quick access to emergency contacts and disaster management',
      features: ['Emergency Hotline', 'Medical Assistance', 'Disaster Alerts'],
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600'
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Digital Services
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Access all government services from the comfort of your home. Our digital platform
            makes citizen services faster, transparent, and more efficient.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-10 card-shadow hover:transform hover:scale-105 transition-all duration-300 group"
              >
                <div className={`${service.bgColor} w-20 h-20 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent size={36} className={service.iconColor} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{service.title}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">{service.description}</p>
                
                <div className="space-y-4 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-base text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className={`w-full bg-linear-${service.color.replace('from-', '').replace('to-', '-')} text-white py-4 px-8 rounded-xl font-semibold text-lg flex items-center justify-center space-x-3 hover:transform hover:scale-105 transition-all duration-200`}>
                  <span>Access Service</span>
                  <ArrowRight size={20} />
                </button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-white rounded-3xl p-12 md:p-16 card-shadow"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                Need Help with Our Services?
              </h3>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our dedicated support team is available to assist you with any questions
                or issues you may have while using our digital services.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex items-center space-x-4">
                  <Clock size={24} className="text-green-600" />
                  <span className="text-lg text-gray-700">Mon-Fri: 9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MessageSquare size={24} className="text-green-600" />
                  <span className="text-lg text-gray-700">24/7 Online Support</span>
                </div>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <button className="primary-gradient text-white px-10 py-5 rounded-xl font-semibold text-lg hover:transform hover:scale-105 transition-all duration-200 card-shadow">
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
