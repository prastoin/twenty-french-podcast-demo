import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import {
  EPISODES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: EPISODES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'episodes',
  label: 'Episodes',
  icon: 'IconPlayerPlay',
  relationTargetObjectMetadataUniversalIdentifier:
    EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
