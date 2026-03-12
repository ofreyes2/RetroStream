import React, { useEffect, useState } from 'react';
import { View, ScrollView, ActivityIndicator, Image, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { RetroButton } from '@/components/RetroButton';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useFavoritesStore } from '@/store/useFavoritesStore';
import * as anilist from '@/services/anilist';
import { Anime } from '@/store/useFavoritesStore';
import { AntDesign } from '@expo/vector-icons';

export default function AnimeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const phosphorColor = useSettingsStore((state) => state.phosphorColor);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(id ?? ''));
  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);

  useEffect(() => {
    const fetchAnime = async () => {
      if (!id) return;
      setLoading(true);
      const data = await anilist.getAnimeDetail(id);
      setAnime(data);
      setLoading(false);
    };

    fetchAnime();
  }, [id]);

  const handleToggleFavorite = () => {
    if (!anime) return;
    if (isFavorite) {
      removeFavorite(anime.id);
    } else {
      addFavorite(anime);
    }
  };

  const handleWatch = () => {
    if (!anime) return;
    // Navigate to watch screen when episodes are available
    router.push(`/watch/${anime.id}`);
  };

  if (loading) {
    return (
      <TVFrame phosphorColor={phosphorColor} className="items-center justify-center">
        <ActivityIndicator size="large" color="#c8860a" />
      </TVFrame>
    );
  }

  if (!anime) {
    return (
      <TVFrame phosphorColor={phosphorColor} className="items-center justify-center">
        <RetroText variant="body" color="red">
          No Signal
        </RetroText>
      </TVFrame>
    );
  }

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Back button */}
        <Pressable
          onPress={() => router.back()}
          className="absolute top-2 left-2 z-50 p-2 bg-amber-700 rounded-lg active:opacity-70"
        >
          <AntDesign name="arrowleft" size={24} color="white" />
        </Pressable>

        {/* Hero section */}
        <View className="w-full h-72 bg-slate-900 overflow-hidden">
          {anime.poster ? (
            <Image
              source={{ uri: anime.poster }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full bg-gradient-to-br from-slate-800 to-black items-center justify-center">
              <RetroText color="amber">No Image</RetroText>
            </View>
          )}

          {/* Gradient overlay */}
          <View
            className="absolute inset-0 bg-gradient-to-b from-transparent to-black"
          />

          {/* Title overlay */}
          <View className="absolute bottom-4 left-4 right-4">
            <RetroText variant="subheading" color="amber" numberOfLines={2}>
              {anime.title}
            </RetroText>
          </View>
        </View>

        {/* Content */}
        <View className="p-4 gap-4">
          {/* Rating and status */}
          <View className="flex-row gap-4 items-center">
            {anime.rating ? (
              <View className="bg-red-700 border border-red-600 rounded-lg px-3 py-2">
                <RetroText variant="body" color="white">
                  {anime.rating.toFixed(1)}/10
                </RetroText>
              </View>
            ) : null}

            {anime.episodes ? (
              <View className="bg-green-700 border border-green-600 rounded-lg px-3 py-2">
                <RetroText variant="body" color="white">
                  {anime.episodes} Episodes
                </RetroText>
              </View>
            ) : null}

            {anime.status ? (
              <View className="bg-blue-700 border border-blue-600 rounded-lg px-3 py-2">
                <RetroText variant="caption" color="white">
                  {anime.status}
                </RetroText>
              </View>
            ) : null}
          </View>

          {/* Genres */}
          {anime.genres && anime.genres.length > 0 ? (
            <View className="gap-2">
              <RetroText variant="body" color="amber">
                GENRES
              </RetroText>
              <View className="flex-row flex-wrap gap-2">
                {anime.genres.map((genre) => (
                  <View
                    key={genre}
                    className="bg-amber-900 border border-amber-700 rounded px-2 py-1"
                  >
                    <RetroText variant="small" color="amber">
                      {genre}
                    </RetroText>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {/* Synopsis */}
          {anime.synopsis ? (
            <View className="gap-2">
              <RetroText variant="body" color="amber">
                SYNOPSIS
              </RetroText>
              <RetroText variant="caption" color="white" className="leading-5">
                {anime.synopsis}
              </RetroText>
            </View>
          ) : null}

          {/* Action buttons */}
          <View className="flex-row gap-3 mt-4">
            <RetroButton
              buttonStyle="power"
              size="lg"
              onPress={handleWatch}
              testID="watch-button"
            >
              WATCH
            </RetroButton>

            <RetroButton
              buttonStyle="led"
              size="md"
              variant={isFavorite ? 'primary' : 'secondary'}
              onPress={handleToggleFavorite}
              testID="favorite-button"
            >
              {isFavorite ? '★' : '☆'}
            </RetroButton>
          </View>
        </View>
      </ScrollView>
    </TVFrame>
  );
}
