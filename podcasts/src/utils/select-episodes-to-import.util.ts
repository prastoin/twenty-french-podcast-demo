import { type RssEpisode } from 'src/types/rss-episode';
import { normalizeForMatch } from 'src/utils/normalize-for-match.util';

const TEASER_TITLE_PATTERN =
  /^\s*\[(extrait|snippet|extract|teaser|bande-annonce)\]/i;
const MAX_MATCHES_PER_KEYWORD = 6;

// Recent episodes keep the feed fresh; keyword matches pull in older episodes
// featuring people the workspace tracks, so cross-podcast history shows up.
export const selectEpisodesToImport = ({
  episodes,
  maxRecentEpisodes,
  trackedKeywords,
}: {
  episodes: RssEpisode[];
  maxRecentEpisodes: number;
  trackedKeywords: string[];
}): RssEpisode[] => {
  const candidates = episodes
    .filter((episode) => !TEASER_TITLE_PATTERN.test(episode.title))
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''));

  // Capped per keyword so a prolific name cannot crowd out the other tracked ones.
  const keywordMatches = trackedKeywords.flatMap((keyword) => {
    const normalizedKeyword = normalizeForMatch(keyword);

    return candidates
      .filter((episode) =>
        normalizeForMatch(`${episode.title} ${episode.showNotes}`).includes(
          normalizedKeyword,
        ),
      )
      .slice(0, MAX_MATCHES_PER_KEYWORD);
  });

  const selectedGuids = new Set<string>();

  return [...candidates.slice(0, maxRecentEpisodes), ...keywordMatches].filter(
    (episode) => {
      if (selectedGuids.has(episode.guid)) {
        return false;
      }

      selectedGuids.add(episode.guid);

      return true;
    },
  );
};
