import React from 'react';
import { View, ScrollView, Pressable, Text } from 'react-native';
import { RetroText } from './RetroText';

export interface EpisodeInfo {
  episodeId: string;
  number: number;
  title?: string;
  watched?: boolean;
  progress?: number; // 0-1 (percentage watched)
}

interface EpisodeListProps {
  episodes: EpisodeInfo[];
  onSelectEpisode: (episodeId: string, episodeNumber: number) => void;
  selectedEpisodeId?: string;
  testID?: string;
}

/**
 * EpisodeList - Horizontal scrollable list styled as program schedule
 * Shows episode numbers with watch progress and selection state
 */
export function EpisodeList({
  episodes,
  onSelectEpisode,
  selectedEpisodeId,
  testID,
}: EpisodeListProps) {
  if (!episodes || episodes.length === 0) {
    return (
      <View className="h-16 items-center justify-center bg-slate-900 rounded-lg">
        <RetroText variant="caption" color="amber">
          No episodes available
        </RetroText>
      </View>
    );
  }

  return (
    <View testID={testID}>
      <View className="mb-2">
        <RetroText variant="caption" color="amber">
          SELECT EPISODE
        </RetroText>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="gap-2"
        contentContainerStyle={{ gap: 8, paddingHorizontal: 4 }}
        style={{ flexGrow: 0 }}
      >
        {episodes.map((episode) => {
          const isSelected = selectedEpisodeId === episode.episodeId;
          return (
            <Pressable
              key={episode.episodeId}
              onPress={() => onSelectEpisode(episode.episodeId, episode.number)}
              className={`rounded-lg p-3 min-w-16 items-center justify-center active:opacity-70 ${
                isSelected
                  ? 'bg-amber-700 border-2 border-amber-500'
                  : 'bg-slate-800 border border-slate-700'
              }`}
            >
              {/* Episode number in LED red */}
              <RetroText
                variant="body"
                color={isSelected ? 'white' : 'red'}
                className="font-bold text-base"
              >
                {episode.number}
              </RetroText>

              {/* Watch progress indicator */}
              {episode.progress ? (
                <View className="w-full h-1 bg-slate-700 rounded mt-2 overflow-hidden">
                  <View
                    className="h-full bg-green-500"
                    style={{ width: `${(episode.progress ?? 0) * 100}%` }}
                  />
                </View>
              ) : null}

              {/* Watched indicator */}
              {episode.watched ? (
                <Text className="text-xs text-green-500 mt-1">✓</Text>
              ) : null}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
