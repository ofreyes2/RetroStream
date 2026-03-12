// Aniwatch API service
// This service communicates with the Aniwatch API for streaming sources
// Base URL is configurable via useSettingsStore

export interface AnimeSearchResult {
  id: string;
  name: string;
  poster?: string;
  description?: string;
  type?: string;
}

export interface Episode {
  episodeId: string;
  number: number;
  title?: string;
  airDate?: string;
  isFiller?: boolean;
}

export interface StreamUrl {
  url: string;
  quality: string;
  source: string;
}

/**
 * Search for anime on Aniwatch
 */
export async function searchAnime(
  query: string,
  baseUrl: string
): Promise<AnimeSearchResult[]> {
  if (!query.trim()) return [];

  try {
    const response = await fetch(`${baseUrl}/api/anime/search?q=${encodeURIComponent(query)}`);

    if (!response.ok) {
      console.warn(`Aniwatch search failed with status ${response.status}`);
      return [];
    }

    const data = (await response.json()) as { results?: AnimeSearchResult[] };
    return data.results ?? [];
  } catch (error) {
    console.error('Error searching Aniwatch:', error);
    return [];
  }
}

/**
 * Get episodes for an anime
 */
export async function getEpisodes(
  animeId: string,
  baseUrl: string
): Promise<Episode[]> {
  try {
    const response = await fetch(
      `${baseUrl}/api/anime/${encodeURIComponent(animeId)}/episodes`
    );

    if (!response.ok) {
      console.warn(`Failed to fetch episodes with status ${response.status}`);
      return [];
    }

    const data = (await response.json()) as { episodes?: Episode[] };
    return data.episodes ?? [];
  } catch (error) {
    console.error('Error fetching episodes:', error);
    return [];
  }
}

/**
 * Get streaming URL for an episode
 */
export async function getStreamUrl(
  episodeId: string,
  baseUrl: string
): Promise<string | null> {
  try {
    const response = await fetch(
      `${baseUrl}/api/episode/${encodeURIComponent(episodeId)}/sources`
    );

    if (!response.ok) {
      console.warn(`Failed to fetch stream URL with status ${response.status}`);
      return null;
    }

    const data = (await response.json()) as { sources?: StreamUrl[] };
    const sources = data.sources ?? [];

    // Try to find HLS source, fallback to first available
    const hlsSource = sources.find((s) => s.source?.toLowerCase().includes('hls'));
    return hlsSource?.url ?? sources[0]?.url ?? null;
  } catch (error) {
    console.error('Error fetching stream URL:', error);
    return null;
  }
}
