'use client';

import { motion } from 'framer-motion';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ExternalLink,
  ChevronUp
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Members', href: '#members' },
    { name: 'Announcements', href: '#announcements' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Birth Certificate', href: '#' },
    { name: 'Death Certificate', href: '#' },
    { name: 'Property Tax', href: '#' },
    { name: 'Water Supply', href: '#' },
    { name: 'Grievance Portal', href: '#' },
    { name: 'Public Notices', href: '#' }
  ];

  const importantLinks = [
    { name: 'PM Jan Dhan Yojana', href: '#', external: true },
    { name: 'MGNREGA', href: '#', external: true },
    { name: 'Ayushman Bharat', href: '#', external: true },
    { name: 'Digital India', href: '#', external: true },
    { name: 'My Gov Portal', href: '#', external: true },
    { name: 'Right to Information', href: '#', external: true }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Youtube, href: '#', name: 'YouTube' }
  ];

  return (
    <>
      <footer id="contact" className="bg-gray-900 text-white">
        {/* Main Footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Organization Info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-linear-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">ख</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold">Khanepuri Grampanchayat</h3>
                  <p className="text-gray-400 text-sm">खानेपुरी ग्रामपंचायत</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Committed to transparent governance, sustainable development, and 
                empowering our rural community through digital innovation and 
                citizen-centric services.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                      aria-label={social.name}
                    >
                      <IconComponent size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-green-400 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold">Digital Services</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <a
                      href={service.href}
                      className="text-gray-300 hover:text-green-400 transition-colors duration-200"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
              <h3 className="text-lg font-semibold pt-4">Government Links</h3>
              <ul className="space-y-3">
                {importantLinks.slice(0, 3).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-300 hover:text-green-400 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <span>{link.name}</span>
                      {link.external && <ExternalLink size={14} />}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h3 className="text-lg font-semibold">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin size={20} className="text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">
                      Panchayat Bhavan, Khanepuri Village,<br />
                      Taluka XYZ, District ABC - 123456<br />
                      Maharashtra, India
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-green-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">+91 94XX-XXX-000</p>
                    <p className="text-gray-400 text-sm">Main Office</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone size={20} className="text-red-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">+91 94XX-XXX-911</p>
                    <p className="text-gray-400 text-sm">Emergency (24/7)</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={20} className="text-green-400 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">info@khanepurigp.gov.in</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock size={20} className="text-green-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">
                      Mon - Fri: 9:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 1:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-gray-800"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h3 className="text-2xl font-bold text-center mb-8">Find Us</h3>
            <div className="bg-gray-800 rounded-2xl overflow-hidden h-80 flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin size={48} className="text-green-400 mx-auto" />
                <h4 className="text-xl font-semibold">Interactive Map</h4>
                <p className="text-gray-400 max-w-md">
                  Click here to view our location on Google Maps and get directions
                  to the Panchayat office.
                </p>
                <button className="primary-gradient text-white px-6 py-3 rounded-lg font-semibold hover:transform hover:scale-105 transition-all duration-200">
                  Open in Maps
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm text-center md:text-left">
                <p>&copy; 2024 Khanepuri Grampanchayat. All rights reserved.</p>
                <p>Designed for digital governance and transparency.</p>
              </div>
              <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-sm">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                  RTI
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors duration-200">
                  Accessibility
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 primary-gradient rounded-full flex items-center justify-center text-white card-shadow hover:transform hover:scale-110 transition-all duration-200 z-40"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </motion.button>
      )}
    </>
  );
}
