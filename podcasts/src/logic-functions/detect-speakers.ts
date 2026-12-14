import { defineLogicFunction } from 'twenty-sdk/define';

import { DETECT_SPEAKERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { detectEpisodeSpeakers } from 'src/flows/detect-episode-speakers.flow';
import { summarizeDetectionResults } from 'src/utils/summarize-detection-results.util';

const MAX_EPISODES_PER_RUN = 60;

const handler = async (payload: { records?: Array<{ id?: unknown }> }) => {
  const episodeIds = (payload.records ?? [])
    .map((record) => record.id)
    .filter((id): id is string => typeof id === 'string')
    .slice(0, MAX_EPISODES_PER_RUN);

  const results = [];

  for (const episodeId of episodeIds) {
    results.push(await detectEpisodeSpeakers(episodeId));
  }

  return summarizeDetectionResults(results);
};

export default defineLogicFunction({
  universalIdentifier: DETECT_SPEAKERS_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'detect-speakers',
  description:
    'Re-runs AI speaker detection on the given episodes and links speakers to people',
  timeoutSeconds: 900,
  handler,
});
