import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ScanlineIntensity = 'off' | 'low' | 'high';
export type PhosphorColor = 'green' | 'amber' | 'white';
export type VideoQuality = '360p' | '480p' | '720p' | '1080p';
export type DefaultLanguage = 'sub' | 'dub';

interface SettingsState {
  // Streaming API
  aniwatchBaseUrl: string;

  // Display
  scanlineIntensity: ScanlineIntensity;
  phosphorColor: PhosphorColor;
  staticNoiseEnabled: boolean;

  // Playback
  defaultLanguage: DefaultLanguage;
  videoQuality: VideoQuality;

  // Supabase (Coming Soon)
  supabaseUrl: string;
  supabaseAnonKey: string;
  supabaseSyncEnabled: boolean;

  // Actions
  setAniwatchBaseUrl: (url: string) => void;
  setScanlineIntensity: (intensity: ScanlineIntensity) => void;
  setPhosphorColor: (color: PhosphorColor) => void;
  setStaticNoiseEnabled: (enabled: boolean) => void;
  setDefaultLanguage: (language: DefaultLanguage) => void;
  setVideoQuality: (quality: VideoQuality) => void;
  setSupabaseUrl: (url: string) => void;
  setSupabaseAnonKey: (key: string) => void;
  setSupabaseSyncEnabled: (enabled: boolean) => void;
  testConnection: () => Promise<boolean>;
  resetToDefaults: () => void;
}

const DEFAULT_ANIWATCH_URL = 'https://api.aniwatch.me';

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      // Initial state
      aniwatchBaseUrl: DEFAULT_ANIWATCH_URL,
      scanlineIntensity: 'high',
      phosphorColor: 'amber',
      staticNoiseEnabled: true,
      defaultLanguage: 'sub',
      videoQuality: '720p',
      supabaseUrl: '',
      supabaseAnonKey: '',
      supabaseSyncEnabled: false,

      // Actions
      setAniwatchBaseUrl: (url: string) => set({ aniwatchBaseUrl: url }),
      setScanlineIntensity: (intensity: ScanlineIntensity) =>
        set({ scanlineIntensity: intensity }),
      setPhosphorColor: (color: PhosphorColor) => set({ phosphorColor: color }),
      setStaticNoiseEnabled: (enabled: boolean) =>
        set({ staticNoiseEnabled: enabled }),
      setDefaultLanguage: (language: DefaultLanguage) =>
        set({ defaultLanguage: language }),
      setVideoQuality: (quality: VideoQuality) => set({ videoQuality: quality }),
      setSupabaseUrl: (url: string) => set({ supabaseUrl: url }),
      setSupabaseAnonKey: (key: string) => set({ supabaseAnonKey: key }),
      setSupabaseSyncEnabled: (enabled: boolean) =>
        set({ supabaseSyncEnabled: enabled }),

      // Test connection to Aniwatch API
      testConnection: async (): Promise<boolean> => {
        try {
          const baseUrl = get().aniwatchBaseUrl;
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 5000);

          try {
            const response = await fetch(`${baseUrl}/api/anime/search?q=naruto`, {
              signal: controller.signal,
            });
            clearTimeout(timeoutId);
            return response.ok;
          } finally {
            clearTimeout(timeoutId);
          }
        } catch (error) {
          console.error('Connection test failed:', error);
          return false;
        }
      },

      // Reset to defaults
      resetToDefaults: () =>
        set({
          aniwatchBaseUrl: DEFAULT_ANIWATCH_URL,
          scanlineIntensity: 'high',
          phosphorColor: 'amber',
          staticNoiseEnabled: true,
          defaultLanguage: 'sub',
          videoQuality: '720p',
          supabaseUrl: '',
          supabaseAnonKey: '',
          supabaseSyncEnabled: false,
        }),
    }),
    {
      name: 'retrostream-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
