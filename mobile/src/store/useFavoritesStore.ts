import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Anime {
  id: string;
  title: string;
  poster?: string;
  rating?: number;
  episodes?: number;
  synopsis?: string;
  genres?: string[];
  status?: string;
  airingDate?: string;
}

interface FavoritesState {
  favorites: Anime[];
  addFavorite: (anime: Anime) => void;
  removeFavorite: (animeId: string) => void;
  isFavorite: (animeId: string) => boolean;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      addFavorite: (anime: Anime) =>
        set((state) => {
          // Avoid duplicates
          if (state.favorites.some((fav) => fav.id === anime.id)) {
            return state;
          }
          return { favorites: [...state.favorites, anime] };
        }),

      removeFavorite: (animeId: string) =>
        set((state) => ({
          favorites: state.favorites.filter((fav) => fav.id !== animeId),
        })),

      isFavorite: (animeId: string) => {
        const state = get();
        return state.favorites.some((fav) => fav.id === animeId);
      },

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'retrostream-favorites',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
