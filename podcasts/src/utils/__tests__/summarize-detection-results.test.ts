import { describe, expect, it } from 'vitest';

import { summarizeDetectionResults } from 'src/utils/summarize-detection-results.util';

describe('summarizeDetectionResults', () => {
  it('counts each status and flags failures', () => {
    expect(
      summarizeDetectionResults([
        { id: '1', status: 'DETECTED', linkedPeopleCount: 2 },
        { id: '2', status: 'NONE_FOUND', linkedPeopleCount: 0 },
        { id: '3', status: 'FAILED', linkedPeopleCount: 0, error: 'boom' },
      ]),
    ).toMatchObject({
      ok: false,
      detectedCount: 1,
      noneFoundCount: 1,
      failedCount: 1,
    });
  });
});
