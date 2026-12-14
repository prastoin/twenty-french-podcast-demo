export type RssEpisode = {
  guid: string;
  title: string;
  publishedAt: string | null;
  durationMinutes: number | null;
  audioUrl: string | null;
  pageUrl: string | null;
  showNotes: string;
};
