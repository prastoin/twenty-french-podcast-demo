import { parseKeywords } from 'src/utils/parse-keywords.util';

const DEFAULT_MAX_RECENT_EPISODES = 8;

export const readImportSettings = (): {
  maxRecentEpisodes: number;
  trackedKeywords: string[];
} => {
  const maxRecentEpisodes = Number(process.env.MAX_RECENT_EPISODES);

  return {
    maxRecentEpisodes:
      Number.isInteger(maxRecentEpisodes) && maxRecentEpisodes >= 0
        ? maxRecentEpisodes
        : DEFAULT_MAX_RECENT_EPISODES,
    trackedKeywords: parseKeywords(process.env.TRACKED_KEYWORDS),
  };
};
