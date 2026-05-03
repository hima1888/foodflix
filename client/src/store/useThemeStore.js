import { create } from 'zustand';

const useThemeStore = create((set) => ({
  isDark: true,

  initTheme: () => {
    const saved = localStorage.getItem('foodflix-theme');
    const isDark = saved ? saved === 'dark' : true;
    set({ isDark });
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  toggleTheme: () =>
    set((state) => {
      const newDark = !state.isDark;
      localStorage.setItem('foodflix-theme', newDark ? 'dark' : 'light');
      return { isDark: newDark };
    }),
}));

export default useThemeStore;
