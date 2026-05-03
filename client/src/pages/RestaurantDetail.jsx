import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, MapPin, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import FoodCard from '../components/FoodCard';
import { restaurants, foods } from '../utils/mockData';

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const restaurant = restaurants.find((r) => r.id === id);
  const menu = foods.filter((f) => f.restaurantId === id);

  if (!restaurant) {
    return (
      <AnimatedPage>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Restaurant not found</h2>
            <button onClick={() => navigate('/')} className="btn-primary mt-4">Go Home</button>
          </div>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      {/* Cover Image */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img src={restaurant.coverImage} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-dark-500 via-black/30 to-transparent" />
        <button onClick={() => navigate(-1)}
          className="absolute top-24 left-6 p-3 rounded-xl glass text-white hover:bg-white/20 transition-all z-10">
          <ArrowLeft size={20} />
        </button>

        {/* Restaurant Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="page-container">
            <div className="flex flex-wrap items-end gap-4">
              <img src={restaurant.image} alt="" className="w-20 h-20 rounded-2xl object-cover border-4 border-white dark:border-dark-500 shadow-xl" />
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-display font-black text-white mb-2 drop-shadow-lg">{restaurant.name}</h1>
                <p className="text-white/80 text-sm">{restaurant.cuisine}</p>
              </div>
              <div className="flex gap-3">
                {[
                  { icon: Star, value: restaurant.rating, label: `${restaurant.reviews} reviews`, color: 'text-amber-400' },
                  { icon: Clock, value: restaurant.deliveryTime, label: 'Delivery', color: 'text-blue-400' },
                ].map((stat, i) => (
                  <div key={i} className="glass rounded-xl px-4 py-3 text-center min-w-[80px]">
                    <stat.icon size={16} className={`${stat.color} mx-auto mb-1`} />
                    <div className="text-white font-bold text-sm">{stat.value}</div>
                    <div className="text-white/60 text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About */}
      <section className="py-8">
        <div className="page-container">
          <div className="glass-card dark:glass rounded-2xl p-6 mb-8">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{restaurant.description}</p>
            <div className="flex items-center gap-2 mt-4 text-sm text-gray-500 dark:text-gray-400">
              <MapPin size={14} /> {restaurant.address}
            </div>
          </div>

          {/* Menu */}
          <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Menu <span className="text-gray-400 font-normal text-lg">({menu.length} items)</span>
          </h2>

          {menu.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {menu.map((food, i) => (
                <FoodCard key={food.id} food={food} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🍽️</div>
              <p className="text-gray-500 dark:text-gray-400">Menu coming soon!</p>
            </div>
          )}
        </div>
      </section>
    </AnimatedPage>
  );
}
