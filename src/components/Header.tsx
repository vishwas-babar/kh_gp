'use client';

import { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');

  const navigation = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Members', href: '#members' },
    { name: 'Announcements', href: '#announcements' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center py-5">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-800 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">ख</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-green-800">
                {language === 'en' ? 'Khanepuri Grampanchayat' : 'खानेपुरी ग्रामपंचायत'}
              </h1>
              <p className="text-gray-600">
                {language === 'en' ? 'Digital Village Portal' : 'डिजिटल गाव पोर्टल'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-green-800 transition-colors duration-200 font-medium text-lg"
              >
                {item.name}
              </a>
            ))}
            <button
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="flex items-center space-x-2 text-gray-700 hover:text-green-800 transition-colors duration-200 px-4 py-2 rounded-lg border border-gray-300 hover:border-green-300"
            >
              <Globe size={20} />
              <span className="font-medium">
                {language === 'en' ? 'मराठी' : 'English'}
              </span>
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-green-800 transition-colors duration-200 p-2"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-6"
          >
            <nav className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-green-800 transition-colors duration-200 font-medium py-3 text-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <button
                onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
                className="flex items-center space-x-2 text-gray-700 hover:text-green-800 transition-colors duration-200 py-3"
              >
                <Globe size={20} />
                <span className="font-medium">
                  {language === 'en' ? 'मराठी' : 'English'}
                </span>
              </button>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}
