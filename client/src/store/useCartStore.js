import { create } from 'zustand';
import toast from 'react-hot-toast';

const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

  addItem: (food) => {
    const { items } = get();
    const existingIndex = items.findIndex((item) => item.id === food.id);

    if (existingIndex >= 0) {
      const updated = [...items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + 1,
      };
      set({ items: updated });
      toast.success(`Added another ${food.name}`, { icon: '🛒' });
    } else {
      set({ items: [...items, { ...food, quantity: 1 }] });
      toast.success(`${food.name} added to cart!`, { icon: '🎉' });
    }

    // Track for recommendations
    const clicks = JSON.parse(localStorage.getItem('foodflix-clicks') || '[]');
    clicks.push({ foodId: food.id, category: food.category, timestamp: Date.now() });
    localStorage.setItem('foodflix-clicks', JSON.stringify(clicks.slice(-50)));
  },

  removeItem: (foodId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== foodId),
    }));
    toast('Item removed', { icon: '🗑️' });
  },

  updateQuantity: (foodId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(foodId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.id === foodId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => {
    set({ items: [] });
    toast('Cart cleared', { icon: '🧹' });
  },

  getTotal: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getItemCount: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));

export default useCartStore;
