import React, { useCallback, useEffect, useState } from 'react';
import { View, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { AnimeCard } from '@/components/AnimeCard';
import { StaticNoise } from '@/components/StaticNoise';
import { useSettingsStore } from '@/store/useSettingsStore';
import * as anilist from '@/services/anilist';
import { Link } from 'expo-router';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const phosphorColor = useSettingsStore((state) => state.phosphorColor);

  // Fetch trending anime
  const {
    data: trendingData = [],
    isLoading: trendingLoading,
    refetch: refetchTrending,
  } = useQuery({
    queryKey: ['trending'],
    queryFn: () => anilist.getTrending(1),
  });

  // Fetch popular anime
  const {
    data: popularData = [],
    isLoading: popularLoading,
    refetch: refetchPopular,
  } = useQuery({
    queryKey: ['popular'],
    queryFn: () => anilist.getPopular(1),
  });

  // Fetch current season
  const {
    data: seasonData = [],
    isLoading: seasonLoading,
    refetch: refetchSeason,
  } = useQuery({
    queryKey: ['season'],
    queryFn: () => anilist.getCurrentSeason(),
  });

  const isLoading = trendingLoading || popularLoading || seasonLoading;

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await Promise.all([refetchTrending(), refetchPopular(), refetchSeason()]);
    setRefreshing(false);
  }, [refetchTrending, refetchPopular, refetchSeason]);

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative">
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        className="flex-1"
        contentContainerStyle={{ padding: 12, gap: 24 }}
      >
        {/* Header */}
        <View className="mb-2">
          <RetroText variant="heading" color="amber" className="text-center">
            RETROSTREAM
          </RetroText>
          <RetroText variant="small" color="green" className="text-center mt-1">
            Channel Guide
          </RetroText>
        </View>

        {/* Now Airing Section */}
        <View className="gap-2">
          <RetroText variant="body" color="amber">
            NOW AIRING
          </RetroText>
          <View>
            {seasonLoading ? (
              <ActivityIndicator size="large" color="#c8860a" />
            ) : seasonData && seasonData.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12 }}
                style={{ flexGrow: 0 }}
              >
                {seasonData.map((anime) => (
                  <Link
                    key={anime.id}
                    href={`/anime/${anime.id}`}
                    asChild
                  >
                    <AnimeCard
                      anime={anime}
                      onPress={() => {}}
                      testID={`anime-card-${anime.id}`}
                    />
                  </Link>
                ))}
              </ScrollView>
            ) : (
              <RetroText variant="caption" color="red">
                No Signal
              </RetroText>
            )}
          </View>
        </View>

        {/* Trending Section */}
        <View className="gap-2">
          <RetroText variant="body" color="amber">
            TRENDING
          </RetroText>
          <View>
            {trendingLoading ? (
              <ActivityIndicator size="large" color="#c8860a" />
            ) : trendingData && trendingData.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12 }}
                style={{ flexGrow: 0 }}
              >
                {trendingData.map((anime) => (
                  <Link
                    key={anime.id}
                    href={`/anime/${anime.id}`}
                    asChild
                  >
                    <AnimeCard
                      anime={anime}
                      onPress={() => {}}
                      testID={`anime-card-${anime.id}`}
                    />
                  </Link>
                ))}
              </ScrollView>
            ) : (
              <RetroText variant="caption" color="red">
                No Signal
              </RetroText>
            )}
          </View>
        </View>

        {/* Popular All Time */}
        <View className="gap-2">
          <RetroText variant="body" color="amber">
            TOP RATED
          </RetroText>
          <View>
            {popularLoading ? (
              <ActivityIndicator size="large" color="#c8860a" />
            ) : popularData && popularData.length > 0 ? (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12 }}
                style={{ flexGrow: 0 }}
              >
                {popularData.map((anime) => (
                  <Link
                    key={anime.id}
                    href={`/anime/${anime.id}`}
                    asChild
                  >
                    <AnimeCard
                      anime={anime}
                      onPress={() => {}}
                      testID={`anime-card-${anime.id}`}
                    />
                  </Link>
                ))}
              </ScrollView>
            ) : (
              <RetroText variant="caption" color="red">
                No Signal
              </RetroText>
            )}
          </View>
        </View>
      </ScrollView>
    </TVFrame>
  );
}
