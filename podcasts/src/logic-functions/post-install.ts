import { CoreApiClient } from 'twenty-client-sdk/core';
import { definePostInstallLogicFunction } from 'twenty-sdk/define';

import {
  SEED_MANUAL_PODCAST,
  SEED_PODCAST_FEEDS,
} from 'src/constants/seed-podcasts';
import { POST_INSTALL_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { type Edge } from 'src/types/edge';

type ExistingPodcast = {
  id: string;
  name?: string | null;
  feedUrl?: string | null;
};

// Creating a podcast with a feed URL is enough: on-podcast-created imports it.
const handler = async () => {
  const client = new CoreApiClient();

  const { podcasts } = await client.query({
    podcasts: {
      __args: { first: 200 },
      edges: { node: { id: true, name: true, feedUrl: true } },
    },
  });

  const existingPodcasts: ExistingPodcast[] =
    podcasts?.edges.map((edge: Edge<ExistingPodcast>) => edge.node) ?? [];
  const existingFeedUrls = new Set(
    existingPodcasts.map((podcast) => podcast.feedUrl),
  );

  const missingFeedUrls = SEED_PODCAST_FEEDS.filter(
    (feedUrl) => !existingFeedUrls.has(feedUrl),
  );

  if (missingFeedUrls.length > 0) {
    await client.mutation({
      createPodcasts: {
        __args: { data: missingFeedUrls.map((feedUrl) => ({ feedUrl })) },
        id: true,
      },
    });
  }

  const hasManualPodcast = existingPodcasts.some(
    (podcast) => podcast.name === SEED_MANUAL_PODCAST.name,
  );

  if (!hasManualPodcast) {
    const { createPodcast } = await client.mutation({
      createPodcast: {
        __args: {
          data: {
            name: SEED_MANUAL_PODCAST.name,
            description: SEED_MANUAL_PODCAST.description,
            coverImageUrl: SEED_MANUAL_PODCAST.coverImageUrl,
            importStatus: 'IMPORTED',
            importMessage: 'Episodes are added by hand',
          },
        },
        id: true,
      },
    });

    const { episode } = SEED_MANUAL_PODCAST;

    await client.mutation({
      createEpisode: {
        __args: {
          data: {
            podcastId: createPodcast?.id,
            title: episode.title,
            showNotes: episode.showNotes,
            episodePage: {
              primaryLinkUrl: episode.youtubeUrl,
              primaryLinkLabel: 'YouTube',
            },
          },
        },
        id: true,
      },
    });
  }

  return {
    createdFeedPodcastsCount: missingFeedUrls.length,
    createdManualPodcast: !hasManualPodcast,
  };
};

export default definePostInstallLogicFunction({
  universalIdentifier: POST_INSTALL_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'post-install',
  description:
    'Seeds French tech podcasts so the workspace has data on first open',
  timeoutSeconds: 60,
  handler,
});
