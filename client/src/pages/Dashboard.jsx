import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, MapPin, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import useOrderStore from '../store/useOrderStore';
import useAuthStore from '../store/useAuthStore';

const statusColors = {
  confirmed: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  preparing: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  ready: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  picked_up: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
  on_the_way: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
  nearby: 'bg-green-500/10 text-green-500 border-green-500/20',
  delivered: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
};

export default function Dashboard() {
  const { orders, initOrders } = useOrderStore();
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => { initOrders(); }, [initOrders]);

  if (!isAuthenticated) {
    return (
      <AnimatedPage>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Please sign in</h2>
            <Link to="/login" className="btn-primary mt-4 inline-block">Sign In</Link>
          </div>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      <div className="min-h-screen pt-28 pb-16">
        <div className="page-container max-w-4xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-white text-2xl font-bold shadow-glow">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white">
                Hey, {user?.name} 👋
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {[
              { icon: Package, label: 'Total Orders', value: orders.length, color: 'from-primary-500 to-orange-400' },
              { icon: Clock, label: 'Active', value: orders.filter((o) => o.status !== 'delivered').length, color: 'from-accent-purple to-pink-500' },
              { icon: MapPin, label: 'Delivered', value: orders.filter((o) => o.status === 'delivered').length, color: 'from-emerald-500 to-green-400' },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass-card dark:glass rounded-2xl p-5 text-center">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                  <stat.icon size={18} className="text-white" />
                </div>
                <div className="text-2xl font-display font-bold text-gray-900 dark:text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Orders */}
          <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-6">Your Orders</h2>
          {orders.length === 0 ? (
            <div className="glass-card dark:glass rounded-2xl p-12 text-center">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-lg font-display font-bold text-gray-900 dark:text-white mb-2">No orders yet</h3>
              <p className="text-sm text-gray-500 mb-4">Start ordering to see your history here!</p>
              <Link to="/" className="btn-primary inline-block">Browse Menu</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, i) => (
                <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="glass-card dark:glass rounded-2xl p-5 hover:border-primary-500/20 transition-all cursor-pointer"
                  onClick={() => navigate(`/track/${order.id}`)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xs font-mono text-gray-500">{order.id}</span>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{order.items?.length} items · ${order.total?.toFixed(2)}</h3>
                    </div>
                    <span className={`status-badge border ${statusColors[order.status] || statusColors.confirmed}`}>
                      {order.status?.replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 overflow-hidden">
                    {order.items?.slice(0, 3).map((item) => (
                      <img key={item.id} src={item.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    ))}
                    {order.items?.length > 3 && (
                      <span className="text-xs text-gray-500">+{order.items.length - 3} more</span>
                    )}
                    <ArrowRight size={16} className="ml-auto text-primary-500" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
}
