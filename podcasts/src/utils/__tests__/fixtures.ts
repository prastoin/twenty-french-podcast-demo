import { type AppearanceDetails } from 'src/types/appearance-details';

export const buildAppearance = ({
  id,
  personId,
  episodeId,
  podcastId,
  speakerPersonIds = [],
}: {
  id: string;
  personId: string;
  episodeId: string;
  podcastId: string;
  speakerPersonIds?: string[];
}): AppearanceDetails => ({
  id,
  speakerRole: 'GUEST',
  jobTitle: null,
  topic: null,
  publishedAt: null,
  person: {
    id: personId,
    name: { firstName: personId, lastName: 'X' },
    avatarUrl: null,
  },
  company: null,
  episode: {
    id: episodeId,
    title: episodeId,
    publishedAt: null,
    durationMinutes: null,
    audioUrl: null,
    episodePage: null,
    podcast: { id: podcastId, name: podcastId, coverImageUrl: null },
    speakers: speakerPersonIds.map((speakerId) => ({
      speakerRole: 'GUEST',
      person: {
        id: speakerId,
        name: { firstName: speakerId, lastName: 'X' },
        avatarUrl: null,
      },
    })),
  },
});
