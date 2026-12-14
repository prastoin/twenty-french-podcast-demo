import {
  defineLogicFunction,
  type DatabaseEventPayload,
  type ObjectRecordCreateEvent,
} from 'twenty-sdk/define';

import { ON_PODCAST_CREATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { importPodcastFeed } from 'src/flows/import-podcast-feed.flow';

const handler = async (
  payload: DatabaseEventPayload<ObjectRecordCreateEvent<{ id: string }>>,
) => importPodcastFeed(payload.recordId);

export default defineLogicFunction({
  universalIdentifier: ON_PODCAST_CREATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'on-podcast-created',
  description: 'Imports episodes from the RSS feed of a newly created podcast',
  timeoutSeconds: 300,
  handler,
  databaseEventTriggerSettings: { eventName: 'podcast.created' },
});
