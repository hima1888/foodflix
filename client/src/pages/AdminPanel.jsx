import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit3, Trash2, Package, ChevronDown, Search } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import { foods as mockFoods, categories } from '../utils/mockData';
import useOrderStore from '../store/useOrderStore';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminPanel() {
  const [tab, setTab] = useState('analytics');
  const [foodList, setFoodList] = useState(mockFoods);
  const [search, setSearch] = useState('');
  const { orders, initOrders, updateOrderStatus } = useOrderStore();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFood, setNewFood] = useState({ name: '', category: 'pizza', price: '', description: '', image: '' });

  useEffect(() => { initOrders(); }, [initOrders]);

  const filtered = foodList.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

  const handleAddFood = () => {
    if (!newFood.name || !newFood.price) return toast.error('Fill required fields');
    const food = { ...newFood, id: 'f_' + Date.now(), price: parseFloat(newFood.price), rating: 4.5, reviews: 0, prepTime: '20 min', tags: ['new'] };
    setFoodList([food, ...foodList]);
    setShowAddModal(false);
    setNewFood({ name: '', category: 'pizza', price: '', description: '', image: '' });
    toast.success('Food item added!');
  };

  const handleDeleteFood = (id) => {
    setFoodList(foodList.filter((f) => f.id !== id));
    toast.success('Item deleted');
  };

  const handleStatusUpdate = (orderId, status) => {
    updateOrderStatus(orderId, status);
    toast.success(`Order ${orderId} updated to ${status}`);
  };

  const tabs = [
    { key: 'analytics', label: 'Analytics', icon: '📊', count: 'Live' },
    { key: 'foods', label: 'Food Items', icon: '🍕', count: foodList.length },
    { key: 'orders', label: 'Orders', icon: '📦', count: orders.length },
  ];

  // Mock data for the chart
  const analyticsData = [
    { name: 'Mon', revenue: 4000, orders: 240 },
    { name: 'Tue', revenue: 3000, orders: 139 },
    { name: 'Wed', revenue: 2000, orders: 980 },
    { name: 'Thu', revenue: 2780, orders: 390 },
    { name: 'Fri', revenue: 1890, orders: 480 },
    { name: 'Sat', revenue: 2390, orders: 380 },
    { name: 'Sun', revenue: 3490, orders: 430 },
  ];

  return (
    <AnimatedPage>
      <div className="min-h-screen pt-28 pb-16">
        <div className="page-container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-white">Admin Panel</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage your food delivery platform</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            {tabs.map((t) => (
              <button key={t.key} onClick={() => setTab(t.key)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                  tab === t.key ? 'bg-primary-500 text-white shadow-glow' : 'bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10'
                }`}>
                <span>{t.icon}</span> {t.label}
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs">{t.count}</span>
              </button>
            ))}
          </div>

          {/* Analytics Dashboard */}
          {tab === 'analytics' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="glass-card dark:glass rounded-2xl p-6">
                  <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Revenue</h3>
                  <div className="text-3xl font-display font-bold gradient-text">$12,450</div>
                  <span className="text-green-500 text-xs mt-2 inline-block">↑ 14% vs last week</span>
                </div>
                <div className="glass-card dark:glass rounded-2xl p-6">
                  <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Orders</h3>
                  <div className="text-3xl font-display font-bold text-gray-900 dark:text-white">1,482</div>
                  <span className="text-green-500 text-xs mt-2 inline-block">↑ 8% vs last week</span>
                </div>
                <div className="glass-card dark:glass rounded-2xl p-6">
                  <h3 className="text-gray-500 text-sm font-semibold mb-2">Active Users</h3>
                  <div className="text-3xl font-display font-bold text-primary-500">8,291</div>
                  <span className="text-red-500 text-xs mt-2 inline-block">↓ 2% vs last week</span>
                </div>
              </div>

              <div className="glass-card dark:glass rounded-2xl p-6 h-96">
                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-6">Revenue & Orders Overview</h3>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analyticsData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ff6b35" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="name" stroke="#888888" />
                    <YAxis stroke="#888888" />
                    <Tooltip contentStyle={{ backgroundColor: '#1a1a2e', border: 'none', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="revenue" stroke="#ff6b35" fillOpacity={1} fill="url(#colorRevenue)" />
                    <Area type="monotone" dataKey="orders" stroke="#82ca9d" fillOpacity={1} fill="url(#colorOrders)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {/* Food Management */}
          {tab === 'foods' && (
            <div>
              <div className="flex gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search food items..." className="input-field pl-11" />
                </div>
                <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-2">
                  <Plus size={18} /> Add Item
                </button>
              </div>

              {/* Add Modal */}
              {showAddModal && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="glass-card dark:glass rounded-2xl p-6 mb-6">
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">Add New Food Item</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" value={newFood.name} onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                      placeholder="Food name *" className="input-field" />
                    <select value={newFood.category} onChange={(e) => setNewFood({ ...newFood, category: e.target.value })}
                      className="input-field">
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.emoji} {c.name}</option>)}
                    </select>
                    <input type="number" value={newFood.price} onChange={(e) => setNewFood({ ...newFood, price: e.target.value })}
                      placeholder="Price *" className="input-field" step="0.01" />
                    <input type="url" value={newFood.image} onChange={(e) => setNewFood({ ...newFood, image: e.target.value })}
                      placeholder="Image URL" className="input-field" />
                    <input type="text" value={newFood.description} onChange={(e) => setNewFood({ ...newFood, description: e.target.value })}
                      placeholder="Description" className="input-field sm:col-span-2" />
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button onClick={handleAddFood} className="btn-primary">Save Item</button>
                    <button onClick={() => setShowAddModal(false)} className="btn-secondary">Cancel</button>
                  </div>
                </motion.div>
              )}

              {/* Food Table */}
              <div className="glass-card dark:glass rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-white/5">
                        {['Item', 'Category', 'Price', 'Rating', 'Actions'].map((h) => (
                          <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((food) => (
                        <tr key={food.id} className="border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <img src={food.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                              <span className="font-medium text-sm text-gray-900 dark:text-white">{food.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-500 capitalize">{food.category}</td>
                          <td className="px-5 py-4 text-sm font-semibold text-gray-900 dark:text-white">${food.price?.toFixed(2)}</td>
                          <td className="px-5 py-4 text-sm text-gray-500">⭐ {food.rating}</td>
                          <td className="px-5 py-4">
                            <button onClick={() => handleDeleteFood(food.id)} className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-all">
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Order Management */}
          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="glass-card dark:glass rounded-2xl p-12 text-center">
                  <div className="text-5xl mb-4">📦</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">No orders yet</h3>
                </div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="glass-card dark:glass rounded-2xl p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <span className="text-xs font-mono text-gray-500">{order.id}</span>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{order.items?.length} items · ${order.total?.toFixed(2)}</h3>
                      </div>
                      <select value={order.status}
                        onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                        className="input-field !w-auto !py-2 text-sm">
                        {['confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered'].map((s) => (
                          <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex gap-2 overflow-hidden">
                      {order.items?.slice(0, 4).map((item) => (
                        <img key={item.id} src={item.image} alt="" className="w-8 h-8 rounded-lg object-cover" />
                      ))}
                      <span className="text-xs text-gray-500 self-center ml-2">
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </AnimatedPage>
  );
}
