'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, MessageSquare, Star, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function FeedbackSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    subject: '',
    message: '',
    rating: 0
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'General Inquiry',
    'Service Complaint',
    'Suggestion',
    'Technical Issue',
    'Emergency',
    'Appreciation'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your feedback! We will respond within 24 hours.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: '',
        subject: '',
        message: '',
        rating: 0
      });
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const setRating = (rating: number) => {
    setFormData({ ...formData, rating });
  };

  return (
    <section id="feedback" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center heading-spacing"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 mb-8">
            Feedback & Complaints
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Your voice matters to us. Share your feedback, suggestions, or complaints
            to help us serve you better and improve our services.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Feedback Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-12 md:p-16 card-shadow"
            >
              <div className="flex items-center space-x-4 mb-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <MessageSquare size={28} className="text-green-600" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900">Submit Your Feedback</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className="block text-lg font-semibold text-gray-700 mb-3">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-lg font-semibold text-gray-700 mb-3">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="phone" className="block text-lg font-semibold text-gray-700 mb-3">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="category" className="block text-lg font-semibold text-gray-700 mb-3">
                      Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-lg font-semibold text-gray-700 mb-3">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg"
                    placeholder="Brief description of your feedback"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-lg font-semibold text-gray-700 mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none text-lg"
                    placeholder="Please provide detailed information about your feedback or complaint"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-700 mb-4">
                    Rate Our Service (Optional)
                  </label>
                  <div className="flex space-x-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`w-12 h-12 transition-colors duration-200 ${
                          star <= formData.rating
                            ? 'text-yellow-400'
                            : 'text-gray-300 hover:text-yellow-300'
                        }`}
                      >
                        <Star size={32} fill={star <= formData.rating ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full primary-gradient text-white py-5 px-10 rounded-xl font-semibold text-lg flex items-center justify-center space-x-3 hover:transform hover:scale-105 transition-all duration-200 card-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send size={24} />
                      <span>Submit Feedback</span>
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

          {/* Contact Information & Quick Actions */}
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 card-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <MapPin size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Office Address</p>
                    <p className="text-gray-600">
                      Panchayat Bhavan, Khanepuri Village,<br />
                      Taluka XYZ, District ABC - 123456
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Phone</p>
                    <p className="text-gray-600">+91 94XX-XXX-000</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Mail size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Email</p>
                    <p className="text-gray-600">grievance@khanepurigp.gov.in</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mt-1">
                    <Clock size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">Office Hours</p>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday: 9:00 AM - 1:00 PM<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-linear-to-r from-green-800 to-green-600 rounded-3xl p-10 text-white"
            >
              <h3 className="text-2xl font-bold mb-6">Emergency Contact</h3>
              <p className="text-green-100 mb-6">
                For urgent matters requiring immediate attention, please call our emergency helpline.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone size={24} />
                  <span className="font-semibold text-xl">+91 94XX-XXX-911</span>
                </div>
                <p className="text-green-100">Available 24/7</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-10 card-shadow"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Track Your Complaint</h3>
              <p className="text-gray-600 mb-6">
                Use your complaint reference number to track the status of your submitted feedback.
              </p>
              <button className="w-full border-2 border-green-600 text-green-600 py-4 px-8 rounded-xl font-semibold text-lg hover:bg-green-600 hover:text-white transition-all duration-200">
                Track Status
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
