import { CoreApiClient } from 'twenty-client-sdk/core';

import { type AppearanceDetails } from 'src/types/appearance-details';
import { type Edge } from 'src/types/edge';

type AppearanceFilter =
  | { personId: string }
  | { companyId: string }
  | { podcastId: string }
  | { episodeId: string }
  | { appearanceId: string }
  | { personIds: string[] };

const PERSON_SELECTION = {
  id: true,
  name: { firstName: true, lastName: true },
  avatarUrl: true,
} as const;

type RawPerson = {
  id: string;
  name?: { firstName?: string; lastName?: string } | null;
  avatarUrl?: string | null;
};

type RawAppearance = {
  id: string;
  speakerRole?: string | null;
  jobTitle?: string | null;
  topic?: string | null;
  publishedAt?: string | null;
  person?: RawPerson | null;
  company?: { id: string; name?: string | null } | null;
  podcast?: {
    id: string;
    name?: string | null;
    coverImageUrl?: string | null;
  } | null;
  episode?: {
    id: string;
    title?: string | null;
    publishedAt?: string | null;
    durationMinutes?: number | null;
    audioUrl?: string | null;
    episodePage?: { primaryLinkUrl?: string | null } | null;
  } | null;
};

const toPersonSummary = (
  person: RawPerson | null | undefined,
): AppearanceDetails['person'] =>
  person
    ? {
        id: person.id,
        name: {
          firstName: person.name?.firstName ?? null,
          lastName: person.name?.lastName ?? null,
        },
        avatarUrl: person.avatarUrl || null,
      }
    : null;

const toGraphqlFilter = (filter: AppearanceFilter) => {
  if ('personIds' in filter) {
    return { personId: { in: filter.personIds } };
  }

  if ('appearanceId' in filter) {
    return { id: { eq: filter.appearanceId } };
  }

  if ('personId' in filter) {
    return { personId: { eq: filter.personId } };
  }

  if ('podcastId' in filter) {
    return { podcastId: { eq: filter.podcastId } };
  }

  if ('companyId' in filter) {
    return { companyId: { eq: filter.companyId } };
  }

  return { episodeId: { eq: filter.episodeId } };
};

type SpeakerRow = AppearanceDetails['episode'] extends infer E
  ? E extends { speakers: Array<infer S> }
    ? S
    : never
  : never;

// Many-to-one chains only resolve one hop, so co-speakers come from a second query.
const fetchSpeakersByEpisodeId = async (
  episodeIds: string[],
): Promise<Map<string, SpeakerRow[]>> => {
  const speakersByEpisodeId = new Map<string, SpeakerRow[]>();

  if (episodeIds.length === 0) {
    return speakersByEpisodeId;
  }

  const { appearances } = await new CoreApiClient().query({
    appearances: {
      __args: { filter: { episodeId: { in: episodeIds } }, first: 500 },
      edges: {
        node: { episodeId: true, speakerRole: true, person: PERSON_SELECTION },
      },
    },
  });

  for (const { node } of appearances?.edges ?? []) {
    if (!node.episodeId) {
      continue;
    }

    speakersByEpisodeId.set(node.episodeId, [
      ...(speakersByEpisodeId.get(node.episodeId) ?? []),
      {
        speakerRole: (node.speakerRole ?? null) as SpeakerRow['speakerRole'],
        person: toPersonSummary(node.person),
      },
    ]);
  }

  return speakersByEpisodeId;
};

export const fetchAppearances = async (
  filter: AppearanceFilter,
  first = 200,
  { withCoSpeakers = true }: { withCoSpeakers?: boolean } = {},
): Promise<AppearanceDetails[]> => {
  const { appearances } = await new CoreApiClient().query({
    appearances: {
      __args: {
        filter: toGraphqlFilter(filter),
        orderBy: [{ publishedAt: 'DescNullsLast' }],
        first,
      },
      edges: {
        node: {
          id: true,
          speakerRole: true,
          jobTitle: true,
          topic: true,
          publishedAt: true,
          person: PERSON_SELECTION,
          company: { id: true, name: true },
          podcast: { id: true, name: true, coverImageUrl: true },
          episode: {
            id: true,
            title: true,
            publishedAt: true,
            durationMinutes: true,
            audioUrl: true,
            episodePage: { primaryLinkUrl: true },
          },
        },
      },
    },
  });

  const nodes: RawAppearance[] =
    appearances?.edges.map((edge: Edge<RawAppearance>) => edge.node) ?? [];
  const speakersByEpisodeId = withCoSpeakers
    ? await fetchSpeakersByEpisodeId([
        ...new Set(
          nodes
            .map((node) => node.episode?.id)
            .filter((id): id is string => !!id),
        ),
      ])
    : new Map<string, SpeakerRow[]>();

  return nodes.map((node) => ({
    id: node.id,
    speakerRole: (node.speakerRole ?? null) as AppearanceDetails['speakerRole'],
    jobTitle: node.jobTitle || null,
    topic: node.topic || null,
    publishedAt: node.publishedAt ?? null,
    person: toPersonSummary(node.person),
    company: node.company ?? null,
    episode:
      node.episode === null || node.episode === undefined
        ? null
        : {
            id: node.episode.id,
            title: node.episode.title ?? null,
            publishedAt: node.episode.publishedAt ?? null,
            durationMinutes: node.episode.durationMinutes ?? null,
            audioUrl: node.episode.audioUrl || null,
            episodePage: node.episode.episodePage ?? null,
            podcast: node.podcast ?? null,
            speakers: speakersByEpisodeId.get(node.episode.id) ?? [],
          },
  })) as AppearanceDetails[];
};
