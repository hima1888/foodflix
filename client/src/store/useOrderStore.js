import { create } from 'zustand';

const useOrderStore = create((set, get) => ({
  orders: [],
  currentOrder: null,
  trackingStatus: null,

  initOrders: () => {
    const saved = JSON.parse(localStorage.getItem('foodflix-orders') || '[]');
    set({ orders: saved });
  },

  createOrder: (orderData) => {
    const order = {
      id: 'ORD-' + Date.now().toString(36).toUpperCase(),
      ...orderData,
      status: 'confirmed',
      timeline: [
        { status: 'confirmed', time: new Date().toISOString(), label: 'Order Confirmed' },
      ],
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 35 * 60000).toISOString(),
      deliveryPartner: {
        name: 'Rahul K.',
        phone: '+91 98765 43210',
        avatar: '🛵',
        rating: 4.8,
        location: { lat: 12.9716, lng: 77.5946 },
      },
      restaurant: {
        location: { lat: 12.9766, lng: 77.5993 },
      },
    };

    set((state) => {
      const orders = [order, ...state.orders];
      localStorage.setItem('foodflix-orders', JSON.stringify(orders));
      return { orders, currentOrder: order };
    });

    // Simulate status updates
    get().simulateDelivery(order.id);

    return order;
  },

  simulateDelivery: (orderId) => {
    const statuses = [
      { status: 'preparing', label: 'Restaurant is preparing your food', delay: 5000 },
      { status: 'ready', label: 'Food is ready for pickup', delay: 12000 },
      { status: 'picked_up', label: 'Delivery partner picked up your order', delay: 18000 },
      { status: 'on_the_way', label: 'On the way to you', delay: 22000 },
      { status: 'nearby', label: 'Delivery partner is nearby', delay: 35000 },
      { status: 'delivered', label: 'Order delivered! Enjoy!', delay: 45000 },
    ];

    statuses.forEach(({ status, label, delay }) => {
      setTimeout(() => {
        set((state) => {
          const orders = state.orders.map((o) => {
            if (o.id === orderId) {
              return {
                ...o,
                status,
                timeline: [
                  ...o.timeline,
                  { status, time: new Date().toISOString(), label },
                ],
              };
            }
            return o;
          });
          localStorage.setItem('foodflix-orders', JSON.stringify(orders));
          const currentOrder = state.currentOrder?.id === orderId
            ? orders.find((o) => o.id === orderId)
            : state.currentOrder;
          return { orders, currentOrder };
        });
      }, delay);
    });
  },

  setCurrentOrder: (order) => set({ currentOrder: order }),

  getOrderById: (id) => {
    return get().orders.find((o) => o.id === id);
  },

  updateOrderStatus: (orderId, status) => {
    set((state) => {
      const orders = state.orders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      );
      localStorage.setItem('foodflix-orders', JSON.stringify(orders));
      return { orders };
    });
  },
}));

export default useOrderStore;
