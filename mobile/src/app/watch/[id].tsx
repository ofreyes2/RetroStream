import React, { useEffect, useState } from 'react';
import { View, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Video } from 'expo-av';
import { RetroText } from '@/components/RetroText';
import { TVFrame } from '@/components/TVFrame';
import { EpisodeList, EpisodeInfo } from '@/components/EpisodeList';
import { RetroButton } from '@/components/RetroButton';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useWatchHistoryStore } from '@/store/useWatchHistoryStore';
import { AntDesign } from '@expo/vector-icons';
import * as aniwatch from '@/services/aniwatch';

export default function WatchScreen() {
  const { id, episodeId } = useLocalSearchParams<{ id: string; episodeId?: string }>();
  const router = useRouter();
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [episodes, setEpisodes] = useState<EpisodeInfo[]>([]);
  const [selectedEpisode, setSelectedEpisode] = useState(episodeId ?? '');
  const [language, setLanguage] = useState<'sub' | 'dub'>('sub');

  const phosphorColor = useSettingsStore((state) => state.phosphorColor);
  const aniwatchBaseUrl = useSettingsStore((state) => state.aniwatchBaseUrl);
  const defaultLanguage = useSettingsStore((state) => state.defaultLanguage);
  const updateProgress = useWatchHistoryStore((state) => state.updateProgress);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  // Fetch episodes when anime ID changes
  useEffect(() => {
    const fetchEpisodes = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const eps = await aniwatch.getEpisodes(id, aniwatchBaseUrl);
        const episodeInfos: EpisodeInfo[] = eps.map((ep) => ({
          episodeId: ep.episodeId,
          number: ep.number,
          title: ep.title,
          airDate: ep.airDate,
        }));
        setEpisodes(episodeInfos);

        // Set first episode as selected if not specified
        if (!episodeId && episodeInfos.length > 0) {
          setSelectedEpisode(episodeInfos[0].episodeId);
        }
      } catch (error) {
        console.error('Error fetching episodes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEpisodes();
  }, [id, aniwatchBaseUrl, episodeId]);

  // Fetch stream URL when episode changes
  useEffect(() => {
    const fetchStreamUrl = async () => {
      if (!selectedEpisode) return;
      setLoading(true);
      try {
        const url = await aniwatch.getStreamUrl(selectedEpisode, aniwatchBaseUrl);
        setStreamUrl(url);
      } catch (error) {
        console.error('Error fetching stream URL:', error);
        setStreamUrl(null);
      } finally {
        setLoading(false);
      }
    };

    fetchStreamUrl();
  }, [selectedEpisode, aniwatchBaseUrl]);

  const handleSelectEpisode = (episodeId: string) => {
    setSelectedEpisode(episodeId);
  };

  const handleVideoProgress = (status: any) => {
    if (selectedEpisode && status.positionMillis) {
      const seconds = status.positionMillis / 1000;
      updateProgress(selectedEpisode, seconds, {
        animeId: id,
      });
    }
  };

  const currentEpisode = episodes.find((e) => e.episodeId === selectedEpisode);

  return (
    <TVFrame phosphorColor={phosphorColor} className="relative flex-1">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header with back button */}
        <View className="flex-row items-center gap-2 p-3 bg-black bg-opacity-50">
          <Pressable
            onPress={() => router.back()}
            className="p-2 active:opacity-70"
          >
            <AntDesign name="arrowleft" size={24} color="#c8860a" />
          </Pressable>
          <RetroText variant="body" color="amber" numberOfLines={1}>
            Episode {currentEpisode?.number ?? '?'}
          </RetroText>
        </View>

        {/* Video player */}
        <View className="w-full aspect-video bg-black items-center justify-center">
          {loading ? (
            <ActivityIndicator size="large" color="#c8860a" />
          ) : streamUrl ? (
            <Video
              source={{ uri: streamUrl }}
              rate={1.0}
              volume={1.0}
              isMuted={false}
              shouldPlay
              style={{ width: '100%', height: '100%' }}
              onPlaybackStatusUpdate={handleVideoProgress}
              testID="video-player"
            />
          ) : (
            <View className="items-center gap-2">
              <RetroText variant="body" color="red">
                NO SIGNAL
              </RetroText>
              <RetroText variant="small" color="amber">
                Unable to load stream
              </RetroText>
            </View>
          )}
        </View>

        {/* Controls */}
        <View className="p-4 gap-4 bg-slate-950">
          {/* Language toggle */}
          <View className="gap-2">
            <RetroText variant="small" color="amber">
              LANGUAGE
            </RetroText>
            <View className="flex-row gap-2">
              <RetroButton
                buttonStyle="standard"
                size="sm"
                variant={language === 'sub' ? 'primary' : 'secondary'}
                onPress={() => setLanguage('sub')}
              >
                Subtitle
              </RetroButton>
              <RetroButton
                buttonStyle="standard"
                size="sm"
                variant={language === 'dub' ? 'primary' : 'secondary'}
                onPress={() => setLanguage('dub')}
              >
                Dub
              </RetroButton>
            </View>
          </View>

          {/* Episode selector */}
          {episodes.length > 0 ? (
            <EpisodeList
              episodes={episodes}
              onSelectEpisode={handleSelectEpisode}
              selectedEpisodeId={selectedEpisode}
              testID="episode-list"
            />
          ) : null}
        </View>
      </ScrollView>
    </TVFrame>
  );
}
