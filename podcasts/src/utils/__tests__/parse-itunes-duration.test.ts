import { describe, expect, it } from 'vitest';

import { parseItunesDurationToMinutes } from 'src/utils/parse-itunes-duration.util';

describe('parseItunesDurationToMinutes', () => {
  it.each([
    ['3725', 62],
    ['1:02:05', 62],
    ['62:05', 62],
    ['00:16:12', 16],
  ])('parses %s', (duration, minutes) => {
    expect(parseItunesDurationToMinutes(duration)).toBe(minutes);
  });

  it.each([null, '', 'n/a'])('returns null for %s', (duration) => {
    expect(parseItunesDurationToMinutes(duration)).toBeNull();
  });
});
