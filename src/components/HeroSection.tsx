'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="pt-24 bg-gradient-to-br from-green-50 to-green-100 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-green-900 leading-tight"
              >
                खानेपुरी
                <span className="block text-gradient">ग्रामपंचायत</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-2xl md:text-3xl lg:text-4xl text-gray-700 font-medium leading-relaxed"
              >
                Empowering Rural India Through Digital Governance
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl"
              >
                Building a transparent, efficient, and citizen-centric governance system
                for our village community. Your trusted partner in rural development.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <button className="primary-gradient text-white px-10 py-5 rounded-xl font-semibold text-lg flex items-center justify-center space-x-3 hover:transform hover:scale-105 transition-all duration-200 card-shadow">
                <span>Explore Services</span>
                <ArrowRight size={22} />
              </button>
              <button className="border-2 border-green-800 text-green-800 px-10 py-5 rounded-xl font-semibold text-lg hover:bg-green-800 hover:text-white transition-all duration-200">
                View Announcements
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-col sm:flex-row gap-8 pt-8 border-t border-green-200"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Phone size={18} className="text-green-800" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Emergency Contact</p>
                  <p className="font-semibold text-green-800">+91 94XX-XXX-XXX</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Mail size={18} className="text-green-800" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Official Email</p>
                  <p className="font-semibold text-green-800">info@khanepurigp.gov.in</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative">
              <div className="w-full h-96 md:h-[500px] bg-gradient-to-br from-green-200 to-green-300 rounded-3xl overflow-hidden card-shadow">
                <div className="w-full h-full bg-gradient-to-br from-green-800/10 to-green-600/10 flex items-center justify-center">
                  <div className="text-center space-y-6">
                    <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto card-shadow">
                      <span className="text-5xl font-bold text-green-800">ख</span>
                    </div>
                    <h3 className="text-3xl font-bold text-green-900">Village Emblem</h3>
                    <p className="text-green-800 font-medium text-lg">Unity • Progress • Transparency</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-orange-400 rounded-full opacity-10"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-green-600 rounded-full opacity-10"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
