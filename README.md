# RetroStream - Retro Tube TV Anime Streaming App

A stunning React Native Expo anime streaming app with an authentic 1980s/90s CRT television aesthetic. Watch anime on a vintage tube TV with phosphor glows, scanlines, physical knobs, and wood-grain paneling.

## 🎮 Features

- **Retro Tube TV Design**: Authentic 1980s/90s CRT bezel with thick frames, LED indicators, physical control knobs, scanline overlays, phosphor glow effects, and wood-grain textures
- **Browse Anime**: Trending, popular, and currently airing anime from AniList
- **Search**: Debounced search with instant results
- **Favorites**: Save and organize your favorite anime
- **Streaming**: Watch anime with HLS video player via Aniwatch API
- **Watch Progress**: Auto-track your position in each episode
- **Customizable**: Adjustable scanline intensity, phosphor colors, video quality, and language preferences
- **API Management**: Easy setup and testing of streaming API connection
- **Ready for Cloud Sync**: Built-in Supabase integration (ready to enable when you add credentials)

## 📁 Project Structure

```
RetroStream/
├── mobile/                    # React Native Expo app (port 8081)
│   ├── src/
│   │   ├── app/
│   │   │   ├── (tabs)/
│   │   │   │   ├── index.tsx           # Home - Channel Guide
│   │   │   │   ├── search.tsx          # Search - Tune In
│   │   │   │   ├── favorites.tsx       # Favorites - My Tapes
│   │   │   │   ├── settings.tsx        # Settings - Menu
│   │   │   │   └── _layout.tsx         # Tab navigation
│   │   │   ├── anime/[id].tsx          # Anime detail page
│   │   │   ├── watch/[id].tsx          # Video player screen
│   │   │   ├── settings.tsx            # Settings panel
│   │   │   ├── _layout.tsx             # Root layout
│   │   │   └── +html.tsx               # HTML config
│   │   ├── components/
│   │   │   ├── RetroText.tsx           # Monospace retro text wrapper
│   │   │   ├── TVFrame.tsx             # CRT bezel container
│   │   │   ├── ScanlineOverlay.tsx     # Scanline effect overlay
│   │   │   ├── StaticNoise.tsx         # Loading animation
│   │   │   ├── RetroButton.tsx         # Styled control buttons
│   │   │   ├── AnimeCard.tsx           # Anime thumbnail card
│   │   │   ├── ChannelKnob.tsx         # Rotary knob control
│   │   │   └── EpisodeList.tsx         # Episode selector
│   │   ├── services/
│   │   │   ├── anilist.ts              # AniList GraphQL queries
│   │   │   └── aniwatch.ts             # Aniwatch streaming API
│   │   ├── store/
│   │   │   ├── useSettingsStore.ts     # Settings & API config (Zustand)
│   │   │   ├── useFavoritesStore.ts    # Saved favorites (Zustand)
│   │   │   └── useWatchHistoryStore.ts # Watch progress (Zustand)
│   │   ├── lib/                        # Existing utilities
│   │   └── README.md                   # Detailed app documentation
│   └── package.json
├── backend/                   # Hono API server (port 3000) - optional for future use
│   ├── src/
│   ├── prisma/
│   └── package.json
└── README.md                  # This file
```

## 🎨 Design Theme

The entire app is styled as a vintage CRT television from the 1980s/90s:

### Color Palette
- **Deep Brown-Black**: `#1a0f00` (TV casing)
- **Amber**: `#c8860a` (text and accents)
- **Wood Brown**: `#4a2c00` (bezel/frame)
- **Phosphor Green**: `#00ff41` (accent/glow)
- **LED Red**: `#ff4500` (indicators/power)

### Visual Elements
- Rounded thick bezel screen frame with wood-grain texture
- Horizontal scanline overlay (configurable: off/low/high)
- Phosphor glow effects on text and highlights
- Physical-looking knobs and buttons with rotation gestures
- Monospace/pixel-style fonts for authentic retro feel
- Static noise animation for transitions and loading
- Vintage LED segment displays for status indicators

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and Bun 1.2+
- Expo CLI (automatic with `bun install`)
- iOS device/simulator or Android device/emulator (or browser for Expo Web)

### Installation

```bash
cd /home/user/workspace

# Install dependencies
bun install

# Backend dependencies
cd backend && bun install && cd ..

# Start the dev servers (automatic in Vibecode)
# Frontend: http://localhost:8081 (Expo)
# Backend: http://localhost:3000 (Hono)
```

### Initial Setup

1. **Open the app** in Vibecode
2. **Settings Tab** → Configure streaming API:
   - Enter your Aniwatch API base URL (e.g., `https://your-app.onrender.com`)
   - Click "Test Connection" (LED indicator shows success/failure)
   - Settings auto-save to local storage
3. **Home Tab** → Browse anime from AniList
4. **Search Tab** → Find anime by title
5. **Favorites Tab** → Save your favorite anime
6. **Watch** → Stream episodes with the retro TV player

### For Later: Enable Supabase Cloud Sync

When ready to add cloud sync:

1. Create a Supabase project at https://supabase.com
2. **Settings Tab** → Supabase section:
   - Enter your Supabase Project URL
   - Enter your Supabase Anon Key
   - Toggle "Cloud Sync" ON
   - Click Save
3. Your favorites and watch history now sync across devices

## 🏗️ Tech Stack

### Frontend
- **Expo SDK 53** - React Native framework (DO NOT upgrade to 54)
- **React Native 0.76.7** - UI framework
- **Expo Router** - Navigation and routing
- **Zustand** - State management (3 stores)
- **AsyncStorage** - Local persistence
- **expo-av** - Video playback with HLS support
- **React Native Reanimated** - Smooth animations
- **Nativewind** - TailwindCSS for React Native styling
- **React Query** - Server state caching
- **React Native Gesture Handler** - Touch gestures

### Backend (Optional, for future expansion)
- **Hono** - Lightweight API framework
- **Bun** - JavaScript runtime
- **Prisma** - Database ORM
- **Better Auth** - User authentication
- **SQLite** - Local database

### External APIs
- **AniList GraphQL** - Anime metadata (trending, popular, search, details)
- **Aniwatch REST API** - Streaming source and episode data
- **Supabase** - Cloud storage for favorites/watch history (optional)

## 📱 Screens

### 1. Home - Channel Guide
Browse featured anime collections:
- "Now Airing" - Currently airing anime from AniList
- "Top Rated" - All-time popular anime
- "New Episodes" - Trending anime
- Pull-to-refresh to reload data
- Tap card to view anime details

### 2. Search - Tune In
Find anime by title:
- Frequency tuner-styled search bar
- Debounced search (no lag)
- Results appear as grid of anime cards
- Tap card to view details

### 3. Favorites - My Tapes
Your saved anime collection:
- Grid of favorite anime
- Sorted by date added, alphabetical, or rating
- Swipe to remove from favorites
- Empty state: "No Tapes on Shelf"
- Sync indicator if Supabase is enabled

### 4. Anime Detail
Full anime information:
- Poster, title, genres, rating, air date
- Episode count and status
- Full synopsis
- Episode list - select and watch
- Add/remove from favorites
- Watch button (power button style)

### 5. Watch - TV Player
Stream anime episodes:
- Video player inside CRT TV bezel
- Scanline overlay (configurable)
- Episode selector (channel dial style)
- Sub/Dub toggle
- Volume and brightness controls (styled)
- Auto-tracks watch progress
- Fullscreen support

### 6. Settings - Menu Tab
Configure the app:
- **Streaming API**: Aniwatch base URL + test button
- **Display**: Scanline intensity, phosphor color, static noise toggle
- **Playback**: Default language (Sub/Dub), video quality
- **Supabase** (Coming Soon): URL, key, sync toggle
- All settings auto-persist to local storage
- Accessible from the MENU tab in the bottom navigation

## 🔌 API Integration

### AniList GraphQL

Provides anime metadata:

```typescript
// Available queries
getTrending(page: number) → Anime[]
getPopular(page: number) → Anime[]
getCurrentSeason() → Anime[]
searchAnime(query: string) → Anime[]
getAnimeDetail(id: string) → Anime (full details)

// Endpoint: https://graphql.anilist.co
```

### Aniwatch REST API

Provides streaming sources:

```typescript
// Base URL configured in Settings
// Available endpoints (examples)
searchAnime(query: string) → AnimeSearchResult[]
getEpisodes(animeId: string) → Episode[]
getStreamUrl(episodeId: string) → { url: string, subtitles: [...] }

// Base URL examples: https://your-app.onrender.com
```

### Supabase (Optional)

Cloud sync for favorites and watch history:

```sql
-- Favorites table
CREATE TABLE favorites (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL,
  anime_id TEXT NOT NULL,
  anime_title TEXT,
  anime_poster TEXT,
  added_at TIMESTAMP DEFAULT NOW()
);

-- Watch history table
CREATE TABLE watch_history (
  id UUID PRIMARY KEY,
  user_id TEXT NOT NULL,
  anime_id TEXT NOT NULL,
  episode_id TEXT NOT NULL,
  episode_number INT,
  watched_at TIMESTAMP DEFAULT NOW(),
  progress_seconds INT DEFAULT 0
);
```

## 🎮 State Management

### useSettingsStore
Manages app configuration with AsyncStorage persistence:
- Streaming API base URL
- Display settings (scanlines, phosphor color, static noise)
- Playback preferences (language, quality)
- Supabase credentials and sync status

### useFavoritesStore
Manages saved anime:
- Add/remove favorites
- Check if anime is favorited
- Ready for Supabase cloud sync

### useWatchHistoryStore
Tracks watch progress:
- Update progress for episodes
- Retrieve progress by episode ID
- Ready for Supabase cloud sync

All stores use Zustand with:
- Selector-based subscriptions (prevent unnecessary re-renders)
- AsyncStorage persistence
- Graceful error handling

## 🎬 Component Details

### RetroText
Wrapper component for all text with monospace retro styling.

```typescript
<RetroText variant="amber" size="lg">Watch Now</RetroText>
<RetroText variant="green" size="sm">CHANNEL 001</RetroText>
```

### TVFrame
The main CRT TV bezel wrapper for all content.

```typescript
<TVFrame>
  {/* Your content */}
</TVFrame>
```

### ScanlineOverlay
Adds horizontal scanline effect over images/video.

```typescript
<ScanlineOverlay intensity={scanlineIntensity}>
  <Image source={poster} />
</ScanlineOverlay>
```

### StaticNoise
Animated static noise for loading/transitions.

```typescript
<StaticNoise visible={isLoading} duration={500} />
```

### AnimeCard
Thumbnail card for anime listing.

```typescript
<AnimeCard
  anime={anime}
  onPress={() => navigate(`/anime/${anime.id}`)}
/>
```

### ChannelKnob
Rotary knob control with Reanimated animations.

```typescript
<ChannelKnob
  value={episodeIndex}
  onValueChange={setEpisodeIndex}
  max={episodeCount}
/>
```

### EpisodeList
Horizontal scrollable episode selector.

```typescript
<EpisodeList
  episodes={episodes}
  selected={selectedEpisode}
  onSelectEpisode={handleEpisodeSelect}
/>
```

## 📊 Data Types

Key TypeScript types defined throughout the app:

```typescript
interface Anime {
  id: string
  title: { english?: string; romaji: string }
  coverImage: { large: string }
  bannerImage?: string
  averageScore?: number
  genres?: string[]
  episodes?: number
  status: 'AIRING' | 'FINISHED' | 'NOT_YET_RELEASED'
  startDate?: { year: number; month: number; day: number }
}

interface Episode {
  id: string
  number: number
  title?: string
  airDate?: string
  thumbnail?: string
}

interface StreamSource {
  url: string // HLS (.m3u8) URL
  subtitles: Subtitle[]
  quality?: string
}

interface Subtitle {
  url: string
  lang: string
  format: 'srt' | 'vtt' | 'ass'
}

interface Settings {
  aniwatchBaseUrl: string
  scanlineIntensity: 'off' | 'low' | 'high'
  phosphorColor: 'green' | 'amber' | 'white'
  staticNoiseEnabled: boolean
  defaultLanguage: 'sub' | 'dub'
  videoQuality: '360p' | '480p' | '720p' | '1080p'
  supabaseUrl?: string
  supabaseAnonKey?: string
  supabaseSyncEnabled: boolean
}
```

## 🛠️ Development

### Adding New Features

1. **New Screen**: Create file in `mobile/src/app/` and register in navigation
2. **New Component**: Create in `mobile/src/components/` with TypeScript types
3. **New API Query**: Add to `mobile/src/services/anilist.ts` or `aniwatch.ts`
4. **New Store**: Create in `mobile/src/store/` and export from there
5. **Styling**: Use Nativewind classes; only use inline styles for non-View components

### Testing

- Test on multiple screen sizes (iPhone, iPad, Android)
- Verify all API calls work (check Aniwatch base URL is correct)
- Check accessibility: proper contrast, touch targets
- Test offline: graceful empty states when APIs unavailable

### Debugging

- Check **Logs Tab** in Vibecode for runtime errors
- View backend logs: `tail -f backend/server.log`
- Use React Query DevTools if adding new API queries
- Check AsyncStorage persistence: `adb shell am broadcast -a android.intent.action.BATTERY_CHANGED` or iOS Simulator Storage

## 🌍 Deployment

### iOS
```bash
# Use Vibecode's publish flow (recommended)
# Or build locally:
eas build --platform ios --profile preview
```

### Android
React Native can run on Android, but deployment requires:
```bash
# Use Vibecode's publish flow
# Or build via EAS Build
eas build --platform android --profile preview
```

### Web
The app also works in browser via Expo Web:
- Limited to web-compatible features (no native modules)
- Useful for testing responsive design
- Payments cannot be tested in browser

## 📝 License

Built with Vibecode - AI-Powered App Builder

## 🤝 Support

For issues or questions:
- Check the logs in Vibecode app
- Review the detailed docs in `mobile/src/README.md`
- Ensure Aniwatch API base URL is correctly configured in Settings

---

**RetroStream** - Watch anime like it's 1985. Powered by Vibecode.
