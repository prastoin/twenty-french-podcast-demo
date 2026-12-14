export type EpisodeOverview = {
  id: string;
  title: string | null;
  publishedAt: string | null;
  durationMinutes: number | null;
  audioUrl: string | null;
  speakerStatus:
    | 'PENDING'
    | 'DETECTING'
    | 'DETECTED'
    | 'NONE_FOUND'
    | 'FAILED'
    | null;
  podcast: {
    id: string;
    name: string | null;
    coverImageUrl: string | null;
  } | null;
};
