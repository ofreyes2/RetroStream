import { Anime } from '@/store/useFavoritesStore';

// AniList GraphQL endpoint
const ANILIST_API = 'https://graphql.anilist.co';

interface AniListAnime {
  id: number;
  title: {
    english?: string;
    romaji: string;
  };
  coverImage?: {
    large?: string;
  };
  meanScore?: number;
  episodes?: number;
  description?: string;
  genres?: string[];
  status?: string;
  startDate?: {
    year?: number;
    month?: number;
    day?: number;
  };
}

interface AniListResponse<T> {
  data: T;
}

// Convert AniList data to our Anime type
function convertAniListToAnime(anilistAnime: AniListAnime): Anime {
  const title = anilistAnime.title.english || anilistAnime.title.romaji;
  return {
    id: String(anilistAnime.id),
    title,
    poster: anilistAnime.coverImage?.large,
    rating: anilistAnime.meanScore ? anilistAnime.meanScore / 10 : undefined,
    episodes: anilistAnime.episodes || undefined,
    synopsis: anilistAnime.description
      ? stripHtml(anilistAnime.description)
      : undefined,
    genres: anilistAnime.genres,
    status: anilistAnime.status,
    airingDate:
      anilistAnime.startDate?.year &&
      anilistAnime.startDate?.month &&
      anilistAnime.startDate?.day
        ? `${anilistAnime.startDate.month}/${anilistAnime.startDate.day}/${anilistAnime.startDate.year}`
        : undefined,
  };
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

export async function getTrending(page: number = 1): Promise<Anime[]> {
  try {
    const query = `
      query {
        Page(page: ${page}, perPage: 10) {
          media(type: ANIME, sort: TRENDING_DESC) {
            id
            title {
              english
              romaji
            }
            coverImage {
              large
            }
            meanScore
            episodes
            description
            genres
            status
            startDate {
              year
              month
              day
            }
          }
        }
      }
    `;

    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    const result = (await response.json()) as AniListResponse<{
      Page: { media: AniListAnime[] };
    }>;
    return result.data.Page.media.map(convertAniListToAnime);
  } catch (error) {
    console.error('Error fetching trending anime:', error);
    return [];
  }
}

export async function getPopular(page: number = 1): Promise<Anime[]> {
  try {
    const query = `
      query {
        Page(page: ${page}, perPage: 10) {
          media(type: ANIME, sort: POPULARITY_DESC) {
            id
            title {
              english
              romaji
            }
            coverImage {
              large
            }
            meanScore
            episodes
            description
            genres
            status
            startDate {
              year
              month
              day
            }
          }
        }
      }
    `;

    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    const result = (await response.json()) as AniListResponse<{
      Page: { media: AniListAnime[] };
    }>;
    return result.data.Page.media.map(convertAniListToAnime);
  } catch (error) {
    console.error('Error fetching popular anime:', error);
    return [];
  }
}

export async function getCurrentSeason(): Promise<Anime[]> {
  try {
    const currentDate = new Date();
    const year = currentDate.getFullYear();

    // Determine season
    const month = currentDate.getMonth() + 1;
    let season: 'WINTER' | 'SPRING' | 'SUMMER' | 'FALL';
    if (month <= 3) season = 'WINTER';
    else if (month <= 6) season = 'SPRING';
    else if (month <= 9) season = 'SUMMER';
    else season = 'FALL';

    const query = `
      query {
        Page(page: 1, perPage: 10) {
          media(type: ANIME, season: ${season}, seasonYear: ${year}, status: RELEASING, sort: POPULARITY_DESC) {
            id
            title {
              english
              romaji
            }
            coverImage {
              large
            }
            meanScore
            episodes
            description
            genres
            status
            startDate {
              year
              month
              day
            }
          }
        }
      }
    `;

    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    const result = (await response.json()) as AniListResponse<{
      Page: { media: AniListAnime[] };
    }>;
    return result.data.Page.media.map(convertAniListToAnime);
  } catch (error) {
    console.error('Error fetching current season:', error);
    return [];
  }
}

export async function searchAnime(query: string): Promise<Anime[]> {
  if (!query.trim()) return [];

  try {
    const gqlQuery = `
      query {
        Page(page: 1, perPage: 10) {
          media(type: ANIME, search: "${query.replace(/"/g, '\\"')}", sort: POPULARITY_DESC) {
            id
            title {
              english
              romaji
            }
            coverImage {
              large
            }
            meanScore
            episodes
            description
            genres
            status
            startDate {
              year
              month
              day
            }
          }
        }
      }
    `;

    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: gqlQuery }),
    });

    const result = (await response.json()) as AniListResponse<{
      Page: { media: AniListAnime[] };
    }>;
    return result.data.Page.media.map(convertAniListToAnime);
  } catch (error) {
    console.error('Error searching anime:', error);
    return [];
  }
}

export async function getAnimeDetail(id: string): Promise<Anime | null> {
  try {
    const query = `
      query {
        Media(id: ${id}, type: ANIME) {
          id
          title {
            english
            romaji
          }
          coverImage {
            large
          }
          meanScore
          episodes
          description
          genres
          status
          startDate {
            year
            month
            day
          }
        }
      }
    `;

    const response = await fetch(ANILIST_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });

    const result = (await response.json()) as AniListResponse<{
      Media: AniListAnime;
    }>;
    return convertAniListToAnime(result.data.Media);
  } catch (error) {
    console.error('Error fetching anime detail:', error);
    return null;
  }
}
