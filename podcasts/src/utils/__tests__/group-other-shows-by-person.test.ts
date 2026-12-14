import { describe, expect, it } from 'vitest';

import { buildAppearance } from 'src/utils/__tests__/fixtures';
import { groupOtherShowsByPerson } from 'src/utils/group-other-shows-by-person.util';

describe('groupOtherShowsByPerson', () => {
  it('lists the other shows of each speaker, ignoring the current episode', () => {
    const otherShows = groupOtherShowsByPerson({
      currentEpisodeId: 'current',
      appearances: [
        buildAppearance({
          id: 'a1',
          personId: 'quentin',
          episodeId: 'current',
          podcastId: 'ifttd',
        }),
        buildAppearance({
          id: 'a2',
          personId: 'quentin',
          episodeId: 'e2',
          podcastId: 'underscore',
        }),
        buildAppearance({
          id: 'a3',
          personId: 'quentin',
          episodeId: 'e3',
          podcastId: 'underscore',
        }),
      ],
    });

    expect(
      otherShows.quentin.map(({ podcastId, appearancesCount }) => [
        podcastId,
        appearancesCount,
      ]),
    ).toEqual([['underscore', 2]]);
  });
});
