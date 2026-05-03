import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import RestaurantDetail from './pages/RestaurantDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import OrderTracking from './pages/OrderTracking';
import AdminPanel from './pages/AdminPanel';
import useThemeStore from './store/useThemeStore';

function App() {
  const location = useLocation();
  const { isDark, initTheme } = useThemeStore();

  useEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="min-h-screen bg-white dark:bg-dark-500 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      <Navbar />
      <CartDrawer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDark ? '#1a1a2e' : '#ffffff',
            color: isDark ? '#f8fafc' : '#1a1a2e',
            border: `1px solid ${isDark ? 'rgba(255,107,53,0.2)' : 'rgba(0,0,0,0.1)'}`,
            borderRadius: '16px',
            padding: '16px',
            fontSize: '14px',
            backdropFilter: 'blur(10px)',
          },
        }}
      />
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/track/:orderId" element={<OrderTracking />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
