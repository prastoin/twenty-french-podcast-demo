import { type DetectSpeakersSummary } from 'src/types/detect-speakers-summary';

export const summarizeDetectionResults = (
  results: DetectSpeakersSummary['results'],
): DetectSpeakersSummary => {
  const countByStatus = (
    status: DetectSpeakersSummary['results'][number]['status'],
  ) => results.filter((result) => result.status === status).length;

  return {
    ok: countByStatus('FAILED') === 0,
    detectedCount: countByStatus('DETECTED'),
    noneFoundCount: countByStatus('NONE_FOUND'),
    failedCount: countByStatus('FAILED'),
    results,
  };
};
