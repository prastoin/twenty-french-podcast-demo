import {
  defineLogicFunction,
  type DatabaseEventBatchPayload,
  type ObjectRecordCreateEvent,
} from 'twenty-sdk/define';

import { ON_EPISODE_CREATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { detectEpisodeSpeakers } from 'src/flows/detect-episode-speakers.flow';

// Batch mode + sequential loop: a feed import creates many episodes sharing the same
// hosts, and parallel runs would race to create those hosts as duplicate people.
const handler = async (
  payload: DatabaseEventBatchPayload<ObjectRecordCreateEvent<{ id: string }>>,
) => {
  const results = [];

  for (const event of payload.events) {
    results.push(await detectEpisodeSpeakers(event.recordId));
  }

  return { results };
};

export default defineLogicFunction({
  universalIdentifier: ON_EPISODE_CREATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'on-episodes-created',
  description: 'Detects who speaks in new episodes and links them to people',
  timeoutSeconds: 900,
  handler,
  databaseEventTriggerSettings: {
    eventName: 'episode.created',
    batchMode: true,
  },
});
