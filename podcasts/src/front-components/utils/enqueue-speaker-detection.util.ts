import { CoreApiClient } from 'twenty-client-sdk/core';
import { MetadataApiClient } from 'twenty-client-sdk/metadata';

import { DETECT_SPEAKERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

// One background job for all episodes: detect-speakers processes them sequentially.
export const enqueueSpeakerDetection = async (
  episodeIds: string[],
): Promise<void> => {
  await new CoreApiClient().mutation({
    updateEpisodes: {
      __args: {
        filter: { id: { in: episodeIds } },
        data: { speakerStatus: 'PENDING' },
      },
      id: true,
    },
  });

  const { enqueueJobs } = await new MetadataApiClient().mutation({
    enqueueJobs: {
      __args: {
        input: {
          logicFunctionUniversalIdentifier:
            DETECT_SPEAKERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
          jobs: [{ payload: { records: episodeIds.map((id) => ({ id })) } }],
        },
      },
      enqueued: true,
    },
  });

  if (enqueueJobs?.enqueued !== true) {
    throw new Error('Speaker detection could not be started');
  }
};
