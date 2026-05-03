import { io } from 'socket.io-client';

let socket = null;

export const connectSocket = () => {
  if (!socket) {
    try {
      socket = io('http://localhost:5000', { autoConnect: false, reconnectionAttempts: 3, timeout: 5000 });
      socket.connect();
    } catch {
      console.log('Socket server not available, using mock tracking');
    }
  }
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) { socket.disconnect(); socket = null; }
};

// Mock tracking simulation for when server is not running
export const simulateTracking = (orderId, onUpdate) => {
  const restaurantLat = 12.9766, restaurantLng = 77.5993;
  const userLat = 12.9616, userLng = 77.5846;
  let progress = 0;
  const interval = setInterval(() => {
    progress += 0.02;
    if (progress >= 1) { clearInterval(interval); progress = 1; }
    const lat = restaurantLat + (userLat - restaurantLat) * progress;
    const lng = restaurantLng + (userLng - restaurantLng) * progress;
    onUpdate({ orderId, lat, lng, progress });
  }, 2000);
  return () => clearInterval(interval);
};
