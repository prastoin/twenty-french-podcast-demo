import {
  defineLogicFunction,
  type DatabaseEventPayload,
  type ObjectRecordUpdateEvent,
} from 'twenty-sdk/define';

import { ON_PODCAST_FEED_UPDATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';
import { importPodcastFeed } from 'src/flows/import-podcast-feed.flow';

const handler = async (
  payload: DatabaseEventPayload<ObjectRecordUpdateEvent<{ id: string }>>,
) => importPodcastFeed(payload.recordId);

export default defineLogicFunction({
  universalIdentifier:
    ON_PODCAST_FEED_UPDATED_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIER,
  name: 'on-podcast-feed-updated',
  description: 'Re-imports episodes when the RSS feed URL of a podcast changes',
  timeoutSeconds: 300,
  handler,
  databaseEventTriggerSettings: {
    eventName: 'podcast.updated',
    updatedFields: ['feedUrl'],
  },
});
