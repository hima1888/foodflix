import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Phone, MessageCircle, Star, Check } from 'lucide-react';
import AnimatedPage from '../components/AnimatedPage';
import useOrderStore from '../store/useOrderStore';
import { simulateTracking } from '../utils/socket';

const statusSteps = [
  { key: 'confirmed', label: 'Order Confirmed', icon: '✅', desc: 'Restaurant received your order' },
  { key: 'preparing', label: 'Preparing', icon: '👨‍🍳', desc: 'Chef is cooking your food' },
  { key: 'ready', label: 'Ready', icon: '📦', desc: 'Food is packed and ready' },
  { key: 'picked_up', label: 'Picked Up', icon: '🛵', desc: 'Delivery partner on the way' },
  { key: 'on_the_way', label: 'On the Way', icon: '🚀', desc: 'Almost at your location' },
  { key: 'delivered', label: 'Delivered', icon: '🎉', desc: 'Enjoy your meal!' },
];

export default function OrderTracking() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { orders, initOrders } = useOrderStore();
  const [driverPos, setDriverPos] = useState(null);
  const mapRef = useRef(null);
  const [MapComponents, setMapComponents] = useState(null);

  useEffect(() => { initOrders(); }, [initOrders]);

  const order = orders.find((o) => o.id === orderId);

  // Load Leaflet dynamically
  useEffect(() => {
    import('react-leaflet').then((mod) => {
      setMapComponents({
        MapContainer: mod.MapContainer,
        TileLayer: mod.TileLayer,
        Marker: mod.Marker,
        Polyline: mod.Polyline,
        Popup: mod.Popup,
      });
    });
  }, []);

  // Simulate tracking
  useEffect(() => {
    if (!order || order.status === 'delivered') return;
    const cleanup = simulateTracking(orderId, (data) => {
      setDriverPos([data.lat, data.lng]);
    });
    return cleanup;
  }, [order, orderId]);

  if (!order) {
    return (
      <AnimatedPage>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Order not found</h2>
            <button onClick={() => navigate('/dashboard')} className="btn-primary mt-4">View Orders</button>
          </div>
        </div>
      </AnimatedPage>
    );
  }

  const currentStepIndex = statusSteps.findIndex((s) => s.key === order.status);
  const restaurantPos = [12.9766, 77.5993];
  const userPos = [12.9616, 77.5846];
  const center = driverPos || [12.9691, 77.5920];

  return (
    <AnimatedPage>
      <div className="min-h-screen pt-24 pb-16">
        <div className="page-container">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button onClick={() => navigate('/dashboard')} className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-display font-bold text-gray-900 dark:text-white">Track Order</h1>
              <span className="text-xs font-mono text-gray-500">{order.id}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map */}
            <div className="lg:col-span-2">
              <div className="glass-card dark:glass rounded-2xl overflow-hidden h-[400px] lg:h-[500px]">
                {MapComponents ? (
                  <MapComponents.MapContainer center={center} zoom={14} className="h-full w-full" ref={mapRef}>
                    <MapComponents.TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; OpenStreetMap'
                    />
                    <MapComponents.Marker position={restaurantPos}>
                      <MapComponents.Popup>🏪 Restaurant</MapComponents.Popup>
                    </MapComponents.Marker>
                    <MapComponents.Marker position={userPos}>
                      <MapComponents.Popup>📍 Your Location</MapComponents.Popup>
                    </MapComponents.Marker>
                    {driverPos && (
                      <MapComponents.Marker position={driverPos}>
                        <MapComponents.Popup>🛵 Delivery Partner</MapComponents.Popup>
                      </MapComponents.Marker>
                    )}
                    <MapComponents.Polyline
                      positions={[restaurantPos, ...(driverPos ? [driverPos] : []), userPos]}
                      color="#ff6b35" weight={3} dashArray="10 5"
                    />
                  </MapComponents.MapContainer>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
                  </div>
                )}
              </div>

              {/* Driver Card */}
              {order.deliveryPartner && order.status !== 'confirmed' && order.status !== 'preparing' && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="glass-card dark:glass rounded-2xl p-5 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-2xl">
                        {order.deliveryPartner.avatar}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{order.deliveryPartner.name}</h3>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Star size={12} className="fill-amber-400 text-amber-400" />
                          {order.deliveryPartner.rating} · Delivery Partner
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-3 rounded-xl bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-all">
                        <Phone size={18} />
                      </button>
                      <button className="p-3 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 transition-all">
                        <MessageCircle size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Status Timeline */}
            <div className="lg:col-span-1">
              <div className="glass-card dark:glass rounded-2xl p-6">
                <h2 className="text-lg font-display font-bold text-gray-900 dark:text-white mb-6">Order Status</h2>
                <div className="space-y-1">
                  {statusSteps.map((step, i) => {
                    const isCompleted = i <= currentStepIndex;
                    const isCurrent = i === currentStepIndex;
                    return (
                      <div key={step.key} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <motion.div animate={isCurrent ? { scale: [1, 1.2, 1] } : {}}
                            transition={{ repeat: isCurrent ? Infinity : 0, duration: 2 }}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                              isCompleted ? 'bg-primary-500/10' : 'bg-gray-100 dark:bg-white/5'
                            } ${isCurrent ? 'ring-2 ring-primary-500/30' : ''}`}>
                            {isCompleted ? step.icon : <span className="text-gray-300 dark:text-gray-600 text-sm">{i + 1}</span>}
                          </motion.div>
                          {i < statusSteps.length - 1 && (
                            <div className={`w-0.5 h-8 my-1 ${isCompleted ? 'bg-primary-500/30' : 'bg-gray-200 dark:bg-white/5'}`} />
                          )}
                        </div>
                        <div className="pt-2">
                          <h3 className={`text-sm font-semibold ${isCompleted ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
                            {step.label}
                          </h3>
                          <p className="text-xs text-gray-500">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Order Items */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/5">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Items</h3>
                  <div className="space-y-2">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex items-center gap-2 text-sm">
                        <img src={item.image} alt="" className="w-8 h-8 rounded-lg object-cover" />
                        <span className="flex-1 text-gray-600 dark:text-gray-300 truncate">{item.name}</span>
                        <span className="text-gray-500">x{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-gray-200 dark:border-white/5 flex justify-between text-sm font-bold text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span className="gradient-text">${order.total?.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
