import { defineField, FieldType, RelationType } from 'twenty-sdk/define';

import {
  APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  APPEARANCES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  PODCAST_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: APPEARANCES_ON_PODCAST_FIELD_UNIVERSAL_IDENTIFIER,
  objectUniversalIdentifier: PODCAST_OBJECT_UNIVERSAL_IDENTIFIER,
  type: FieldType.RELATION,
  name: 'appearances',
  label: 'Speakers',
  icon: 'IconMicrophone2',
  relationTargetObjectMetadataUniversalIdentifier:
    APPEARANCE_OBJECT_UNIVERSAL_IDENTIFIER,
  relationTargetFieldMetadataUniversalIdentifier:
    PODCAST_ON_APPEARANCE_FIELD_UNIVERSAL_IDENTIFIER,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
