type PersonSummary = {
  id: string;
  name: { firstName: string | null; lastName: string | null } | null;
  avatarUrl: string | null;
};

export type AppearanceDetails = {
  id: string;
  speakerRole: 'HOST' | 'GUEST' | null;
  jobTitle: string | null;
  topic: string | null;
  publishedAt: string | null;
  person: PersonSummary | null;
  company: { id: string; name: string | null } | null;
  episode: {
    id: string;
    title: string | null;
    publishedAt: string | null;
    durationMinutes: number | null;
    audioUrl: string | null;
    episodePage: { primaryLinkUrl: string | null } | null;
    podcast: {
      id: string;
      name: string | null;
      coverImageUrl: string | null;
    } | null;
    speakers: Array<{
      speakerRole: 'HOST' | 'GUEST' | null;
      person: PersonSummary | null;
    }>;
  } | null;
};
