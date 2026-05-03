import { motion } from 'framer-motion';
import { Star, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function RestaurantCard({ restaurant, index = 0 }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
    >
      <Link to={`/restaurant/${restaurant.id}`}
        className="group block rounded-2xl overflow-hidden bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:border-primary-500/30 transition-all duration-500 hover:shadow-xl dark:hover:shadow-primary-500/5"
      >
        <div className="relative h-48 overflow-hidden">
          {!imgLoaded && <div className="absolute inset-0 skeleton" />}
          <img src={restaurant.image} alt={restaurant.name}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImgLoaded(true)} loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-3 left-3 flex gap-2">
            {restaurant.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="px-2 py-1 rounded-lg bg-white/20 backdrop-blur-md text-white text-xs font-medium">{tag}</span>
            ))}
          </div>
          {restaurant.isOpen && (
            <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-green-500/90 text-white text-xs font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> Open
            </span>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-display font-bold text-lg text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">{restaurant.name}</h3>
            <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-bold">
              <Star size={12} className="fill-current" /> {restaurant.rating}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{restaurant.cuisine}</p>
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><Clock size={12} /> {restaurant.deliveryTime}</span>
              <span>${restaurant.deliveryFee} delivery</span>
            </div>
            <ArrowRight size={16} className="text-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
