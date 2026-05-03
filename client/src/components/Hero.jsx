import { motion } from 'framer-motion';
import { Search, ArrowRight, Star, Clock, Truck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const stats = [
    { icon: '🍽️', value: '500+', label: 'Restaurants' },
    { icon: '⚡', value: '30min', label: 'Avg Delivery' },
    { icon: '⭐', value: '4.8', label: 'Avg Rating' },
    { icon: '🎉', value: '1M+', label: 'Happy Users' },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 hero-gradient dark:hero-gradient hero-gradient-light" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-dark-500" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="page-container relative z-10 py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card dark:glass mb-8 text-sm font-medium">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-gray-600 dark:text-gray-300">AI-Powered Recommendations • Live Tracking</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-8xl font-display font-black leading-[0.95] tracking-tight mb-6">
            <span className="text-gray-900 dark:text-white">Crave it.</span>
            <br />
            <span className="gradient-text">Get it.</span>
            <br />
            <span className="text-gray-900 dark:text-white">Love it.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 text-balance">
            Discover extraordinary flavors from 500+ restaurants. AI-curated recommendations, real-time tracking, and a dining experience like no other.
          </motion.p>

          {/* Search Bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="max-w-xl mx-auto mb-16">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-accent-purple to-accent-cyan rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative flex items-center glass-card dark:glass rounded-2xl overflow-hidden">
                <Search className="ml-4 text-gray-400" size={20} />
                <input
                  type="text" value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for food, restaurants, cuisines..."
                  className="flex-1 px-4 py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none text-base"
                  id="hero-search"
                />
                <button className="m-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold hover:shadow-glow transition-all duration-300 flex items-center gap-2">
                  Search <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((stat, i) => (
              <motion.div key={i} whileHover={{ scale: 1.05, y: -2 }}
                className="glass-card dark:glass rounded-2xl p-4 text-center cursor-default">
                <span className="text-2xl mb-1 block">{stat.icon}</span>
                <div className="text-2xl font-display font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white dark:from-dark-500 to-transparent" />
    </section>
  );
}
