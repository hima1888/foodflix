import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AnimatedPage from '../components/AnimatedPage';
import Hero from '../components/Hero';
import CategoryRow from '../components/CategoryRow';
import RestaurantCard from '../components/RestaurantCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { foods, categories, restaurants, getRecommendations } from '../utils/mockData';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const recommended = getRecommendations(foods);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filteredByCategory = (catId) => foods.filter((f) => f.category === catId);

  return (
    <AnimatedPage>
      <Hero />

      {/* Categories */}
      <section className="py-8">
        <div className="page-container">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white mb-6">
            What are you craving?
          </h2>
          <div className="scroll-container">
            {categories.map((cat, i) => (
              <motion.button key={cat.id}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }} whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
                className={`flex flex-col items-center gap-2 px-6 py-4 rounded-2xl border transition-all duration-300 min-w-[100px] ${
                  selectedCategory === cat.id
                    ? 'bg-primary-500/10 border-primary-500/30 shadow-glow'
                    : 'bg-white dark:bg-white/5 border-gray-100 dark:border-white/10 hover:border-primary-500/20'
                }`}
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Category Results */}
      {selectedCategory && (
        <CategoryRow
          title={categories.find((c) => c.id === selectedCategory)?.name}
          icon={categories.find((c) => c.id === selectedCategory)?.emoji}
          foods={filteredByCategory(selectedCategory)}
        />
      )}

      {/* AI Recommendations */}
      <section className="py-6">
        <div className="page-container mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-purple/20">
              <span className="text-xl">🤖</span>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">Recommended for You</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">AI-curated picks based on your taste</p>
            </div>
          </div>
        </div>
        {loading ? (
          <div className="page-container"><SkeletonLoader count={5} /></div>
        ) : (
          <CategoryRow title="" foods={recommended} />
        )}
      </section>

      {/* Popular Categories Rows */}
      {loading ? (
        <div className="page-container py-6"><SkeletonLoader count={4} /></div>
      ) : (
        <>
          <CategoryRow title="Best Pizzas" icon="🍕" subtitle="Wood-fired & artisan" foods={filteredByCategory('pizza')} />
          <CategoryRow title="Burger Zone" icon="🍔" subtitle="Smashed & stacked" foods={filteredByCategory('burgers')} />
          <CategoryRow title="Indian Flavors" icon="🍛" subtitle="Spiced to perfection" foods={filteredByCategory('indian')} />
          <CategoryRow title="Sushi & Japanese" icon="🍣" subtitle="Fresh from the ocean" foods={filteredByCategory('sushi')} />
          <CategoryRow title="Sweet Endings" icon="🍰" subtitle="Indulge your cravings" foods={filteredByCategory('desserts')} />
        </>
      )}

      {/* Restaurants */}
      <section className="py-12">
        <div className="page-container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">Top Restaurants</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Curated selections from the best in town</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restaurants.map((r, i) => (
              <RestaurantCard key={r.id} restaurant={r} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="page-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden p-12 sm:p-16 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-purple" />
            <div className="absolute inset-0 opacity-10"
              style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-5xl font-display font-black text-white mb-4">Ready to order?</h2>
              <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                Join millions of food lovers and discover your next favorite meal with AI-powered recommendations.
              </p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-2xl bg-white text-primary-600 font-bold text-lg hover:shadow-2xl transition-shadow duration-300">
                Get Started — It&apos;s Free
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </AnimatedPage>
  );
}
