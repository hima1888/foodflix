import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import FoodCard from './FoodCard';

export default function CategoryRow({ title, subtitle, foods, icon }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
    }
  };

  if (!foods || foods.length === 0) return null;

  return (
    <section className="netflix-row py-6">
      <div className="page-container">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-3">
              {icon && <span className="text-2xl">{icon}</span>}
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">{title}</h2>
            </div>
            {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 ml-10">{subtitle}</p>}
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)}
              className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scroll(1)}
              className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10 transition-all duration-300">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Row */}
        <div ref={scrollRef} className="scroll-content">
          {foods.map((food, i) => (
            <FoodCard key={food.id} food={food} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
