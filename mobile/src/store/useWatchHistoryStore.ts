import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface WatchEntry {
  episodeId: string;
  animeId: string;
  episodeNumber: number;
  progress: number; // seconds watched
  duration: number; // total duration in seconds
  lastWatched: number; // timestamp
}

interface WatchHistoryState {
  history: WatchEntry[];
  updateProgress: (episodeId: string, seconds: number, data?: Partial<WatchEntry>) => void;
  getProgress: (episodeId: string) => number;
  getEntry: (episodeId: string) => WatchEntry | undefined;
  removeEntry: (episodeId: string) => void;
  clearHistory: () => void;
  getAnimeHistory: (animeId: string) => WatchEntry[];
}

export const useWatchHistoryStore = create<WatchHistoryState>()(
  persist(
    (set, get) => ({
      history: [],

      updateProgress: (episodeId: string, seconds: number, data?: Partial<WatchEntry>) =>
        set((state) => {
          const existingIndex = state.history.findIndex((e) => e.episodeId === episodeId);

          if (existingIndex >= 0) {
            const updated = [...state.history];
            updated[existingIndex] = {
              ...updated[existingIndex],
              progress: seconds,
              lastWatched: Date.now(),
              ...data,
            };
            return { history: updated };
          }

          // Create new entry if it doesn't exist
          if (data && data.animeId !== undefined) {
            const newEntry: WatchEntry = {
              episodeId,
              animeId: data.animeId,
              episodeNumber: data.episodeNumber ?? 0,
              progress: seconds,
              duration: data.duration ?? 0,
              lastWatched: Date.now(),
            };
            return {
              history: [...state.history, newEntry],
            };
          }

          return state;
        }),

      getProgress: (episodeId: string) => {
        const entry = get().history.find((e) => e.episodeId === episodeId);
        return entry?.progress ?? 0;
      },

      getEntry: (episodeId: string) => {
        return get().history.find((e) => e.episodeId === episodeId);
      },

      removeEntry: (episodeId: string) =>
        set((state) => ({
          history: state.history.filter((e) => e.episodeId !== episodeId),
        })),

      clearHistory: () => set({ history: [] }),

      getAnimeHistory: (animeId: string) => {
        return get().history.filter((e) => e.animeId === animeId);
      },
    }),
    {
      name: 'retrostream-watch-history',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
