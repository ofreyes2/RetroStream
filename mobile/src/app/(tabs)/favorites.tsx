import React, { useState } from 'react';
import { View, ScrollView, Pressable, Alert } from 'react-native';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { AnimeCard } from '@/components/AnimeCard';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import { RetroButton } from '@/components/RetroButton';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function FavoritesScreen() {
  const phosphorColor = useSettingsStore((state) => state.phosphorColor);
  const favorites = useFavoritesStore((state) => state.favorites);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const clearFavorites = useFavoritesStore((state) => state.clearFavorites);
  const [sortBy, setSortBy] = useState<'date' | 'alpha' | 'rating'>('date');

  const getSortedFavorites = () => {
    const copy = [...favorites];
    if (sortBy === 'alpha') {
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'rating') {
      return copy.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return copy; // date (insertion order)
  };

  const handleRemoveFavorite = (animeId: string, animeTitle: string) => {
    Alert.alert(
      'Remove from Favorites',
      `Remove "${animeTitle}" from your tape collection?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeFavorite(animeId),
        },
      ]
    );
  };

  const handleClearAll = () => {
    if (favorites.length === 0) return;
    Alert.alert(
      'Clear All Tapes',
      'Remove all anime from your collection?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: () => clearFavorites(),
        },
      ]
    );
  };

  const sortedFavorites = getSortedFavorites();

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative">
      <ScrollView className="flex-1" contentContainerStyle={{ padding: 12, gap: 20 }}>
        {/* Header */}
        <View className="mb-2">
          <RetroText variant="heading" color="amber" className="text-center">
            MY TAPES
          </RetroText>
          <RetroText variant="small" color="green" className="text-center mt-1">
            Saved Collection
          </RetroText>
        </View>

        {favorites.length === 0 ? (
          /* Empty state */
          <View className="items-center gap-4 py-16">
            <RetroText variant="body" color="red">
              NO TAPES ON SHELF
            </RetroText>
            <RetroText variant="small" color="amber">
              Add anime from the guide or search
            </RetroText>
          </View>
        ) : (
          /* Favorites list */
          <>
            {/* Sort controls */}
            <View className="gap-2">
              <RetroText variant="caption" color="amber">
                SORT BY
              </RetroText>
              <View className="flex-row gap-2 flex-wrap">
                <RetroButton
                  buttonStyle="standard"
                  size="sm"
                  variant={sortBy === 'date' ? 'primary' : 'secondary'}
                  onPress={() => setSortBy('date')}
                >
                  Date Added
                </RetroButton>
                <RetroButton
                  buttonStyle="standard"
                  size="sm"
                  variant={sortBy === 'alpha' ? 'primary' : 'secondary'}
                  onPress={() => setSortBy('alpha')}
                >
                  A-Z
                </RetroButton>
                <RetroButton
                  buttonStyle="standard"
                  size="sm"
                  variant={sortBy === 'rating' ? 'primary' : 'secondary'}
                  onPress={() => setSortBy('rating')}
                >
                  Rating
                </RetroButton>
              </View>
            </View>

            {/* Favorites grid */}
            <View
              className="gap-4"
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              }}
            >
              {sortedFavorites.map((anime) => (
                <View key={anime.id} className="relative">
                  <Link href={`/anime/${anime.id}`} asChild>
                    <AnimeCard
                      anime={anime}
                      onPress={() => {}}
                      testID={`favorite-${anime.id}`}
                    />
                  </Link>

                  {/* Remove button */}
                  <Pressable
                    onPress={() => handleRemoveFavorite(anime.id, anime.title)}
                    className="absolute -top-2 -right-2 bg-red-600 rounded-full w-6 h-6 items-center justify-center active:opacity-70"
                  >
                    <Ionicons name="close" size={14} color="white" />
                  </Pressable>
                </View>
              ))}
            </View>

            {/* Clear all button */}
            <View className="mt-4 border-t border-amber-700 pt-4">
              <RetroButton
                buttonStyle="standard"
                size="md"
                variant="danger"
                onPress={handleClearAll}
                testID="clear-favorites-button"
              >
                Clear All Tapes
              </RetroButton>
            </View>
          </>
        )}
      </ScrollView>
    </TVFrame>
  );
}
