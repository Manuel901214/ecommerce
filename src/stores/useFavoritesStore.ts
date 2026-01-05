import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
  [key: string]: any;
}

interface FavoritesState {
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
  clearFavorites: () => void;
}

const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      toggleFavorite: (product) => {
        const favorites = get().favorites;
        const exists = favorites.find(item => item.id === product.id);
        
        if (exists) {
          set({ favorites: favorites.filter(item => item.id !== product.id) });
        } else {
          set({ favorites: [...favorites, product] });
        }
      },
      
      isFavorite: (productId) => {
        return get().favorites.some(item => item.id === productId);
      },
      
      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'kemik-favorites-storage',
    }
  )
);

export default useFavoritesStore;