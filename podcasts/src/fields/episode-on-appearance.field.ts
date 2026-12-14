import {
  defineField,
  FieldType,
  OnDeleteAction,
  RelationType,
} from 'twenty-sdk/define';

import {
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'episode',
  label: 'Episode',
  icon: 'IconPlayerPlay',
  relationTargetObjectMetadataUniversalIdentifier:
    EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.CASCADE,
    joinColumnName: 'episodeId',
  },
});
