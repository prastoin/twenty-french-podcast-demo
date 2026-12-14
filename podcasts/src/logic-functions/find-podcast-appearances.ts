import { CoreApiClient } from 'twenty-client-sdk/core';
import { defineLogicFunction } from 'twenty-sdk/define';

import {
  APPEARANCES_TOOL_CARD_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  FIND_PODCAST_APPEARANCES_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';
import { type Edge } from 'src/types/edge';
import { type PodcastAppearanceSearchResult } from 'src/types/podcast-appearance-search-result';
import { buildAppearanceSearchFilter } from 'src/utils/build-appearance-search-filter.util';
import { formatPersonName } from 'src/utils/format-person-name.util';

const MAX_RESULTS = 25;

type FoundAppearance = {
  id: string;
  speakerRole?: string | null;
  jobTitle?: string | null;
  topic?: string | null;
  publishedAt?: string | null;
  person?: {
    id: string;
    name?: { firstName?: string | null; lastName?: string | null } | null;
  } | null;
  company?: { name?: string | null } | null;
  podcast?: {
    id: string;
    name?: string | null;
    coverImageUrl?: string | null;
  } | null;
  episode?: {
    id: string;
    title?: string | null;
    episodePage?: { primaryLinkUrl?: string | null } | null;
  } | null;
};

const toNullableString = (value: unknown) =>
  typeof value === 'string' && value.trim() !== '' ? value.trim() : null;

const handler = async (input: {
  personName?: string;
  companyName?: string;
  podcastName?: string;
}): Promise<PodcastAppearanceSearchResult> => {
  const query = {
    personName: toNullableString(input.personName),
    companyName: toNullableString(input.companyName),
    podcastName: toNullableString(input.podcastName),
  };

  if (
    query.personName === null &&
    query.companyName === null &&
    query.podcastName === null
  ) {
    throw new Error('Provide a personName, companyName or podcastName');
  }

  const client = new CoreApiClient();

  const podcastIds =
    query.podcastName === null
      ? null
      : ((
          await client.query({
            podcasts: {
              __args: {
                filter: { name: { ilike: `%${query.podcastName}%` } },
                first: 20,
              },
              edges: { node: { id: true } },
            },
          })
        ).podcasts?.edges.map((edge: Edge<{ id: string }>) => edge.node.id) ??
        []);

  const { appearances } = await client.query({
    appearances: {
      __args: {
        filter: buildAppearanceSearchFilter({ ...query, podcastIds }),
        orderBy: [{ publishedAt: 'DescNullsLast' }],
        first: MAX_RESULTS,
      },
      totalCount: true,
      edges: {
        node: {
          id: true,
          speakerRole: true,
          jobTitle: true,
          topic: true,
          publishedAt: true,
          person: { id: true, name: { firstName: true, lastName: true } },
          company: { name: true },
          podcast: { id: true, name: true, coverImageUrl: true },
          episode: {
            id: true,
            title: true,
            episodePage: { primaryLinkUrl: true },
          },
        },
      },
    },
  });

  const nodes: FoundAppearance[] =
    appearances?.edges.map((edge: Edge<FoundAppearance>) => edge.node) ?? [];

  return {
    query,
    totalCount: appearances?.totalCount ?? nodes.length,
    showsCount: new Set(nodes.map((node) => node.podcast?.id)).size,
    appearances: nodes.map((node) => ({
      appearanceId: node.id,
      personId: node.person?.id ?? null,
      personName: formatPersonName(node.person?.name),
      role: (node.speakerRole ?? null) as 'HOST' | 'GUEST' | null,
      jobTitle: node.jobTitle || null,
      companyName: node.company?.name ?? null,
      podcastName: node.podcast?.name ?? null,
      podcastCoverImageUrl: node.podcast?.coverImageUrl || null,
      episodeId: node.episode?.id ?? null,
      episodeTitle: node.episode?.title ?? null,
      episodeUrl: node.episode?.episodePage?.primaryLinkUrl || null,
      publishedAt: node.publishedAt ?? null,
      topic: node.topic || null,
    })),
  };
};

export default defineLogicFunction({
  universalIdentifier:
    FIND_PODCAST_APPEARANCES_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'find-podcast-appearances',
  description:
    'Finds the podcast episodes where a person, the people of a company, or the guests of a show spoke. ' +
    'Returns each appearance with episode, show, air date, role, job title at the time and topic.',
  timeoutSeconds: 30,
  handler,
  toolTriggerSettings: {
    inputSchema: {
      type: 'object',
      properties: {
        personName: {
          type: 'string',
          description:
            'Full or partial name of the speaker, e.g. "Quentin Adam"',
        },
        companyName: {
          type: 'string',
          description:
            'Company the speakers worked for at the time, e.g. "Clever Cloud"',
        },
        podcastName: {
          type: 'string',
          description: 'Podcast show name, e.g. "IFTTD"',
        },
      },
    },
    frontComponentUniversalIdentifier:
      APPEARANCES_TOOL_CARD_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  },
});
