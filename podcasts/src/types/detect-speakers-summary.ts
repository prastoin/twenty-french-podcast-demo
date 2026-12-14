export type DetectSpeakersSummary = {
  ok: boolean;
  detectedCount: number;
  noneFoundCount: number;
  failedCount: number;
  results: Array<{
    id: string;
    status: 'DETECTED' | 'NONE_FOUND' | 'FAILED';
    linkedPeopleCount: number;
    error?: string;
  }>;
};
