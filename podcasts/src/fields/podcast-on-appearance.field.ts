import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import {
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  APPEARANCES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  PODCAST_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

// Denormalized from episode.podcast: nested many-to-one relations only resolve one hop.
export default defineField({
  universalIdentifier: PODCAST_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'podcast',
  label: 'Podcast',
  description: 'Show the episode belongs to',
  icon: 'IconMicrophone',
  relationTargetObjectMetadataUniversalIdentifier:
    PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    APPEARANCES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'podcastId',
  },
});
