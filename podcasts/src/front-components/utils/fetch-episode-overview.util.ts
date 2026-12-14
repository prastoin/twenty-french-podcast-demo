import { CoreApiClient } from 'twenty-client-sdk/core';

import { type EpisodeOverview } from 'src/types/episode-overview';

export const fetchEpisodeOverview = async (
  episodeId: string,
): Promise<EpisodeOverview | null> => {
  const { episode } = await new CoreApiClient().query({
    episode: {
      __args: { filter: { id: { eq: episodeId } } },
      id: true,
      title: true,
      publishedAt: true,
      durationMinutes: true,
      audioUrl: true,
      speakerStatus: true,
      podcast: { id: true, name: true, coverImageUrl: true },
    },
  });

  return episode
    ? ({ ...episode, audioUrl: episode.audioUrl || null } as EpisodeOverview)
    : null;
};
