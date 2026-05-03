import { motion } from 'framer-motion';
import { Star, Plus, Clock, Heart } from 'lucide-react';
import useCartStore from '../store/useCartStore';
import useAuthStore from '../store/useAuthStore';
import { useState } from 'react';

export default function FoodCard({ food, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const { user, isAuthenticated, toggleFavorite } = useAuthStore();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [added, setAdded] = useState(false);
  const isFav = user?.favorites?.includes(food.id);

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="food-card group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {!imgLoaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={food.image} alt={food.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Tags */}
        {food.tags?.[0] && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-primary-500/90 text-white text-xs font-bold uppercase tracking-wide backdrop-blur-sm">
            {food.tags[0]}
          </span>
        )}

        {/* Favorite */}
        {isAuthenticated && (
          <button onClick={(e) => { e.stopPropagation(); toggleFavorite(food.id); }}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40 transition-all duration-300">
            <Heart size={16} className={isFav ? 'fill-red-500 text-red-500' : 'text-white'} />
          </button>
        )}

        {/* Price Badge */}
        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-black/30 backdrop-blur-md text-white font-bold text-lg">
          ${food.price.toFixed(2)}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-1 truncate">{food.name}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-3 leading-relaxed">{food.description}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" /> {food.rating}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {food.prepTime}
            </span>
          </div>

          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.85 }}
            animate={added ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] } : {}}
            className={`p-2 rounded-xl transition-all duration-300 ${
              added
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-primary-500/10 text-primary-500 hover:bg-primary-500 hover:text-white hover:shadow-glow'
            }`}
            id={`add-to-cart-${food.id}`}
          >
            <Plus size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
