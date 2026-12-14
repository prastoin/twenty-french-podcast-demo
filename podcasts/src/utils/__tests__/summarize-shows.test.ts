import { describe, expect, it } from 'vitest';

import { buildAppearance } from 'src/utils/__tests__/fixtures';
import { summarizeShows } from 'src/utils/summarize-shows.util';

describe('summarizeShows', () => {
  it('counts appearances per show, most frequent first', () => {
    const shows = summarizeShows([
      buildAppearance({
        id: 'a1',
        personId: 'p1',
        episodeId: 'e1',
        podcastId: 'gdiy',
      }),
      buildAppearance({
        id: 'a2',
        personId: 'p1',
        episodeId: 'e2',
        podcastId: 'ifttd',
      }),
      buildAppearance({
        id: 'a3',
        personId: 'p1',
        episodeId: 'e3',
        podcastId: 'ifttd',
      }),
    ]);

    expect(
      shows.map(({ podcastId, appearancesCount }) => [
        podcastId,
        appearancesCount,
      ]),
    ).toEqual([
      ['ifttd', 2],
      ['gdiy', 1],
    ]);
  });
});
