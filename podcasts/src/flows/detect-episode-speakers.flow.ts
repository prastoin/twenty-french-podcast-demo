import { CoreApiClient } from 'twenty-client-sdk/core';
import { runAgent } from 'twenty-sdk/logic-function';

import { SPEAKER_EXTRACTOR_AGENT_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { findOrCreateCompany } from 'src/twenty-client/find-or-create-company';
import { findOrCreatePerson } from 'src/twenty-client/find-or-create-person';
import { type Edge } from 'src/types/edge';
import { buildAppearanceName } from 'src/utils/build-appearance-name.util';
import { buildSpeakerDetectionPrompt } from 'src/utils/build-speaker-detection-prompt.util';
import { parseDetectedSpeakers } from 'src/utils/parse-detected-speakers.util';

type DetectEpisodeSpeakersResult = {
  id: string;
  status: 'DETECTED' | 'NONE_FOUND' | 'FAILED';
  linkedPeopleCount: number;
  error?: string;
};

const readAgentText = (result: object | null): string => {
  if (result === null) {
    return '';
  }

  const response = (result as { response?: unknown }).response;

  return typeof response === 'string' ? response : JSON.stringify(result);
};

export const detectEpisodeSpeakers = async (
  episodeId: string,
): Promise<DetectEpisodeSpeakersResult> => {
  const client = new CoreApiClient();

  const setStatus = (
    speakerStatus: 'DETECTING' | DetectEpisodeSpeakersResult['status'],
  ) =>
    client.mutation({
      updateEpisode: {
        __args: { id: episodeId, data: { speakerStatus } },
        id: true,
      },
    });

  try {
    const { episode } = await client.query({
      episode: {
        __args: { filter: { id: { eq: episodeId } } },
        id: true,
        title: true,
        showNotes: true,
        publishedAt: true,
        podcastId: true,
        podcast: { name: true, author: true },
        appearances: {
          __args: { first: 50 },
          edges: { node: { id: true, personId: true } },
        },
      },
    });

    if (episode === undefined || episode === null) {
      return {
        id: episodeId,
        status: 'FAILED',
        linkedPeopleCount: 0,
        error: 'Episode not found',
      };
    }

    await setStatus('DETECTING');

    const podcastName = episode.podcast?.name ?? 'Unknown podcast';

    const agentResult = await runAgent({
      agentUniversalIdentifier: SPEAKER_EXTRACTOR_AGENT_UNIVERSAL_IDENTIFIER,
      prompt: buildSpeakerDetectionPrompt({
        podcastName,
        podcastAuthor: episode.podcast?.author ?? '',
        episodeTitle: episode.title ?? '',
        showNotes: episode.showNotes ?? '',
      }),
    });

    if (!agentResult.success) {
      throw new Error(agentResult.error ?? 'Speaker extraction failed');
    }

    const speakers = parseDetectedSpeakers(readAgentText(agentResult.result));
    // Re-detection refreshes existing appearances instead of duplicating them.
    const appearanceIdByPersonId = new Map(
      episode.appearances?.edges.map(
        (edge: Edge<{ personId?: string | null; id: string }>) => [
          edge.node.personId,
          edge.node.id,
        ],
      ) ?? [],
    );

    let linkedPeopleCount = 0;

    for (const speaker of speakers) {
      const companyId =
        speaker.company !== null
          ? await findOrCreateCompany({
              name: speaker.company,
              domain: speaker.companyDomain,
            })
          : null;

      const personId = await findOrCreatePerson({
        fullName: speaker.name,
        jobTitle: speaker.jobTitle,
        companyId,
      });

      const appearanceData = {
        name: buildAppearanceName({ personName: speaker.name, podcastName }),
        podcastId: episode.podcastId,
        companyId,
        speakerRole: speaker.role,
        jobTitle: speaker.jobTitle,
        topic: speaker.topic,
        publishedAt: episode.publishedAt,
      };
      const existingAppearanceId = appearanceIdByPersonId.get(personId);

      if (existingAppearanceId !== undefined) {
        await client.mutation({
          updateAppearance: {
            __args: { id: existingAppearanceId, data: appearanceData },
            id: true,
          },
        });
      } else {
        const { createAppearance } = await client.mutation({
          createAppearance: {
            __args: { data: { ...appearanceData, episodeId, personId } },
            id: true,
          },
        });

        if (createAppearance) {
          appearanceIdByPersonId.set(personId, createAppearance.id);
        }
      }

      linkedPeopleCount++;
    }

    const status = speakers.length > 0 ? 'DETECTED' : 'NONE_FOUND';

    await setStatus(status);

    return { id: episodeId, status, linkedPeopleCount };
  } catch (error) {
    await setStatus('FAILED').catch(() => undefined);

    return {
      id: episodeId,
      status: 'FAILED',
      linkedPeopleCount: 0,
      error: error instanceof Error ? error.message : String(error),
    };
  }
};
