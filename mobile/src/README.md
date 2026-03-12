# RetroStream - Retro Tube TV Anime Streaming App

A React Native Expo anime streaming application with an authentic 1980s/90s CRT television aesthetic. Watch anime on a vintage tube TV interface complete with scanline effects, phosphor glow, and physical control knobs.

## Overview

RetroStream combines modern streaming capabilities with nostalgic retro design. The entire UI mimics a classic tube television from the golden era of anime, featuring:

- **Authentic CRT TV Design**: Wood-grain bezel, rounded screen, phosphor glow effects
- **Scanline Effects**: Configurable horizontal scanline overlays
- **Physical Controls**: Retro buttons and knobs styled as vintage TV controls
- **AniList Integration**: Access to a massive database of anime titles
- **Aniwatch Streaming**: Direct streaming from Aniwatch API
- **Persistent Storage**: Save favorites and watch history locally
- **Customizable Theme**: Choose phosphor colors (amber, green, white)

## Technology Stack

- **Expo SDK 53** - React Native framework
- **React Router** - File-based navigation
- **Zustand** - State management for settings, favorites, watch history
- **React Query** - Server state management for API data
- **React Native Reanimated** - Smooth animations
- **NativeWind** - Tailwind CSS for React Native
- **AsyncStorage** - Local persistence
- **expo-av** - Video playback
- **GraphQL** - AniList API queries

## Project Structure

```
src/
├── app/                          # Expo Router screens
│   ├── (tabs)/
│   │   ├── index.tsx            # Home - Channel Guide
│   │   ├── search.tsx           # Search - Tune In
│   │   ├── favorites.tsx        # Favorites - My Tapes
│   │   └── _layout.tsx          # Tab navigation layout
│   ├── anime/[id].tsx           # Anime detail page
│   ├── watch/[id].tsx           # Video player screen
│   ├── settings.tsx             # Settings screen
│   └── _layout.tsx              # Root layout
│
├── components/                   # Reusable UI components
│   ├── RetroText.tsx            # Monospace retro text wrapper
│   ├── TVFrame.tsx              # CRT TV bezel container
│   ├── ScanlineOverlay.tsx      # Scanline effect overlay
│   ├── StaticNoise.tsx          # Channel static animation
│   ├── AnimeCard.tsx            # Anime thumbnail card (VHS style)
│   ├── EpisodeList.tsx          # Episode selector
│   ├── ChannelKnob.tsx          # Animated rotary knob control
│   └── RetroButton.tsx          # Styled physical TV buttons
│
├── store/                        # Zustand state stores
│   ├── useSettingsStore.ts      # Display, playback, API settings
│   ├── useFavoritesStore.ts     # Saved favorite anime
│   └── useWatchHistoryStore.ts  # Episode progress tracking
│
├── services/                     # API integration
│   ├── anilist.ts               # AniList GraphQL queries
│   └── aniwatch.ts              # Aniwatch streaming API
│
└── lib/                          # Utilities
    ├── cn.ts                    # Classname merge helper
    ├── useColorScheme.ts        # Theme detection
    ├── useClientOnlyValue.ts    # Client-side only values
    └── api/                     # API client setup
```

## Core Components

### RetroText
Monospace text component with retro styling and color variants.

```tsx
<RetroText variant="heading" color="amber">
  RETROSTREAM
</RetroText>
```

**Props:**
- `variant`: 'heading' | 'subheading' | 'body' | 'caption' | 'small'
- `color`: 'amber' | 'green' | 'white' | 'red'

### TVFrame
Main container mimicking a CRT television with wood-grain texture, bezel, and phosphor glow.

```tsx
<TVFrame phosphorColor="amber">
  {/* Screen content */}
</TVFrame>
```

### ScanlineOverlay
Translucent horizontal scanline effect overlay.

```tsx
<ScanlineOverlay intensity="high" />
```

**Props:**
- `intensity`: 'off' | 'low' | 'high'

### StaticNoise
Animated static noise for loading states.

```tsx
<StaticNoise visible={isLoading} intensity={0.7} />
```

### AnimeCard
VHS tape-styled card for anime thumbnails with scanlines.

```tsx
<AnimeCard
  anime={animeData}
  onPress={(id) => router.push(`/anime/${id}`)}
/>
```

### EpisodeList
Horizontal scrollable episode selector with progress indicators.

```tsx
<EpisodeList
  episodes={episodes}
  onSelectEpisode={(id, num) => setSelected(id)}
  selectedEpisodeId={currentId}
/>
```

### ChannelKnob
Animated rotary knob control with increment/decrement buttons.

```tsx
<ChannelKnob
  value={brightness}
  min={0}
  max={100}
  onChange={setBrightness}
  label="BRIGHTNESS"
/>
```

### RetroButton
Physical TV control-styled buttons in multiple styles.

```tsx
<RetroButton buttonStyle="power" size="lg" onPress={handleWatch}>
  WATCH
</RetroButton>
```

**Props:**
- `buttonStyle`: 'power' | 'led' | 'standard'
- `size`: 'sm' | 'md' | 'lg'
- `variant`: 'primary' | 'secondary' | 'danger'

## State Management

### useSettingsStore
Manages all user settings and API configuration.

```ts
{
  // Streaming API
  aniwatchBaseUrl: string
  testConnection: () => Promise<boolean>

  // Display
  scanlineIntensity: 'off' | 'low' | 'high'
  phosphorColor: 'green' | 'amber' | 'white'
  staticNoiseEnabled: boolean

  // Playback
  defaultLanguage: 'sub' | 'dub'
  videoQuality: '360p' | '480p' | '720p' | '1080p'

  // Supabase (Coming Soon)
  supabaseUrl: string
  supabaseAnonKey: string
  supabaseSyncEnabled: boolean
}
```

All settings are persisted to AsyncStorage automatically.

### useFavoritesStore
Manages user's favorite anime collection.

```ts
{
  favorites: Anime[]
  addFavorite: (anime: Anime) => void
  removeFavorite: (animeId: string) => void
  isFavorite: (animeId: string) => boolean
  clearFavorites: () => void
}
```

### useWatchHistoryStore
Tracks viewing progress and history.

```ts
{
  history: WatchEntry[]
  updateProgress: (episodeId: string, seconds: number) => void
  getProgress: (episodeId: string) => number
  getEntry: (episodeId: string) => WatchEntry | undefined
  removeEntry: (episodeId: string) => void
  getAnimeHistory: (animeId: string) => WatchEntry[]
}
```

## Screens

### Home Screen (Channel Guide)
Displays trending, currently airing, and top-rated anime in horizontally scrollable sections. Pull-to-refresh to update data.

**Route:** `/` (tabs/index.tsx)

### Search Screen (Tune In)
Debounced search functionality with result grid. Displays "Turn on the TV" when empty.

**Route:** `/search` (tabs/search.tsx)

### Favorites Screen (My Tapes)
Grid view of saved anime with swipe-to-delete and sort options (date added, alphabetical, rating).

**Route:** `/favorites` (tabs/favorites.tsx)

### Anime Detail Screen
Full anime information with synopsis, genres, ratings, and action buttons.

**Route:** `/anime/[id]` (anime/[id].tsx)

**Features:**
- Hero image with title overlay
- Genre tags as LED badges
- Watch/Favorite buttons
- Full synopsis text

### Watch Screen
Full video player experience with episode selector.

**Route:** `/watch/[id]` (watch/[id].tsx)

**Features:**
- expo-av video player
- Horizontal episode selector
- Sub/Dub language toggle
- Progress tracking
- Scanline overlay on video

### Settings Screen
Comprehensive configuration panel for all app settings.

**Route:** `/settings` (settings.tsx)

**Sections:**
- Streaming API (Aniwatch URL, connection test)
- Display (scanlines, phosphor color, static noise)
- Playback (language, video quality)
- Cloud Sync (Coming Soon - Supabase)
- About (version, reset to defaults)

## API Integration

### AniList GraphQL
Provides anime metadata, search, and seasonal information.

```ts
getTrending(page: number) // Trending anime
getPopular(page: number) // All-time popular
getCurrentSeason() // Currently airing anime
searchAnime(query: string) // Search by title
getAnimeDetail(id: string) // Full anime info
```

Endpoint: `https://graphql.anilist.co`

### Aniwatch
Provides streaming sources and episode lists.

```ts
searchAnime(query: string, baseUrl: string) // Search anime
getEpisodes(animeId: string, baseUrl: string) // Get episode list
getStreamUrl(episodeId: string, baseUrl: string) // Get HLS stream
```

Default: `https://api.aniwatch.me`

## Styling & Theme

### Color Palette
- **Deep brown-black:** `#1a0f00` (main background)
- **Amber:** `#c8860a` (primary text, phosphor)
- **Wood brown:** `#4a2c00` (bezel)
- **Phosphor green:** `#00ff41` (secondary phosphor)
- **LED red:** `#ff4500` (accent, ratings)

### Typography
All text uses monospace font for authentic retro feel. Sizes:
- Heading: 32px
- Subheading: 24px
- Body: 16px
- Caption: 14px
- Small: 12px

### Animations
- Channel transitions: brief static noise flash
- Knob rotations: smooth spring animations
- Video loading: animated static
- Text glows: subtle shadow effects

## Persistence

All data is stored locally via AsyncStorage:
- **Settings:** `retrostream-settings`
- **Favorites:** `retrostream-favorites`
- **Watch History:** `retrostream-watch-history`

Data syncs to Supabase when enabled (future feature).

## Customization

Users can customize the entire experience through Settings:
- **Scanline intensity:** Off, Low, High
- **Phosphor colors:** Amber (classic), Green (80s CRT), White (modern)
- **Static noise:** Toggle effect on/off
- **Video quality:** 360p, 480p, 720p, 1080p
- **Default language:** Subtitled or Dubbed
- **Streaming API:** Custom Aniwatch base URL

## Performance Considerations

- Uses Zustand selectors with primitive return values to minimize re-renders
- React Query caches API responses and handles updates
- Lazy loading of images and video content
- Debounced search (500ms) to reduce API calls
- AsyncStorage is non-blocking via Zustand middleware

## Accessibility

- Minimum 44pt touch targets
- Proper color contrast (especially amber/green on dark)
- Screen reader support on all interactive elements
- Haptic feedback on button presses
- testID on all interactive components

## Future Enhancements

- **Supabase Integration:** Cloud sync of favorites and watch history
- **User Accounts:** Login/signup with social auth
- **Advanced Filtering:** Genre, year, status filters
- **Episode Cache:** Download episodes for offline viewing
- **Recommendations:** Personalized anime suggestions
- **Notifications:** New episode alerts
- **Multi-language:** App UI localization
- **Dark/Light Mode:** Theme switcher (retro always on)

## Troubleshooting

### No anime showing on home screen
- Check your internet connection
- Verify AniList API is reachable (anilist.co)
- Try pull-to-refresh to reload data

### Videos won't play
- Verify Aniwatch API URL in Settings
- Test connection using the "Test" button
- Check video quality setting (try lower quality)
- Some episodes may not be available on Aniwatch

### Settings not saving
- AsyncStorage may be full (clear app cache)
- Check device storage available
- App auto-saves on each change

## Development Notes

- Do not install additional packages without approval
- Use existing utilities from lib/ folder
- Follow React Query patterns for async state
- Use Zustand selectors for store subscriptions
- Test all screens before marking tasks complete

## License

RetroStream is a personal project. Anime data is sourced from AniList and Aniwatch APIs.

---

**Happy Streaming! 📺✨**
