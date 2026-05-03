import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,

  initAuth: () => {
    const token = localStorage.getItem('foodflix-token');
    const user = JSON.parse(localStorage.getItem('foodflix-user') || 'null');
    if (token && user) {
      set({ user, token, isAuthenticated: true });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      // Try backend first, fall back to mock
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        if (res.ok) {
          const data = await res.json();
          localStorage.setItem('foodflix-token', data.token);
          localStorage.setItem('foodflix-user', JSON.stringify(data.user));
          set({ user: data.user, token: data.token, isAuthenticated: true, isLoading: false });
          return { success: true };
        }
      } catch {
        // Backend not available, use mock
      }

      // Mock login
      if (email && password.length >= 6) {
        const mockUser = {
          id: 'user_001',
          name: email.split('@')[0],
          email,
          role: email.includes('admin') ? 'admin' : 'user',
          avatar: null,
          preferences: ['Pizza', 'Indian', 'Burgers'],
          favorites: [],
          addresses: [
            { id: 'addr1', label: 'Home', address: '123 Main St, Downtown, City 10001' },
            { id: 'addr2', label: 'Office', address: '456 Business Ave, Midtown, City 10002' },
          ],
        };
        const mockToken = 'mock_jwt_token_' + Date.now();
        localStorage.setItem('foodflix-token', mockToken);
        localStorage.setItem('foodflix-user', JSON.stringify(mockUser));
        set({ user: mockUser, token: mockToken, isAuthenticated: true, isLoading: false });
        return { success: true };
      }
      set({ isLoading: false });
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.message };
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true });
    try {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });
        if (res.ok) {
          const data = await res.json();
          localStorage.setItem('foodflix-token', data.token);
          localStorage.setItem('foodflix-user', JSON.stringify(data.user));
          set({ user: data.user, token: data.token, isAuthenticated: true, isLoading: false });
          return { success: true };
        }
      } catch {
        // Backend not available, use mock
      }

      const mockUser = {
        id: 'user_' + Date.now(),
        name,
        email,
        role: 'user',
        avatar: null,
        preferences: [],
        favorites: [],
        addresses: [],
      };
      const mockToken = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('foodflix-token', mockToken);
      localStorage.setItem('foodflix-user', JSON.stringify(mockUser));
      set({ user: mockUser, token: mockToken, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (error) {
      set({ isLoading: false });
      return { success: false, error: error.message };
    }
  },

  logout: () => {
    localStorage.removeItem('foodflix-token');
    localStorage.removeItem('foodflix-user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateUser: (updates) => {
    set((state) => {
      const updated = { ...state.user, ...updates };
      localStorage.setItem('foodflix-user', JSON.stringify(updated));
      return { user: updated };
    });
  },

  toggleFavorite: (foodId) => {
    const { user } = get();
    if (!user) return;
    const favorites = user.favorites || [];
    const updated = favorites.includes(foodId)
      ? favorites.filter((id) => id !== foodId)
      : [...favorites, foodId];
    get().updateUser({ favorites: updated });
  },
}));

export default useAuthStore;
