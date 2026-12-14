import { defineTimelineActivityType } from 'twenty-sdk/define';

import {
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_TIMELINE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
  APPEARED_ON_PODCAST_TIMELINE_ACTIVITY_TYPE_UNIVERSAL_IDENTIFIER,
  PERSON_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// Declarative: linking an appearance to a person writes this row on the person's
// timeline, dated by when the episode aired. No logic function involved.
export default defineTimelineActivityType({
  universalIdentifier:
    APPEARED_ON_PODCAST_TIMELINE_ACTIVITY_TYPE_UNIVERSAL_IDENTIFIER,
  name: 'appearedOnPodcast',
  label: 'added a podcast appearance',
  icon: 'IconMicrophone',
  emit: {
    on: 'linked',
    objectUniversalIdentifier: APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
    through: {
      relationFieldUniversalIdentifier:
        PERSON_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
      happensAtFieldUniversalIdentifier:
        APPEARANCE_PUBLISHED_AT_FIELD_UNIVERSAL_IDENTIFIER,
    },
  },
  frontComponentUniversalIdentifier:
    APPEARANCE_TIMELINE_FRONT_COMPONENT_UNIVERSAL_IDENTIFIER,
});
