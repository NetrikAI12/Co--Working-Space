import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Calendar, 
  MapPin, 
  Shield, 
  CreditCard, 
  Users,
  Star,
  Zap,
  Globe
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Smart Search',
    description: 'Find the perfect space with AI-powered recommendations based on your needs and preferences.',
    color: 'bg-blue-500'
  },
  {
    icon: Calendar,
    title: 'Instant Booking',
    description: 'Book spaces in seconds with real-time availability and instant confirmation.',
    color: 'bg-green-500'
  },
  {
    icon: MapPin,
    title: 'Global Network',
    description: 'Access premium office spaces in 1,000+ locations across major cities worldwide.',
    color: 'bg-purple-500'
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Enterprise-grade security with encrypted payments and flexible billing options.',
    color: 'bg-orange-500'
  },
  {
    icon: Users,
    title: 'Team Management',
    description: 'Manage team bookings, budgets, and preferences from a centralized dashboard.',
    color: 'bg-teal-500'
  },
  {
    icon: Star,
    title: 'Quality Assurance',
    description: 'All spaces are verified and rated by our community for guaranteed quality.',
    color: 'bg-pink-500'
  }
];

const stats = [
  { number: '99.9%', label: 'Uptime', description: 'Reliable service you can count on' },
  { number: '<30s', label: 'Booking Time', description: 'From search to confirmation' },
  { number: '24/7', label: 'Support', description: 'Always here when you need us' },
  { number: '100%', label: 'Satisfaction', description: 'Money-back guarantee' }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent">
              Work Anywhere
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            From hot desks to executive suites, we provide the perfect workspace solution 
            for individuals, teams, and enterprises.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex p-3 rounded-lg ${feature.color} mb-6`}>
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-2xl p-8 md:p-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Trusted by Professionals Worldwide
            </h3>
            <p className="text-gray-600">
              Join thousands of companies who trust SpaceBook for their workspace needs
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-600">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-12">
            How It Works
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Search & Filter</h4>
              <p className="text-gray-600">
                Use our smart search to find spaces that match your exact requirements
              </p>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-1/2"></div>
            </div>
            
            <div className="relative">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Book Instantly</h4>
              <p className="text-gray-600">
                Reserve your space with just a few clicks and get instant confirmation
              </p>
              {/* Connector Line */}
              <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-gray-200 transform translate-x-1/2"></div>
            </div>
            
            <div>
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Zap className="h-8 w-8 text-orange-600" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Work & Enjoy</h4>
              <p className="text-gray-600">
                Check in with your QR code and enjoy your perfectly matched workspace
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};