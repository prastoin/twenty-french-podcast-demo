import { describe, expect, it } from 'vitest';

import { buildAppearanceSearchFilter } from 'src/utils/build-appearance-search-filter.util';

describe('buildAppearanceSearchFilter', () => {
  it('matches every name token on first or last name, plus company and podcasts', () => {
    expect(
      buildAppearanceSearchFilter({
        personName: 'Quentin Adam',
        companyName: ' Clever ',
        podcastIds: ['p1'],
      }),
    ).toEqual({
      and: [
        {
          or: [
            { person: { name: { firstName: { ilike: '%Quentin%' } } } },
            { person: { name: { lastName: { ilike: '%Quentin%' } } } },
          ],
        },
        {
          or: [
            { person: { name: { firstName: { ilike: '%Adam%' } } } },
            { person: { name: { lastName: { ilike: '%Adam%' } } } },
          ],
        },
        { company: { name: { ilike: '%Clever%' } } },
        { podcastId: { in: ['p1'] } },
      ],
    });
  });
});
