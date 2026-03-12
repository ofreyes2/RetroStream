import React, { useState, useCallback, useEffect } from 'react';
import { View, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import { debounce } from 'lodash';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { AnimeCard } from '@/components/AnimeCard';
import { useSettingsStore } from '@/store/useSettingsStore';
import * as anilist from '@/services/anilist';
import { Link } from 'expo-router';
import { Anime } from '@/store/useFavoritesStore';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const phosphorColor = useSettingsStore((state) => state.phosphorColor);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce(async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([]);
        setHasSearched(false);
        return;
      }

      setLoading(true);
      setHasSearched(true);
      try {
        const searchResults = await anilist.searchAnime(searchQuery);
        setResults(searchResults);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 500),
    []
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 12, gap: 20 }}>
        {/* Header */}
        <View className="mb-2">
          <RetroText variant="heading" color="amber" className="text-center">
            TUNE IN
          </RetroText>
          <RetroText variant="small" color="green" className="text-center mt-1">
            Find Your Anime
          </RetroText>
        </View>

        {/* Search input - styled as frequency tuner */}
        <View className="gap-2">
          <RetroText variant="caption" color="amber">
            FREQUENCY
          </RetroText>
          <View className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg border-2 border-amber-700 p-1">
            <TextInput
              placeholder="Search anime..."
              placeholderTextColor="#666"
              value={query}
              onChangeText={setQuery}
              className="text-white px-3 py-2 font-mono text-base"
              style={{ fontFamily: 'monospace' }}
              testID="search-input"
            />
          </View>
        </View>

        {/* Results or empty state */}
        {loading ? (
          <View className="items-center gap-2 py-8">
            <ActivityIndicator size="large" color="#c8860a" />
            <RetroText variant="caption" color="amber">
              Tuning...
            </RetroText>
          </View>
        ) : !hasSearched ? (
          <View className="items-center gap-2 py-8">
            <RetroText variant="body" color="amber">
              TURN ON THE TV
            </RetroText>
            <RetroText variant="small" color="green">
              Enter search term to begin
            </RetroText>
          </View>
        ) : results.length > 0 ? (
          <View className="gap-4">
            <RetroText variant="body" color="amber">
              {results.length} RESULTS
            </RetroText>
            <View
              className="gap-4"
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              }}
            >
              {results.map((anime) => (
                <Link
                  key={anime.id}
                  href={`/anime/${anime.id}`}
                  asChild
                >
                  <AnimeCard
                    anime={anime}
                    onPress={() => {}}
                    testID={`search-result-${anime.id}`}
                  />
                </Link>
              ))}
            </View>
          </View>
        ) : (
          <View className="items-center gap-2 py-8">
            <RetroText variant="body" color="red">
              SIGNAL LOST
            </RetroText>
            <RetroText variant="small" color="amber">
              No anime found
            </RetroText>
          </View>
        )}
      </ScrollView>
    </TVFrame>
  );
}
