import { CoreApiClient } from 'twenty-client-sdk/core';

import { type NetworkAppearance } from 'src/types/network-appearance';
import { formatPersonName } from 'src/utils/format-person-name.util';

const PAGE_SIZE = 200;
const MAX_PAGES = 10;

export const fetchNetworkAppearances = async (): Promise<
  NetworkAppearance[]
> => {
  const client = new CoreApiClient();
  const appearances: NetworkAppearance[] = [];
  let after: string | undefined;

  for (let page = 0; page < MAX_PAGES; page++) {
    const { appearances: connection } = await client.query({
      appearances: {
        __args: { first: PAGE_SIZE, ...(after !== undefined ? { after } : {}) },
        edges: {
          node: {
            person: {
              id: true,
              name: { firstName: true, lastName: true },
              avatarUrl: true,
            },
            company: { name: true },
            podcast: { id: true, name: true, coverImageUrl: true },
          },
        },
        pageInfo: { hasNextPage: true, endCursor: true },
      },
    });

    for (const { node } of connection?.edges ?? []) {
      const podcast = node.podcast;

      if (!node.person || !podcast) {
        continue;
      }

      appearances.push({
        personId: node.person.id,
        personName: formatPersonName(node.person.name),
        avatarUrl: node.person.avatarUrl || null,
        companyName: node.company?.name ?? null,
        podcastId: podcast.id,
        podcastName: podcast.name ?? 'Podcast',
        podcastCoverImageUrl: podcast.coverImageUrl ?? null,
      });
    }

    if (!connection?.pageInfo?.hasNextPage || !connection.pageInfo.endCursor) {
      break;
    }

    after = connection.pageInfo.endCursor;
  }

  return appearances;
};
