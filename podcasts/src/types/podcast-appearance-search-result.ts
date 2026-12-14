export type PodcastAppearanceSearchResult = {
  query: {
    personName: string | null;
    companyName: string | null;
    podcastName: string | null;
  };
  totalCount: number;
  showsCount: number;
  appearances: Array<{
    appearanceId: string;
    personId: string | null;
    personName: string;
    role: 'HOST' | 'GUEST' | null;
    jobTitle: string | null;
    companyName: string | null;
    podcastName: string | null;
    podcastCoverImageUrl: string | null;
    episodeId: string | null;
    episodeTitle: string | null;
    episodeUrl: string | null;
    publishedAt: string | null;
    topic: string | null;
  }>;
};
