import { CoreApiClient } from 'twenty-client-sdk/core';

import { fetchFeedXml } from 'src/rss-client/fetch-feed-xml';
import { type Edge } from 'src/types/edge';
import { parseRssFeed } from 'src/utils/parse-rss-feed.util';
import { readImportSettings } from 'src/utils/read-import-settings.util';
import { selectEpisodesToImport } from 'src/utils/select-episodes-to-import.util';

type ImportPodcastFeedResult = {
  podcastId: string;
  status: 'IMPORTED' | 'FAILED' | 'SKIPPED';
  createdEpisodesCount: number;
  message: string;
};

export const importPodcastFeed = async (
  podcastId: string,
): Promise<ImportPodcastFeedResult> => {
  const client = new CoreApiClient();

  const { podcast } = await client.query({
    podcast: {
      __args: { filter: { id: { eq: podcastId } } },
      id: true,
      name: true,
      feedUrl: true,
      author: true,
      description: true,
      coverImageUrl: true,
      website: { primaryLinkUrl: true },
    },
  });

  const feedUrl = podcast?.feedUrl?.trim();

  if (podcast === undefined || podcast === null || !feedUrl) {
    return {
      podcastId,
      status: 'SKIPPED',
      createdEpisodesCount: 0,
      message: 'No RSS feed URL',
    };
  }

  const updatePodcast = (data: Record<string, unknown>) =>
    client.mutation({
      updatePodcast: { __args: { id: podcastId, data }, id: true },
    });

  await updatePodcast({ importStatus: 'IMPORTING', importMessage: null });

  try {
    const feed = parseRssFeed(await fetchFeedXml(feedUrl));
    const selectedEpisodes = selectEpisodesToImport({
      episodes: feed.episodes,
      ...readImportSettings(),
    });

    const { episodes: existingEpisodes } = await client.query({
      episodes: {
        __args: {
          filter: {
            podcastId: { eq: podcastId },
            guid: { in: selectedEpisodes.map((episode) => episode.guid) },
          },
          first: 200,
        },
        edges: { node: { guid: true } },
      },
    });

    const existingGuids = new Set(
      existingEpisodes?.edges.map(
        (edge: Edge<{ guid?: string | null }>) => edge.node.guid,
      ) ?? [],
    );
    const newEpisodes = selectedEpisodes.filter(
      (episode) => !existingGuids.has(episode.guid),
    );

    if (newEpisodes.length > 0) {
      await client.mutation({
        createEpisodes: {
          __args: {
            data: newEpisodes.map((episode) => ({
              podcastId,
              title: episode.title,
              guid: episode.guid,
              publishedAt: episode.publishedAt,
              durationMinutes: episode.durationMinutes,
              audioUrl: episode.audioUrl,
              showNotes: episode.showNotes,
              episodePage:
                episode.pageUrl !== null
                  ? { primaryLinkUrl: episode.pageUrl }
                  : undefined,
            })),
          },
          id: true,
        },
      });
    }

    const message = `${newEpisodes.length} new episodes imported (${feed.episodes.length} in feed)`;

    await updatePodcast({
      name: podcast.name || feed.title,
      author: podcast.author || feed.author,
      description: podcast.description || feed.description.slice(0, 1000),
      coverImageUrl: podcast.coverImageUrl || feed.imageUrl,
      ...(podcast.website?.primaryLinkUrl || feed.websiteUrl === null
        ? {}
        : { website: { primaryLinkUrl: feed.websiteUrl } }),
      importStatus: 'IMPORTED',
      lastImportedAt: new Date().toISOString(),
      importMessage: message,
    });

    return {
      podcastId,
      status: 'IMPORTED',
      createdEpisodesCount: newEpisodes.length,
      message,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    await updatePodcast({ importStatus: 'FAILED', importMessage: message });

    return { podcastId, status: 'FAILED', createdEpisodesCount: 0, message };
  }
};
