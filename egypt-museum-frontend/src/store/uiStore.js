import { create } from 'zustand';

const useUIStore = create((set) => ({
  mobileMenuOpen: false,
  aiChatOpen: false,
  bookmarks: JSON.parse(localStorage.getItem('egypt_bookmarks') || '[]'),
  likes: JSON.parse(localStorage.getItem('egypt_likes') || '[]'),

  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleAIChat: () => set((s) => ({ aiChatOpen: !s.aiChatOpen })),
  closeAIChat: () => set({ aiChatOpen: false }),

  toggleBookmark: (id) => set((s) => {
    const next = s.bookmarks.includes(id)
      ? s.bookmarks.filter((b) => b !== id)
      : [...s.bookmarks, id];
    localStorage.setItem('egypt_bookmarks', JSON.stringify(next));
    return { bookmarks: next };
  }),

  toggleLike: (id) => set((s) => {
    const next = s.likes.includes(id)
      ? s.likes.filter((l) => l !== id)
      : [...s.likes, id];
    localStorage.setItem('egypt_likes', JSON.stringify(next));
    return { likes: next };
  }),

  isBookmarked: (id) => {
    // read from store
    return false; // computed outside
  },
}));

export default useUIStore;
