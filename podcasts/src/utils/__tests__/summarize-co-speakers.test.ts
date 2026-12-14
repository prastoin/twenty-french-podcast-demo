import { describe, expect, it } from 'vitest';

import { buildAppearance } from 'src/utils/__tests__/fixtures';
import { summarizeCoSpeakers } from 'src/utils/summarize-co-speakers.util';

describe('summarizeCoSpeakers', () => {
  it('counts shared episodes and excludes the person themself', () => {
    const coSpeakers = summarizeCoSpeakers(
      [
        buildAppearance({
          id: 'a1',
          personId: 'me',
          episodeId: 'e1',
          podcastId: 'p',
          speakerPersonIds: ['me', 'host'],
        }),
        buildAppearance({
          id: 'a2',
          personId: 'me',
          episodeId: 'e2',
          podcastId: 'p',
          speakerPersonIds: ['me', 'host', 'guest'],
        }),
      ],
      ['me'],
    );

    expect(
      coSpeakers.map(({ personId, sharedEpisodesCount }) => [
        personId,
        sharedEpisodesCount,
      ]),
    ).toEqual([
      ['host', 2],
      ['guest', 1],
    ]);
  });
});
