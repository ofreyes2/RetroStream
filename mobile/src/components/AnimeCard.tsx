import React from 'react';
import { View, Image, Pressable, Text } from 'react-native';
import { cn } from '@/lib/cn';
import { RetroText } from './RetroText';
import { ScanlineOverlay } from './ScanlineOverlay';
import { Anime } from '@/store/useFavoritesStore';

interface AnimeCardProps {
  anime: Anime;
  onPress: (animeId: string) => void;
  testID?: string;
}

/**
 * AnimeCard - VHS tape-like card for anime thumbnails
 * Shows poster image with scanlines and title below
 */
export function AnimeCard({ anime, onPress, testID }: AnimeCardProps) {
  return (
    <Pressable
      onPress={() => onPress(anime.id)}
      testID={testID}
      className="active:opacity-75 w-32"
    >
      <View className="gap-2">
        {/* Poster image with scanline overlay */}
        <View className="relative rounded-lg overflow-hidden bg-slate-900 h-48 w-full">
          {anime.poster ? (
            <Image
              source={{ uri: anime.poster }}
              className="w-full h-full"
              resizeMode="cover"
            />
          ) : (
            <View className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 items-center justify-center">
              <RetroText variant="small" color="amber">
                No Image
              </RetroText>
            </View>
          )}

          {/* Scanline overlay */}
          <ScanlineOverlay intensity="high" />

          {/* Rating badge */}
          {anime.rating ? (
            <View className="absolute top-2 right-2 bg-red-700 rounded-full w-8 h-8 items-center justify-center border border-red-600">
              <Text className="text-white font-bold text-xs">{anime.rating.toFixed(1)}</Text>
            </View>
          ) : null}

          {/* Episode count */}
          {anime.episodes ? (
            <View className="absolute bottom-2 left-2 bg-black bg-opacity-75 px-2 py-1 rounded">
              <RetroText variant="small" color="green">
                {anime.episodes} eps
              </RetroText>
            </View>
          ) : null}
        </View>

        {/* Title */}
        <View className="px-1">
          <RetroText
            variant="caption"
            color="amber"
            numberOfLines={2}
            className="text-xs leading-3"
          >
            {anime.title}
          </RetroText>
        </View>
      </View>
    </Pressable>
  );
}
