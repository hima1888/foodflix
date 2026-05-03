/**
 * Real-time order tracking via Socket.io
 * Simulates delivery partner movement from restaurant to user.
 */
export function setupTrackingSocket(io) {
  io.on('connection', (socket) => {
    console.log('📡 Client connected:', socket.id);

    socket.on('track_order', ({ orderId }) => {
      console.log(`🔍 Tracking order: ${orderId}`);

      // Simulate delivery partner movement
      const restaurantLat = 12.9766;
      const restaurantLng = 77.5993;
      const userLat = 12.9616;
      const userLng = 77.5846;
      let progress = 0;

      const interval = setInterval(() => {
        progress += 0.02;
        if (progress >= 1) {
          clearInterval(interval);
          progress = 1;
          socket.emit('delivery_update', { orderId, lat: userLat, lng: userLng, progress: 1, status: 'delivered' });
          return;
        }

        // Add some randomness to simulate real movement
        const jitter = () => (Math.random() - 0.5) * 0.0005;
        const lat = restaurantLat + (userLat - restaurantLat) * progress + jitter();
        const lng = restaurantLng + (userLng - restaurantLng) * progress + jitter();

        let status = 'on_the_way';
        if (progress < 0.1) status = 'picked_up';
        else if (progress > 0.85) status = 'nearby';

        socket.emit('delivery_update', { orderId, lat, lng, progress, status });
      }, 2000);

      socket.on('disconnect', () => {
        clearInterval(interval);
        console.log('📡 Client disconnected:', socket.id);
      });

      socket.on('stop_tracking', () => {
        clearInterval(interval);
      });
    });
  });
}
