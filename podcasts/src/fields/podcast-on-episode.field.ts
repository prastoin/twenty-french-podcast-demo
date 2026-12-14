import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import {
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: PODCAST_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'podcast',
  label: 'Podcast',
  icon: 'IconMicrophone',
  relationTargetObjectMetadataUniversalIdentifier:
    PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    EPISODES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'podcastId',
  },
});
