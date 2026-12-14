import { describe, expect, it } from 'vitest';

import { type RssEpisode } from 'src/types/rss-episode';
import { selectEpisodesToImport } from 'src/utils/select-episodes-to-import.util';

const episode = (
  guid: string,
  publishedAt: string,
  title = guid,
  showNotes = '',
): RssEpisode => ({
  guid,
  title,
  publishedAt,
  showNotes,
  durationMinutes: null,
  audioUrl: null,
  pageUrl: null,
});

describe('selectEpisodesToImport', () => {
  const episodes = [
    episode('old-match', '2020-01-01', 'Old one', 'Ancien de Decathlon'),
    episode('recent-1', '2026-10-01'),
    episode('teaser', '2026-10-03', '[EXTRAIT] - Teaser'),
    episode('recent-2', '2026-10-02'),
    episode('old', '2019-01-01'),
  ];

  it('keeps the latest episodes, skipping teasers', () => {
    const selected = selectEpisodesToImport({
      episodes,
      maxRecentEpisodes: 2,
      trackedKeywords: [],
    });

    expect(selected.map(({ guid }) => guid)).toEqual(['recent-2', 'recent-1']);
  });

  it('adds older episodes matching a tracked keyword, accent-insensitively', () => {
    const selected = selectEpisodesToImport({
      episodes,
      maxRecentEpisodes: 1,
      trackedKeywords: ['Décathlon'],
    });

    expect(selected.map(({ guid }) => guid)).toEqual(['recent-2', 'old-match']);
  });

  it('caps matches per keyword so every tracked name gets episodes', () => {
    const prolific = Array.from({ length: 10 }, (_, index) =>
      episode(
        `luc-${index}`,
        `2024-01-${String(index + 10)}`,
        `Luc Julia ${index}`,
      ),
    );
    const selected = selectEpisodesToImport({
      episodes: [...prolific, episode('other', '2020-01-01', 'Décathlon')],
      maxRecentEpisodes: 0,
      trackedKeywords: ['Luc Julia', 'Décathlon'],
    });

    expect(selected).toHaveLength(7);
    expect(selected.map(({ guid }) => guid)).toContain('other');
  });

  it('does not duplicate an episode that is both recent and matching', () => {
    const selected = selectEpisodesToImport({
      episodes,
      maxRecentEpisodes: 5,
      trackedKeywords: ['decathlon'],
    });

    expect(new Set(selected.map(({ guid }) => guid)).size).toBe(
      selected.length,
    );
  });
});
