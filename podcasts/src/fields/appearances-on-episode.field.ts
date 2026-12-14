import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import {
  APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: APPEARANCES_ON_EPISODE_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: EPISODE_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appearances',
  label: 'Speakers',
  icon: 'IconMicrophone2',
  relationTargetObjectMetadataUniversalIdentifier:
    APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    EPISODE_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
