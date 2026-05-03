import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CreditCard, Check, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AnimatedPage from '../components/AnimatedPage';
import useCartStore from '../store/useCartStore';
import useOrderStore from '../store/useOrderStore';
import useAuthStore from '../store/useAuthStore';
import toast from 'react-hot-toast';

const steps = ['Delivery', 'Payment', 'Confirm'];

export default function Checkout() {
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const { items, getTotal, clearCart } = useCartStore();
  const { createOrder } = useOrderStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const total = getTotal();
  const deliveryFee = 2.99;

  if (items.length === 0) {
    return (
      <AnimatedPage>
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">Cart is empty</h2>
            <button onClick={() => navigate('/')} className="btn-primary mt-4">Browse Menu</button>
          </div>
        </div>
      </AnimatedPage>
    );
  }

  const handlePlaceOrder = () => {
    const order = createOrder({
      items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
      total: total + deliveryFee,
      address: address || user?.addresses?.[0]?.address || '123 Main St',
      paymentMethod: 'card',
      userId: user?.id,
    });
    clearCart();
    toast.success('Order placed successfully! 🎉');
    navigate(`/track/${order.id}`);
  };

  return (
    <AnimatedPage>
      <div className="min-h-screen pt-28 pb-16">
        <div className="page-container max-w-3xl">
          {/* Steps */}
          <div className="flex items-center justify-center gap-2 mb-10">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                  i <= step ? 'bg-primary-500 text-white shadow-glow' : 'bg-gray-100 dark:bg-white/5 text-gray-400'
                }`}>{i < step ? <Check size={18} /> : i + 1}</div>
                <span className={`text-sm font-medium hidden sm:block ${i <= step ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>{s}</span>
                {i < steps.length - 1 && <div className={`w-12 h-0.5 mx-1 ${i < step ? 'bg-primary-500' : 'bg-gray-200 dark:bg-white/10'}`} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                className="glass-card dark:glass rounded-2xl p-6 sm:p-8">
                {step === 0 && (
                  <div>
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                      <MapPin className="text-primary-500" size={22} /> Delivery Address
                    </h2>
                    {user?.addresses?.map((a) => (
                      <button key={a.id} onClick={() => setAddress(a.address)}
                        className={`w-full text-left p-4 rounded-xl mb-3 border transition-all ${
                          address === a.address ? 'border-primary-500 bg-primary-500/5' : 'border-gray-200 dark:border-white/10 hover:border-primary-500/30'
                        }`}>
                        <span className="text-xs font-bold text-primary-500 uppercase">{a.label}</span>
                        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{a.address}</p>
                      </button>
                    ))}
                    <textarea value={address} onChange={(e) => setAddress(e.target.value)} rows={3}
                      placeholder="Enter delivery address..." className="input-field mt-3" id="checkout-address" />
                  </div>
                )}

                {step === 1 && (
                  <div>
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                      <CreditCard className="text-primary-500" size={22} /> Payment Details
                    </h2>

                    {/* 3D Credit Card */}
                    <div className="flex justify-center mb-8 perspective-1000">
                      <motion.div
                        className="relative w-80 h-48 rounded-2xl transform-style-3d transition-all duration-700 shadow-2xl"
                        animate={{ rotateY: document.activeElement?.id === 'cvv' ? 180 : 0 }}
                      >
                        {/* Front */}
                        <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-800 to-gray-900 text-white overflow-hidden flex flex-col justify-between">
                          <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                          <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-primary-500/20 rounded-full blur-2xl" />
                          <div className="relative z-10 flex justify-between items-start">
                            <div className="text-xl font-black italic">FoodFlix Pay</div>
                            <svg className="w-10 h-10 opacity-70" viewBox="0 0 48 48"><path fill="#ff9800" d="M32 10A14 14 0 1 0 32 38A14 14 0 1 0 32 10Z"/><path fill="#d50000" d="M16 10A14 14 0 1 0 16 38A14 14 0 1 0 16 10Z"/><path fill="#ff3d00" d="M18,24c0,4.755,2.376,8.95,6,11.48c3.624-2.53,6-6.725,6-11.48s-2.376-8.95-6-11.48 C20.376,15.05,18,19.245,18,24z"/></svg>
                          </div>
                          <div className="relative z-10 font-mono text-xl tracking-[0.2em] mt-4 opacity-90 shadow-sm">
                            {cardNumber.padEnd(16, '•').replace(/(.{4})/g, '$1 ').trim()}
                          </div>
                          <div className="relative z-10 flex justify-between mt-4">
                            <div className="flex flex-col">
                              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Cardholder Name</span>
                              <span className="font-medium tracking-wide truncate max-w-[150px]">{user?.name?.toUpperCase() || 'YOUR NAME'}</span>
                            </div>
                            <div className="flex flex-col items-end">
                              <span className="text-[10px] text-gray-400 uppercase tracking-widest">Expires</span>
                              <span className="font-medium tracking-wide">{expiry || 'MM/YY'}</span>
                            </div>
                          </div>
                        </div>
                        {/* Back */}
                        <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 text-white rotate-y-180 overflow-hidden">
                          <div className="w-full h-10 bg-black mt-6" />
                          <div className="px-6 mt-4">
                            <div className="w-full h-10 bg-white/20 rounded flex items-center justify-end px-4">
                              <span className="font-mono text-black bg-white px-2 py-1 rounded text-sm italic">{cvv || '•••'}</span>
                            </div>
                            <p className="text-[8px] text-gray-400 mt-4 leading-tight text-center">This card is issued by FoodFlix under a mock license. It cannot be used for actual purchases.</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Card Number</label>
                        <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                          placeholder="4242 4242 4242 4242" className="input-field tracking-widest font-mono" id="card-number" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Expiry</label>
                          <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value.replace(/[^0-9/]/g, '').slice(0, 5))} placeholder="MM/YY" className="input-field" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">CVV</label>
                          <input type="password" value={cvv} onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))} placeholder="•••" className="input-field" id="cvv" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                      <ShoppingBag className="text-primary-500" size={22} /> Order Summary
                    </h2>
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                          <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</p>
                            <p className="text-xs text-gray-500">x{item.quantity}</p>
                          </div>
                          <span className="text-sm font-bold text-gray-900 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                      <p className="text-xs text-gray-500 dark:text-gray-400"><strong>Deliver to:</strong> {address || 'Default address'}</p>
                    </div>
                  </div>
                )}

                {/* Nav Buttons */}
                <div className="flex gap-3 mt-8">
                  {step > 0 && (
                    <button onClick={() => setStep(step - 1)} className="btn-secondary flex items-center gap-2">
                      <ArrowLeft size={16} /> Back
                    </button>
                  )}
                  {step < 2 ? (
                    <button onClick={() => setStep(step + 1)} className="btn-primary flex-1 flex items-center justify-center gap-2">
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      onClick={handlePlaceOrder} className="btn-primary flex-1 flex items-center justify-center gap-2 !py-4" id="place-order">
                      Place Order 🎉
                    </motion.button>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-2">
              <div className="glass-card dark:glass rounded-2xl p-6 sticky top-28">
                <h3 className="font-display font-bold text-gray-900 dark:text-white mb-4">Order Total</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-500"><span>Subtotal ({items.length} items)</span><span>${total.toFixed(2)}</span></div>
                  <div className="flex justify-between text-gray-500"><span>Delivery Fee</span><span>${deliveryFee.toFixed(2)}</span></div>
                  <div className="flex justify-between text-gray-500"><span>Platform Fee</span><span>$0.00</span></div>
                  <div className="border-t border-gray-200 dark:border-white/10 pt-3 mt-3">
                    <div className="flex justify-between text-lg font-display font-bold text-gray-900 dark:text-white">
                      <span>Total</span><span className="gradient-text">${(total + deliveryFee).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                  <p className="text-xs text-green-600 dark:text-green-400 font-medium">🎁 Free delivery on orders above $30!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
